<div align="center">
  <img src="docs/svg/hero-banner.svg" alt="EpoClaim — Temporal Verification Engine" width="100%" />
</div>

<div align="center">
  <br />
  <a href="https://www.python.org/"><img src="https://img.shields.io/badge/Python-3.10%2B-09271D?style=for-the-badge&logo=python&logoColor=34D399" alt="Python" /></a>
  <a href="https://fastapi.tiangolo.com/"><img src="https://img.shields.io/badge/FastAPI-0.115%2B-09271D?style=for-the-badge&logo=fastapi&logoColor=34D399" alt="FastAPI" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-09271D?style=for-the-badge&logo=react&logoColor=34D399" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.7%2B-09271D?style=for-the-badge&logo=typescript&logoColor=34D399" alt="TypeScript" /></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-WebGL-09271D?style=for-the-badge&logo=three.js&logoColor=34D399" alt="Three.js" /></a>
  <a href="extension/"><img src="https://img.shields.io/badge/Chrome_Extension-MV3-09271D?style=for-the-badge&logo=googlechrome&logoColor=D97745" alt="Chrome Extension MV3" /></a>
  <a href="backend/tests/"><img src="https://img.shields.io/badge/Tests-201_Passed-34D399?style=for-the-badge&logo=pytest&logoColor=061B13" alt="Tests" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-D97745?style=for-the-badge" alt="License" /></a>
</div>

<br />

**EpoClaim** is a research-grade temporal freshness and factual verification engine for AI-generated answers. It dissects compound assertions into atomic propositions, retrieves stance-neutral evidence across time, models exponential information decay, and mathematically resolves whether an answer is actively supported, superseded, or completely contradicted by current reality.

---

## Screenshot Gallery

| Overview & Temporal Hourglass | Forensic Answer Analyzer |
| :---: | :---: |
| <img src="docs/images/01_overview_landing.png" width="100%" alt="Overview & Temporal Hourglass View" /> | <img src="docs/images/02_answer_analyzer.png" width="100%" alt="Forensic Answer Analyzer View" /> |
| *Cinematic scroll landing featuring the interactive 3D WebGL temporal collision hourglass* | *Forensic workspace displaying decomposed propositions, S-P-O chains, and grounded revisions* |
| **Benchmark Suite & Provenance** | **Developer Hub & SDK Quickstarts** |
| <img src="docs/images/03_benchmark_suite.png" width="100%" alt="Benchmark Suite & Empirical Metrics" /> | <img src="docs/images/04_developer_hub.png" width="100%" alt="Developer Hub & Integration Specification" /> |
| *18-scenario stress harness with transparent runtime provenance and 5×5 confusion matrix* | *Interactive REST explorer, API keys, rate limiters, and Python / TypeScript SDK integration hub* |

<div align="center">
  <br />
  <strong>Chrome Extension (Manifest V3) — Live ChatGPT &amp; Gemini Fact-Checking</strong>
  <br /><br />
  <img src="docs/images/05_chrome_extension.png" width="92%" alt="EpoClaim Chrome Extension SidePanel & Notification Card on ChatGPT" />
  <br />
  <em>Real-time DOM observation on ChatGPT &amp; Gemini with floating verdict cards, atomic claim breakdown, and citation-backed revisions</em>
</div>

---

## Core Capabilities

<div align="center">
  <img src="docs/svg/capabilities-grid.svg" alt="EpoClaim Core Capabilities" width="100%" />
</div>

- **Atomic Proposition Decomposition**: Splits multi-sentence assertions and contrastive clauses into standalone S-P-O propositions with exact character spans and zero evidence bleeding.
- **Stance-Neutral Evidence Retrieval**: Combines `BM25Okapi` lexical search with dense semantic vector scoring via Reciprocal Rank Fusion ($k=60$) and live **Tavily** web consensus so contradictory evidence is never suppressed.
- **True Half-Life Decay**: Models evidence age using strict exponential decay:
  $$F(a) = 2^{-a \,/\, T_{1/2}} = \exp\!\left(-\frac{\ln 2 \cdot a}{T_{1/2}}\right)$$
- **Bitemporal Reasoning**: Separates event valid time from document publication time and transaction time (`evaluation_as_of`), distinguishing historical invariants (e.g., Apollo 11) from volatile facts (e.g., executive leadership, software releases).
- **Grounded Correction Synthesis**: Reconstructs refuted or outdated claims strictly from retrieved authoritative citations with zero speculative filler.
- **Auditable Verdicts**: Issues `SUPPORTED`, `CONTRADICTED`, `OUTDATED`, `PARTIALLY_SUPPORTED`, or `INSUFFICIENT_EVIDENCE` with confidence bounds and traceable provenance.

---

## Animated System Architecture

<div align="center">
  <img src="docs/svg/architecture-animated.svg" alt="EpoClaim Animated 4-Stage Architecture" width="100%" />
</div>

---

## Chrome Extension (Manifest V3)

EpoClaim ships with a production-ready **Chrome Extension** (`extension/`) that brings real-time temporal verification directly into **ChatGPT** (`chatgpt.com`, `chat.openai.com`) and **Google Gemini** (`gemini.google.com`):

- **Live AI Monitoring**: Automatically detects completed assistant responses via DOM completion observers, or trigger manually with `Ctrl+Shift+Y` (`Cmd+Shift+Y` on macOS).
- **Side Panel & Floating Verdict Pill**: Displays the overall verdict, grounded confidence score, atomic claim breakdown, and a one-click **Copy** primary revised answer.
- **In-Extension Setup Guide & Settings**: Configure custom backend endpoints, API keys, and reset to production defaults (`https://epoclaim.onrender.com`) directly from the extension options page.
- **Distributable Package**: Built into `frontend/public/downloads/epoclaim-extension.zip` for direct download from the EpoClaim web app.

---

## Benchmark Snapshot

EpoClaim is evaluated against an **18-scenario (36 dual-modality trial)** empirical test suite executing end-to-end through `EpoClaimPipeline`:

| Metric | Measured Score | 95% Wilson Confidence Interval | Evaluated Population |
| :--- | :---: | :---: | :--- |
| **Parent Verdict Accuracy** | **100.0%** (36 / 36) | [90.36%, 100.0%] | All evaluated trial scenarios |
| **Exact Verdict Accuracy** | **97.22%** (35 / 36) | [85.83%, 99.51%] | Exact string equality (`exact_pass`) |
| **Normalized Verdict Accuracy** | **100.0%** (36 / 36) | [90.36%, 100.0%] | Validated temporal equivalence policy |
| **Stale Detection Rate** | **100.0%** (6 / 6) | [60.97%, 100.0%] | Superseded/stale ground truth |
| **Fresh Acceptance Rate** | **100.0%** (16 / 16) | [80.64%, 100.0%] | Fresh supported statements |
| **False Stale Rate** | **0.0%** (0 / 18) | [0.0%, 17.59%] | Fresh assertions penalized |
| **Overall Abstention Rate** | **11.11%** (4 / 36) | [4.41%, 25.32%] | Predicted `INSUFFICIENT_EVIDENCE` |
| **Abstention Fidelity** | **100.0%** (4 / 4) | [51.01%, 100.0%] | Unverifiable ground truth |

*Provenance Note: All benchmark trials executed offline with bounded in-memory passage fixtures consuming 0 Tavily search credits, utilizing the Deterministic Semantic Matcher with fallback active. Detailed logs are documented in [`docs/BENCHMARK_INTEGRITY_FINAL_AUDIT.md`](docs/BENCHMARK_INTEGRITY_FINAL_AUDIT.md).*

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 5.7+, Vite 8 (Rolldown), Three.js (WebGL 3D Hourglass), GSAP ScrollTrigger, Vanilla CSS Tokens |
| **Backend** | Python 3.10+ (tested on 3.13), FastAPI 0.115+, Pydantic v2 Settings & Schemas, Uvicorn ASGI |
| **Retrieval & AI** | `rank-bm25` (BM25Okapi), Dense Semantic Vector Search, Reciprocal Rank Fusion ($k=60$), Tavily Live Search, Bifrost / Gemini NLI + Deterministic Fallback |
| **Extension & SDKs** | Chrome Manifest V3 (React + Vite IIFE/ESM), Python SDK (`sdks/python`), TypeScript SDK (`sdks/typescript`) |
| **Persistence** | SQLite with persistent Write-Ahead Logging (WAL) & credit-cap ledger |

---

## Getting Started

### Prerequisites

- **Python 3.10+** (tested on Python 3.13)
- **Node.js 18+** and `npm`

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/Souvik-Dey-2029/EpoClaim.git
cd EpoClaim

# Install backend dependencies
cd backend
pip install -r requirements.txt
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Configuration (Optional)

```bash
copy backend\.env.example backend\.env
```
*(Optional) Configure `EPOCLAIM_TAVILY_API_KEY` for live web search or `EPOCLAIM_BIFROST_BASE_URL` for LLM semantic assessment. If omitted, EpoClaim defaults cleanly to offline deterministic reference mode.*

### 3. Running EpoClaim

**Start Backend Server:**
```bash
python -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
```
- Interactive Swagger API: `http://127.0.0.1:8000/docs`
- Health check: `http://127.0.0.1:8000/api/v1/health`

**Start Frontend UI:**
```bash
cd frontend
npm run dev
```
- Open your browser at `http://localhost:5173`

**Build Chrome Extension:**
```bash
cd extension
npm run build
```
- Compiled unpacked extension is output to `extension/dist/` and packaged to `frontend/public/downloads/epoclaim-extension.zip`.

**Run Test Suite:**
```bash
python -m pytest backend/tests -v
```

---

## Developer

**Souvik Dey — Lead Architect & Developer**

Researched, architected, and engineered EpoClaim, including its temporal decay mathematics, proposition decomposition engine, stance-neutral evidence reranker, bitemporal evaluation suite, Chrome Extension, SDKs, and forensic web interface.

- **GitHub Profile**: [@Souvik-Dey-2029](https://github.com/Souvik-Dey-2029)
- **Repository**: [https://github.com/Souvik-Dey-2029/EpoClaim](https://github.com/Souvik-Dey-2029/EpoClaim)

---

## Attribution & Legal Notices

EpoClaim incorporates architectural patterns and methodologies from open-source research projects:

- **StaleBench** (`KaranSinghDev/StaleBench`, Apache 2.0): Evaluation concepts, Wilson 95% score interval formulations, and whole-token phrase matching adapted under Apache 2.0.
- **LLM Hallucination Detector** (`SYasJ/llm-hallucination-detector`, MIT): Payload size validation, request sanitation, and error masking patterns adapted under MIT.
- **RAGEval** (`pandeyvishwas51-oss/rageval`, MIT): Evaluation registry patterns and ISO temporal parser adapted under MIT (with half-life decay math corrected to strict $2^{-a/T_{1/2}}$).
- **Independent Implementations**: All Reciprocal Rank Fusion, BM25 ranking, stance-neutral reranking, decomposition logic, and bitemporal reasoning routines are independently authored clean-room implementations.

For full license texts and copyright statements, please see [`THIRD_PARTY_NOTICES`](THIRD_PARTY_NOTICES) and [`LICENSE`](LICENSE).
