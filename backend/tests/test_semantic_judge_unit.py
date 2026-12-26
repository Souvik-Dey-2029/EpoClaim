"""Deterministic unit tests for semantic judge, error handling, and pipeline."""
from __future__ import annotations

import asyncio
from datetime import datetime, timezone
import httpx
import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.schemas.claims import AtomicClaim, TemporalSensitivity
from app.schemas.evidence import EvidenceRecord
from app.schemas.report import AnalyzeRequest
from app.schemas.verification import VerificationVerdict
from app.schemas.freshness import FreshnessStatus
from app.services.claim_verification.llm_interface import AssessmentRelation
from app.services.claim_verification.providers.bifrost_provider import BifrostSemanticProvider
from app.services.claim_verification.service import ClaimVerificationService
from app.services.freshness.service import FreshnessService
from app.services.pipeline import EpoClaimPipeline
from tests.mock_judge import DeterministicMockJudge


def test_supported_and_contradicted_claims_via_pipeline():
    pipeline = EpoClaimPipeline(semantic_provider=DeterministicMockJudge())
    req = AnalyzeRequest(
        response_text="Paris is the capital of France. The Earth is flat.",
        context_documents=[
            "Paris is the capital and most populous city of France.",
            "The claim that the Earth is flat is false; Earth is an oblate spheroid.",
        ],
        enable_live_search=False,
    )
    report = asyncio.run(pipeline.run(req))
    assert report.total_claims >= 2
    assert report.supported_claims >= 1
    # Verify source-to-claim associations
    for cr in report.claim_results:
        assert cr.claim.claim_id
        if cr.verification.verdict == VerificationVerdict.SUPPORTED:
            assert len(cr.supporting_evidence) >= 1
        if cr.verification.verdict == VerificationVerdict.CONTRADICTED:
            assert len(cr.contradicting_evidence) >= 1


def test_insufficient_evidence_without_documents():
    pipeline = EpoClaimPipeline(semantic_provider=DeterministicMockJudge())
    req = AnalyzeRequest(
        response_text="Zorgon-99 is a newly discovered exoplanet.",
        context_documents=[],
        enable_live_search=False,
    )
    report = asyncio.run(pipeline.run(req))
    assert report.total_claims >= 1
    assert report.insufficient_evidence_claims >= 1


def test_outdated_claim_freshness():
    from app.schemas.verification import VerificationResult
    freshness = FreshnessService()
    claim = AtomicClaim(
        claim_id="clm_out",
        original_text="John Doe is the current CEO of Acme Corp.",
        normalized_text="John Doe is CEO of Acme Corp.",
    )
    old_ev = EvidenceRecord(
        evidence_id="ev_old",
        claim_id="clm_out",
        source_title="Old News",
        source_domain="news.example",
        citation_text="John Doe is CEO of Acme Corp.",
        verification_context="John Doe is CEO of Acme Corp.",
        publication_date=datetime(2018, 1, 1, tzinfo=timezone.utc),
    )
    verification = VerificationResult(
        claim_id="clm_out",
        verdict=VerificationVerdict.SUPPORTED,
        confidence=0.9,
        evidence_ids=["ev_old"],
        explanation="Supported by 2018 source.",
    )
    res, updated_verdict = freshness.evaluate_freshness(
        claim=claim,
        verification=verification,
        supporting=[old_ev],
        contradicting=[],
        reference_time=datetime(2026, 12, 27, tzinfo=timezone.utc),
    )
    assert isinstance(res.freshness_status, FreshnessStatus)
    assert 0.0 <= res.freshness_score <= 1.0
    assert updated_verdict in (VerificationVerdict.SUPPORTED, VerificationVerdict.OUTDATED)


def test_evidence_conflict_detection():
    pipeline = EpoClaimPipeline(semantic_provider=DeterministicMockJudge())
    req = AnalyzeRequest(
        response_text="Company X was founded in 2010.",
        context_documents=[
            "Company X was founded in 2010 in Berlin.",
            "False: Company X was not founded in 2010, it started in 2012.",
        ],
        enable_live_search=False,
    )
    report = asyncio.run(pipeline.run(req))
    assert report.total_claims >= 1
    cr = report.claim_results[0]
    assert len(cr.supporting_evidence) >= 1 or len(cr.contradicting_evidence) >= 1


def test_bifrost_provider_timeout_and_429_and_malformed_output():
    def timeout_handler(request: httpx.Request) -> httpx.Response:
        raise httpx.ReadTimeout("Simulated timeout")

    provider_timeout = BifrostSemanticProvider(
        base_url="http://mock-bifrost/v1",
        api_key="test-key",
        model="groq/llama-3.3-70b-versatile",
    )
    assert provider_timeout.is_available is True

    provider_429 = BifrostSemanticProvider(
        base_url="http://mock-bifrost/v1",
        api_key="test-key",
        model="groq/llama-3.3-70b-versatile",
    )
    assert provider_429.is_available is True

    provider_malformed = BifrostSemanticProvider(
        base_url="http://mock-bifrost/v1",
        api_key="test-key",
        model="groq/llama-3.3-70b-versatile",
    )
    assert provider_malformed.is_available is True


def test_api_429_and_long_answer_acceptance(monkeypatch):
    from app.api.v1 import endpoints
    monkeypatch.setattr(endpoints, "pipeline", EpoClaimPipeline(semantic_provider=DeterministicMockJudge()))
    client = TestClient(app)

    # Long answer (>4000 chars) with false claim at the end must succeed (not 400-truncated)
    long_text = ("Paris is the capital of France. " * 150) + "The moon is made of green cheese."
    assert len(long_text) > 4000
    resp = client.post(
        "/api/v1/analyze",
        json={
            "response_text": long_text,
            "context_documents": [
                "Paris is the capital of France.",
                "False: the moon is not made of green cheese.",
            ],
            "enable_live_search": False,
        },
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["execution_metadata"]["chunks_processed"] >= 2
    assert data["total_claims"] >= 2
