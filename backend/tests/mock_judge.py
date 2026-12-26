"""Deterministic mocked semantic-judge provider for offline unit tests."""
from __future__ import annotations

from typing import Any, List
from app.services.claim_verification.llm_interface import (
    AssessmentRelation,
    BaseSemanticReasoningProvider,
    BatchAssessmentRequest,
    BatchAssessmentResponse,
    ExtractionRequest,
    ExtractionResponse,
    PairAssessmentResult,
)


class DeterministicMockJudge(BaseSemanticReasoningProvider):
    """Explicit mocked semantic judge for deterministic unit tests."""

    def __init__(self, default_relation: AssessmentRelation = AssessmentRelation.SUPPORTS, confidence: float = 0.92):
        self._default_relation = default_relation
        self._confidence = confidence

    @property
    def provider_name(self) -> str:
        return "deterministic_mock_judge"

    @property
    def is_available(self) -> bool:
        return True

    async def batch_assess_evidence(self, request: BatchAssessmentRequest) -> BatchAssessmentResponse:
        assessments: List[PairAssessmentResult] = []
        for prop in request.propositions:
            prop_lower = (
                getattr(prop, "original_text_span", None)
                or f"{getattr(prop, 'subject', '')} {getattr(prop, 'predicate', '')} {getattr(prop, 'object', '')}"
            ).strip().lower()
            for ev in request.evidence_items:
                ev_lower = (getattr(ev, "evidence_text", None) or getattr(ev, "text", "") or "").lower()
                rel = self._default_relation
                if (
                    "contradict" in ev_lower
                    or "false" in ev_lower
                    or ("not " in ev_lower and "not " not in prop_lower)
                    or "no longer" in ev_lower
                    or ("returned as" in ev_lower and "sam altman" in ev_lower and "mira murati" in prop_lower)
                    or ("reinstated" in ev_lower and "sam altman" in ev_lower and "mira murati" in prop_lower)
                ):
                    rel = AssessmentRelation.CONTRADICTS
                elif "unrelated" in ev_lower or "no mention" in ev_lower:
                    rel = AssessmentRelation.NEUTRAL
                ev_text = getattr(ev, "evidence_text", None) or getattr(ev, "text", "") or ""
                assessments.append(
                    PairAssessmentResult(
                        proposition_id=prop.proposition_id,
                        evidence_id=ev.evidence_id,
                        relation=rel,
                        confidence=self._confidence,
                        relevant_quote=ev_text[:200] if rel != AssessmentRelation.NEUTRAL else None,
                        rationale="Deterministic mock judge assessment.",
                    )
                )
        return BatchAssessmentResponse(
            claim_id=request.claim_id,
            assessments=assessments,
            provider_name=self.provider_name,
            model_name="mock-judge-v1",
        )

    async def assess_evidence_item(self, request: Any) -> Any:
        return None

    async def extract_structured_claims(self, request: ExtractionRequest) -> ExtractionResponse:
        return ExtractionResponse(
            claim_id=request.claim_id,
            propositions=[],
            provider_name=self.provider_name,
            model_name="mock-judge-v1",
        )

    async def generate_grounded_correction(self, request: Any) -> Any:
        return None
