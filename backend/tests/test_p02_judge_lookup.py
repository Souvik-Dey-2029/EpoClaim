"""P0.2: Verify LLM judge relation reaches final verdict for 1 and 2 propositions."""
import sys
from pathlib import Path

backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from app.schemas.claims import AtomicClaim, StructuredProposition
from app.schemas.evidence import EvidenceRecord
from app.schemas.verification import VerificationVerdict
from app.services.claim_verification.service import ClaimVerificationService
from app.services.claim_verification.llm_interface import (
    BatchAssessmentRequest,
    BatchAssessmentResponse,
    PairAssessmentResult,
)


class FakeSemanticProvider:
    is_available = True

    def __init__(self, relation_by_prop_id: dict[str, str]):
        self._relation_by_prop_id = relation_by_prop_id

    async def batch_assess_evidence(
        self, request: BatchAssessmentRequest
    ) -> BatchAssessmentResponse:
        assessments = []
        for prop in request.propositions:
            rel = self._relation_by_prop_id.get(prop.proposition_id, "NEUTRAL")
            for ev in request.evidence_items:
                assessments.append(
                    PairAssessmentResult(
                        proposition_id=prop.proposition_id,
                        evidence_id=ev.evidence_id,
                        relation=rel,
                        confidence=0.99,
                        rationale="Fake judge verdict",
                        supporting_quote=ev.source_snippet,
                    )
                )
        return BatchAssessmentResponse(
            claim_id=request.claim_id,
            assessments=assessments,
        )


def _make_evidence() -> EvidenceRecord:
    return EvidenceRecord(
        evidence_id="ev_1",
        claim_id="c1",
        source_url="https://example.com/1",
        source_domain="example.com",
        source_title="Test Source",
        snippet="Paris is the capital of France.",
        citation_text="Paris is the capital of France.",
        verification_context="Paris is the capital of France.",
        source_quality=0.9,
        relevance_score=0.9,
    )


def test_single_proposition_judge_contradicts_reaches_verdict():
    prop = StructuredProposition(
        proposition_id="prop_deadbeef",
        parent_claim_id="c1",
        source_claim_id="c1",
        subject="France",
        predicate="capital is",
        object="Paris",
        original_text_span="Paris is the capital of France.",
    )
    claim = AtomicClaim(
        claim_id="c1",
        original_text="Paris is the capital of France.",
        normalized_text="Paris is the capital of France.",
        propositions=[prop],
    )
    svc = ClaimVerificationService(
        semantic_provider=FakeSemanticProvider({"prop_deadbeef": "CONTRADICTS"})
    )
    result, _, _ = svc.verify_claim(claim, [_make_evidence()])
    assert result.verdict == VerificationVerdict.CONTRADICTED


def test_two_propositions_judge_reaches_verdict():
    p1 = StructuredProposition(
        proposition_id="prop_1111",
        parent_claim_id="c2",
        source_claim_id="c2",
        subject="France",
        predicate="capital is",
        object="Paris",
        original_text_span="Paris is the capital of France",
    )
    p2 = StructuredProposition(
        proposition_id="prop_2222",
        parent_claim_id="c2",
        source_claim_id="c2",
        subject="France",
        predicate="population is",
        object="68 million",
        original_text_span="its population is 68 million",
    )
    claim = AtomicClaim(
        claim_id="c2",
        original_text="Paris is the capital of France and its population is 68 million.",
        normalized_text="Paris is the capital of France and its population is 68 million.",
        propositions=[p1, p2],
    )
    svc = ClaimVerificationService(
        semantic_provider=FakeSemanticProvider(
            {"prop_1111": "SUPPORTS", "prop_2222": "CONTRADICTS"}
        )
    )
    result, _, _ = svc.verify_claim(claim, [_make_evidence()])
    assert result.verdict == VerificationVerdict.PARTIALLY_SUPPORTED
