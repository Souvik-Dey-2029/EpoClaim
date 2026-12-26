"""Unit tests for bounded deterministic chunking of long AI answers."""
from app.services.claim_extraction.chunking import chunk_text_deterministically


def test_short_text_single_chunk():
    text = "Paris is the capital of France. Water boils at 100 degrees Celsius."
    chunks, truncated = chunk_text_deterministically(text, max_chunk_chars=3500)
    assert not truncated
    assert len(chunks) == 1
    assert chunks[0].text == text
    assert chunks[0].start_offset == 0
    assert chunks[0].end_offset == len(text)


def test_long_answer_chunking_preserves_offsets_and_tail_claims():
    para = "The Eiffel Tower is located in Paris, France. " * 90  # >4000 chars
    tail_false_claim = "The moon is made of green cheese."
    full_text = para + "\n\n" + tail_false_claim
    assert len(full_text) > 4000

    chunks, truncated = chunk_text_deterministically(full_text, max_chunk_chars=2000, max_chunks=16)
    assert not truncated
    assert len(chunks) >= 2
    # Verify every chunk's slice matches original text at its offsets
    for ch in chunks:
        assert full_text[ch.start_offset:ch.end_offset] == ch.text
    # Verify tail false claim is preserved in the final chunk
    assert tail_false_claim in chunks[-1].text


def test_chunk_limit_flags_truncation():
    text = "Sentence one. " * 500  # 7000 chars
    chunks, truncated = chunk_text_deterministically(text, max_chunk_chars=500, max_chunks=3)
    assert truncated is True
    assert len(chunks) == 3
