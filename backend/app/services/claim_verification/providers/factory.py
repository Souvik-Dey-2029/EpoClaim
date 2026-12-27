"""Provider factory and registry for claim verification services."""
from __future__ import annotations

import logging
from typing import Optional

from app.core.config import settings
from app.services.claim_verification.llm_interface import (
    BaseSemanticReasoningProvider,
    UnavailableSemanticProvider,
)
from app.services.claim_verification.providers.bifrost_provider import BifrostSemanticProvider

logger = logging.getLogger(__name__)


def get_configured_semantic_provider(
    override_provider: Optional[BaseSemanticReasoningProvider] = None,
) -> BaseSemanticReasoningProvider:
    """Instantiate the active semantic reasoning provider based on configuration.

    If `enable_llm_semantic_assessment` is True and Bifrost configuration is present,
    returns `BifrostSemanticProvider`. Otherwise, returns `UnavailableSemanticProvider`.
    """
    if override_provider is not None:
        return override_provider

    if settings.enable_llm_semantic_assessment:
        if settings.groq_api_key:
            is_gemini_key = settings.groq_api_key.strip().startswith("AIza")
            base_url = (
                "https://generativelanguage.googleapis.com/v1beta/openai"
                if is_gemini_key
                else settings.groq_base_url
            )
            model = (
                "gemini-3.5-flash-lite"
                if is_gemini_key
                else settings.groq_model
            )
            provider = BifrostSemanticProvider(
                base_url=base_url,
                model=model,
                api_key=settings.groq_api_key.strip(),
            )
            if provider.is_available:
                logger.info(
                    "Direct %s semantic provider enabled and available.",
                    "Gemini" if is_gemini_key else "Groq",
                )
                return provider
        else:
            logger.warning(
                "enable_llm_semantic_assessment is True, but GROQ_API_KEY is not configured. "
                "Falling back to UnavailableSemanticProvider."
            )

    return UnavailableSemanticProvider()

