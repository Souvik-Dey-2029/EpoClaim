"""Bounded, deterministic text chunking for long AI answers.

Splits long responses at paragraph or sentence boundaries while preserving
exact character offsets in the original text.
"""
from __future__ import annotations

import re
from dataclasses import dataclass
from typing import List, Tuple

_SENTENCE_BOUNDARY_RE = re.compile(r"(?<=[.!?])\s+")


@dataclass(frozen=True)
class TextChunk:
    """A slice of the original text with exact character offsets."""

    text: str
    start_offset: int
    end_offset: int
    chunk_index: int


def _find_split_point(text: str, start: int, max_end: int) -> int:
    """Find the best deterministic boundary at or before max_end."""
    window = text[start:max_end]

    # 1. Prefer paragraph boundary (\n\n) in the latter half of the window
    para_idx = window.rfind("\n\n")
    if para_idx > len(window) // 3:
        return start + para_idx + 2

    # 2. Prefer sentence boundary (. ! ? followed by whitespace)
    last_sent_end = -1
    for m in _SENTENCE_BOUNDARY_RE.finditer(window):
        last_sent_end = m.end()
    if last_sent_end > len(window) // 4:
        return start + last_sent_end

    # 3. Prefer single newline
    nl_idx = window.rfind("\n")
    if nl_idx > len(window) // 3:
        return start + nl_idx + 1

    # 4. Prefer word boundary
    ws_idx = window.rfind(" ")
    if ws_idx > 0:
        return start + ws_idx + 1

    # 5. Hard split if a single token exceeds max_chunk_chars
    return max_end


def chunk_text_deterministically(
    text: str,
    max_chunk_chars: int = 3500,
    max_chunks: int = 16,
) -> Tuple[List[TextChunk], bool]:
    """Split text into bounded chunks at natural boundaries.

    Returns:
        (chunks, truncated_by_limit): `truncated_by_limit` is True when
        processing limits (`max_chunks`) prevented covering the entire text.
    """
    if not text:
        return [], False

    total_len = len(text)
    if total_len <= max_chunk_chars:
        return [TextChunk(text=text, start_offset=0, end_offset=total_len, chunk_index=0)], False

    chunks: List[TextChunk] = []
    pos = 0
    truncated = False

    while pos < total_len:
        if len(chunks) >= max_chunks:
            truncated = True
            break

        if total_len - pos <= max_chunk_chars:
            end = total_len
        else:
            end = _find_split_point(text, pos, pos + max_chunk_chars)
            if end <= pos:
                end = min(pos + max_chunk_chars, total_len)

        chunk_slice = text[pos:end]
        if chunk_slice.strip():
            chunks.append(
                TextChunk(
                    text=chunk_slice,
                    start_offset=pos,
                    end_offset=end,
                    chunk_index=len(chunks),
                )
            )
        pos = end

    return chunks, truncated
