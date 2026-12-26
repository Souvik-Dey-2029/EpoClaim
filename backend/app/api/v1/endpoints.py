"""EpoClaim REST API endpoints (v1)."""
from __future__ import annotations

import os
import logging
from typing import Any, Dict, Optional
import httpx
from collections import defaultdict, deque
import time
from fastapi import APIRouter, Depends, HTTPException, Request, status

logger = logging.getLogger(__name__)

from app.schemas.report import AnalyzeRequest, FinalReport
from app.schemas.evaluation import EvaluateRequest, BenchmarkReport
from app.services.pipeline import EpoClaimPipeline
from app.evaluation.runner import BenchmarkRunner
from app.storage.repository import report_repo
from app.storage.db import db_manager
from app.core.config import settings
from app.core.security import verify_admin_api_key, verify_developer_api_key
from app.integrations.tavily import tavily_client

# Core router containing endpoint handlers without prefix
v1_core_router = APIRouter(tags=["Analysis & Verification"])
pipeline = EpoClaimPipeline()
benchmark_runner = BenchmarkRunner(pipeline)


_IP_MINUTE_HITS: dict[str, deque[float]] = defaultdict(deque)
_IP_DAY_HITS: dict[str, deque[float]] = defaultdict(deque)


def _get_client_ip(http_request: Request) -> str:
    xff = http_request.headers.get("x-forwarded-for")
    if xff:
        return xff.split(",")[0].strip()
    return http_request.client.host if http_request.client else "unknown"


def _check_ip_rate_limit(http_request: Request) -> None:
    ip = _get_client_ip(http_request)
    now = time.time()

    min_q = _IP_MINUTE_HITS[ip]
    while min_q and now - min_q[0] > 60:
        min_q.popleft()
    if len(min_q) >= 20:
        retry_after = max(1, int(60 - (now - min_q[0])))
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded (20 requests per minute). Please wait and try again.",
            headers={"Retry-After": str(retry_after)},
        )

    day_q = _IP_DAY_HITS[ip]
    while day_q and now - day_q[0] > 86400:
        day_q.popleft()
    if len(day_q) >= 300:
        retry_after = max(1, int(86400 - (now - day_q[0])))
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Daily free verification limit reached (300 requests per day). Please try again tomorrow.",
            headers={"Retry-After": str(retry_after)},
        )

    min_q.append(now)
    day_q.append(now)


_DAILY_COUNTERS: dict[str, Any] = {"date": "", "searches": 0, "judge_calls": 0}


def _check_global_daily_caps(enable_live_search: bool) -> None:
    import datetime as _dt
    today = _dt.date.today().isoformat()
    if _DAILY_COUNTERS["date"] != today:
        _DAILY_COUNTERS["date"] = today
        _DAILY_COUNTERS["searches"] = 0
        _DAILY_COUNTERS["judge_calls"] = 0

    max_searches = int(os.getenv("MAX_LIVE_SEARCHES_PER_DAY", "0") or 0)
    max_judge = int(os.getenv("MAX_JUDGE_CALLS_PER_DAY", "0") or 0)
    if enable_live_search and max_searches > 0 and _DAILY_COUNTERS["searches"] >= max_searches:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Today's free verification limit is reached. Please try again tomorrow.",
        )
    if max_judge > 0 and _DAILY_COUNTERS["judge_calls"] >= max_judge:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Today's free verification limit is reached. Please try again tomorrow.",
        )
    if enable_live_search:
        _DAILY_COUNTERS["searches"] += 1
    _DAILY_COUNTERS["judge_calls"] += 1


@v1_core_router.post("/analyze", response_model=FinalReport, status_code=status.HTTP_200_OK)
async def analyze_response(
    request: AnalyzeRequest,
    http_request: Request,
    _auth: Optional[str] = Depends(verify_developer_api_key),
) -> FinalReport:
    """Analyze an AI-generated answer for factual correctness and temporal freshness."""
    _check_ip_rate_limit(http_request)
    _check_global_daily_caps(request.enable_live_search)
    if _auth is None and len(request.response_text or "") > 4000:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Public web requests are limited to 4,000 characters.",
        )
    try:
        report = await pipeline.run(request)
        return report
    except HTTPException:
        raise
    except Exception:
        logger.exception("Analysis pipeline error")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal analysis error. Please try again.",
        )


@v1_core_router.get("/tavily/status", response_model=Dict[str, Any], status_code=status.HTTP_200_OK)
async def tavily_status(
    _auth: Optional[str] = Depends(verify_developer_api_key),
) -> Dict[str, Any]:
    """Return minimal Tavily availability status."""
    raw = tavily_client.get_operational_status()
    return {
        "configured": bool(raw.get("configured")),
        "available": bool(raw.get("configured")) and (raw.get("available_credits") or 0) > 0,
    }


@v1_core_router.get("/bifrost/status", response_model=Dict[str, Any], status_code=status.HTTP_200_OK)
async def bifrost_status(
    _auth: Optional[str] = Depends(verify_admin_api_key),
) -> Dict[str, Any]:
    """Return backend-visible Bifrost LLM gateway operational and connectivity status."""
    configured_url = settings.bifrost_base_url or settings.bifrost_endpoint
    is_prod = (
        settings.environment.lower() == "production"
        or bool(os.environ.get("AWS_LAMBDA_FUNCTION_NAME"))
    )
    is_loopback = any(h in configured_url.lower() for h in ["localhost", "127.0.0.1", "0.0.0.0"]) if configured_url else False

    if not configured_url:
        bifrost_state = "DISABLED"
        reason = "BIFROST_BASE_URL is not configured. Verification operates in deterministic local NLI mode."
    elif is_prod and is_loopback:
        bifrost_state = "BLOCKED"
        reason = (
            f"BIFROST_BASE_URL is set to a local loopback address ('{configured_url}'), "
            "which is unreachable from Render. A publicly routable gateway "
            "or tunnel endpoint is required for production LLM verification."
        )
    else:
        try:
            async with httpx.AsyncClient(timeout=2.0) as client:
                probe_url = configured_url.rstrip("/") + "/models"
                headers = {}
                if settings.bifrost_api_key:
                    headers["Authorization"] = f"Bearer {settings.bifrost_api_key}"
                resp = await client.get(probe_url, headers=headers)
                if resp.status_code in (200, 401, 403):
                    bifrost_state = "ONLINE"
                    reason = f"Gateway reachable (HTTP {resp.status_code})"
                else:
                    bifrost_state = "DEGRADED"
                    reason = f"Gateway returned HTTP {resp.status_code}"
        except Exception as exc:
            bifrost_state = "UNREACHABLE"
            reason = f"Connection failed ({type(exc).__name__}: {str(exc)})"

    return {
        "status": bifrost_state,
        "configured": bool(configured_url),
        "endpoint": configured_url,
        "model": settings.bifrost_model,
        "is_production": is_prod,
        "is_loopback": is_loopback,
        "reason": reason,
        "semantic_assessment_enabled": bool(settings.enable_llm_semantic_assessment),
        "decomposition_enabled": bool(settings.enable_llm_claim_decomposition),
        "correction_enabled": bool(settings.enable_llm_answer_correction),
    }


@v1_core_router.get("/health", response_model=Dict[str, Any], status_code=status.HTTP_200_OK)
async def health_check() -> Dict[str, Any]:
    """Return application health, integration readiness, and environment status (Public)."""
    return {
        "status": "healthy",
        "service": settings.app_name,
        "version": settings.app_version,
        "environment": settings.environment,
        "auth_enabled": bool(settings.api_key.strip()),
        "storage": {
            "engine": "postgresql" if db_manager.is_postgres else "sqlite",
            "durable": db_manager.is_postgres,
        },
        "integrations": {
            "tavily_search": bool(settings.tavily_api_key),
            "storage_sqlite": not db_manager.is_postgres,
            "storage_postgres": db_manager.is_postgres,
            "dense_retrieval": True,
            "nli_verification": True,
        },
    }


@v1_core_router.get("/analysis/{report_id}", response_model=FinalReport, status_code=status.HTTP_200_OK)
async def get_analysis(
    report_id: str,
    _auth: Optional[str] = Depends(verify_developer_api_key),
) -> FinalReport:
    """Retrieve a previously generated analysis report by ID."""
    report = report_repo.get_report(report_id)
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Report with ID '{report_id}' was not found.",
        )
    return report


@v1_core_router.post("/evaluate", response_model=BenchmarkReport, status_code=status.HTTP_200_OK)
async def evaluate_scenarios(
    request: EvaluateRequest,
    _auth: Optional[str] = Depends(verify_admin_api_key),
) -> BenchmarkReport:
    """Run an automated freshness and staleness benchmark evaluation."""
    try:
        benchmark_result = await benchmark_runner.run_benchmark(
            scenarios=request.scenarios,
            max_scenarios=request.scenario_count,
        )
        return benchmark_result
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Benchmark runner failure: {str(exc)}",
        )


# Primary /api/v1 router (standard public API prefix)
router = APIRouter(tags=["Analysis & Verification"])
router.include_router(v1_core_router)
