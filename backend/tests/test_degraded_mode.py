"""Regression tests for EpoClaim degraded mode when semantic judge is unavailable."""
from __future__ import annotations

import asyncio
from app.schemas.report import AnalyzeRequest
from app.schemas.verification import VerificationVerdict
from app.services.claim_verification.llm_interface import UnavailableSemanticProvider
from app.services.pipeline import EpoClaimPipeline


def test_degraded_mode_preserves_retrieved_evidence_without_fabricating_verdicts():
    pipeline = EpoClaimPipeline(semantic_provider=UnavailableSemanticProvider())
    req = AnalyzeRequest(
        response_text="Satya Nadella is the CEO of Microsoft.",
        context_documents=[
            {
                "title": "Microsoft Leadership",
                "url": "https://www.microsoft.com/en-us/about/leadership",
                "content": "Satya Nadella is Chairman and Chief Executive Officer of Microsoft.",
                "published_date": "2026-01-15T00:00:00Z",
            }
        ],
        enable_live_search=False,
    )
    report = asyncio.run(pipeline.run(req))
    assert report.total_claims >= 1
    cr = report.claim_results[0]
    # Must NOT mark SUPPORTED merely because evidence was retrieved
    assert cr.verification.verdict == VerificationVerdict.INSUFFICIENT_EVIDENCE
    assert cr.verification.verification_confidence <= 0.5
    assert cr.supporting_evidence == []
    assert cr.contradicting_evidence == []
    # Must preserve retrieved evidence for the visitor
    assert len(cr.retrieved_evidence) >= 1
    assert cr.retrieved_evidence[0].source_url == "https://www.microsoft.com/en-us/about/leadership"


def test_degraded_mode_no_evidence_and_no_judge():
    pipeline = EpoClaimPipeline(semantic_provider=UnavailableSemanticProvider())
    req = AnalyzeRequest(
        response_text="Zorgon-99 is a newly discovered exoplanet.",
        context_documents=[],
        enable_live_search=False,
    )
    report = asyncio.run(pipeline.run(req))
    assert report.total_claims >= 1
    cr = report.claim_results[0]
    assert cr.verification.verdict == VerificationVerdict.INSUFFICIENT_EVIDENCE
    assert cr.verification.verification_confidence <= 0.5
    assert cr.retrieved_evidence == []
    assert report.evidence_sources == []
