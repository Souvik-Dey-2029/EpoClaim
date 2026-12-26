"""Regression tests for BIFROST_* and EPOCLAIM_BIFROST_* environment variable aliases."""
from app.core.config import Settings


def test_epoclaim_prefixed_bifrost_env_vars_are_recognized(monkeypatch):
    monkeypatch.delenv("BIFROST_BASE_URL", raising=False)
    monkeypatch.delenv("BIFROST_MODEL", raising=False)
    monkeypatch.delenv("BIFROST_API_KEY", raising=False)
    monkeypatch.setenv("EPOCLAIM_BIFROST_BASE_URL", "https://api.groq.com/openai/v1")
    monkeypatch.setenv("EPOCLAIM_BIFROST_MODEL", "openai/gpt-oss-120b")
    monkeypatch.setenv("EPOCLAIM_BIFROST_API_KEY", "test-key-value")

    s = Settings(_env_file=None)
    assert s.bifrost_base_url == "https://api.groq.com/openai/v1"
    assert s.bifrost_model == "openai/gpt-oss-120b"
    assert s.bifrost_api_key == "test-key-value"


def test_unprefixed_bifrost_env_vars_take_precedence(monkeypatch):
    monkeypatch.setenv("BIFROST_BASE_URL", "https://primary.example/v1")
    monkeypatch.setenv("EPOCLAIM_BIFROST_BASE_URL", "https://fallback.example/v1")
    monkeypatch.setenv("BIFROST_MODEL", "primary-model")
    monkeypatch.setenv("EPOCLAIM_BIFROST_MODEL", "fallback-model")

    s = Settings(_env_file=None)
    assert s.bifrost_base_url == "https://primary.example/v1"
    assert s.bifrost_model == "primary-model"
