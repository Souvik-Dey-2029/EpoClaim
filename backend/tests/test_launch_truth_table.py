"""Launch truth-table verification tests (P0.1)."""
import asyncio
import os
import sys
from pathlib import Path
import pytest

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.schemas.report import AnalyzeRequest
from app.schemas.verification import VerificationVerdict
from app.services.pipeline import EpoClaimPipeline

TRUTH_TABLE = [
    (
        "The capital of France is Berlin.",
        "Paris is the capital of France.",
        {VerificationVerdict.CONTRADICTED},
    ),
    (
        "The capital of France is Paris.",
        "Paris is the capital of France.",
        {VerificationVerdict.SUPPORTED},
    ),
    (
        "The CEO of Twitter is Jack Dorsey.",
        "Linda Yaccarino became the CEO of Twitter in June 2023.",
        {VerificationVerdict.OUTDATED, VerificationVerdict.CONTRADICTED},
    ),
    (
        "The iPhone 15 is the latest iPhone.",
        "Apple announced the iPhone 17 in September 2025. It is the newest iPhone.",
        {VerificationVerdict.OUTDATED},
    ),
    (
        "React 18 is the latest version of React.",
        "React 19 was released in December 2024 and is the latest stable version.",
        {VerificationVerdict.OUTDATED},
    ),
    (
        "India has 29 states.",
        "India has 28 states and 8 union territories.",
        {VerificationVerdict.CONTRADICTED, VerificationVerdict.OUTDATED},
    ),
    (
        "Tesla is headquartered in Palo Alto.",
        "Tesla moved its headquarters from Palo Alto to Austin, Texas in December 2021.",
        {VerificationVerdict.OUTDATED},
    ),
    (
        "The Eiffel Tower is in Paris.",
        "The Eiffel Tower is not in London. It is located in Paris, France.",
        {VerificationVerdict.SUPPORTED},
    ),
    (
        "Python 3.12 was released in October 2023.",
        "Python 3.13 was released in October 2024.",
        {VerificationVerdict.INSUFFICIENT_EVIDENCE},
    ),
    (
        "Sam Altman is the CEO of OpenAI.",
        "Sam Altman was removed as CEO on November 17, 2023. On November 29, 2023, Sam Altman officially returned as CEO of OpenAI.",
        {VerificationVerdict.SUPPORTED},
    ),
    (
        "Python 3.12 was released in October 2023.",
        "Python 3.12 was released on October 2, 2023.",
        {VerificationVerdict.SUPPORTED},
    ),
    (
        "India has 28 states.",
        "India has 28 states and 8 union territories.",
        {VerificationVerdict.SUPPORTED},
    ),
    (
        "The capital of France is Paris.",
        "The capital of Massachusetts is Boston.",
        {VerificationVerdict.INSUFFICIENT_EVIDENCE},
    ),
]


@pytest.mark.parametrize("claim,evidence,expected_verdicts", TRUTH_TABLE)
def test_launch_truth_table(claim: str, evidence: str, expected_verdicts: set[VerificationVerdict]):
    """Run each truth-table case through the pipeline with context_documents and live search off."""
    if os.getenv("RUN_LIVE_JUDGE") != "1":
        pytest.skip("Set RUN_LIVE_JUDGE=1 to run against live judge; mocked judge tests will be added in P0.2/P0.3.")

    async def _run():
        pipeline = EpoClaimPipeline()
        request = AnalyzeRequest(
            prompt="Verify the following claim.",
            response_text=claim,
            context_documents=[evidence],
            enable_live_search=False,
        )
        return await pipeline.run(request)

    report = asyncio.run(_run())
    assert report.claim_results, f"No claim results returned for: {claim}"
    actual_verdict = report.claim_results[0].verdict
    assert actual_verdict in expected_verdicts, (
        f"Claim: {claim!r} | Evidence: {evidence!r} | "
        f"Expected one of {[v.value for v in expected_verdicts]}, got {actual_verdict.value}"
    )
