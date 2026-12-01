import type { LandingHeroProps } from "./LandingHero";
import { ChromeIcon } from "./ChromeExtensionModal";
import "./MobileLandingPage.css";

export function MobileLandingPage({
  onLaunchAnalyzer,
  onNavigateBenchmark,
  onNavigateDevelopers = () => {},
  onOpenExtensionInstall,
}: LandingHeroProps) {
  return (
    <div className="mobile-landing">
      {/* 1. Hero */}
      <section className="mobile-section">
        <div className="mobile-eyebrow">TEMPORAL VERIFICATION ENGINE</div>
        <h1 className="mobile-hero-title">
          AI Answers Age.
          <span>Truth Should Not.</span>
        </h1>
        <p className="mobile-hero-subtitle">
          EpoClaim dissects AI responses into atomic claims, verifies them against live
          evidence across time, and flags outdated facts before you trust them.
        </p>

        <div className="mobile-cta-stack">
          <button
            type="button"
            className="mobile-btn-primary"
            onClick={onLaunchAnalyzer}
          >
            Check an AI Answer →
          </button>
          <button
            type="button"
            className="mobile-btn-secondary"
            onClick={onOpenExtensionInstall}
          >
            <ChromeIcon />
            <span>Add to Chrome — Free</span>
          </button>
        </div>
      </section>

      {/* 2. Temporal Drift Example */}
      <section className="mobile-section">
        <div className="mobile-eyebrow">WHY ANSWERS GO STALE</div>
        <h2 className="mobile-section-title">Pretraining Cutoff vs. Live Reality</h2>

        <div className="mobile-card stale">
          <div className="mobile-card-header">
            <span>SNAPSHOT • NOV 17, 2023</span>
            <span className="mobile-pill amber">OUTDATED</span>
          </div>
          <p className="mobile-card-quote">
            "OpenAI is headquartered in San Francisco. Its interim CEO is Mira Murati."
          </p>
        </div>

        <div className="mobile-card fresh">
          <div className="mobile-card-header">
            <span>LIVE REALITY • VERIFIED</span>
            <span className="mobile-pill emerald">GROUNDED FACT</span>
          </div>
          <p className="mobile-card-quote">
            "Sam Altman officially returned as CEO of OpenAI on Nov 29, 2023. Mira Murati
            returned to CTO."
          </p>
        </div>
      </section>

      {/* 3. Verification Pipeline */}
      <section className="mobile-section">
        <div className="mobile-eyebrow">THE ENGINE</div>
        <h2 className="mobile-section-title">Four-Stage Forensic Pipeline</h2>

        <div className="mobile-steps-grid">
          <div className="mobile-step-card">
            <span className="mobile-step-num">01 • DECOMPOSE</span>
            <div className="mobile-step-title">Atomic Claim Extraction</div>
            <div className="mobile-step-desc">
              Splits compound AI responses into isolated, verifiable propositions.
            </div>
          </div>

          <div className="mobile-step-card">
            <span className="mobile-step-num">02 • RETRIEVE</span>
            <div className="mobile-step-title">Stance-Neutral Evidence</div>
            <div className="mobile-step-desc">
              Combines BM25, dense vectors, and live web retrieval with RRF.
            </div>
          </div>

          <div className="mobile-step-card">
            <span className="mobile-step-num">03 • VERIFY</span>
            <div className="mobile-step-title">Temporal Supersedence</div>
            <div className="mobile-step-desc">
              Models exponential half-life decay and detects newer contradicting facts.
            </div>
          </div>

          <div className="mobile-step-card">
            <span className="mobile-step-num">04 • CORRECT</span>
            <div className="mobile-step-title">Grounded Synthesis</div>
            <div className="mobile-step-desc">
              Produces an updated, citation-backed correction with zero filler.
            </div>
          </div>
        </div>
      </section>

      {/* 4. Benchmark Proof */}
      <section className="mobile-section">
        <div className="mobile-eyebrow">EMPIRICAL BENCHMARK</div>
        <h2 className="mobile-section-title">18-Scenario Stress Suite</h2>

        <div className="mobile-metrics-row">
          <div className="mobile-metric-box">
            <div className="mobile-metric-val">100%</div>
            <div className="mobile-metric-lbl">Parent Verdict Accuracy</div>
          </div>
          <div className="mobile-metric-box">
            <div className="mobile-metric-val">100%</div>
            <div className="mobile-metric-lbl">Stale Detection Rate</div>
          </div>
          <div className="mobile-metric-box">
            <div className="mobile-metric-val">0.0%</div>
            <div className="mobile-metric-lbl">False Stale Rate</div>
          </div>
        </div>

        <button
          type="button"
          className="mobile-btn-secondary"
          onClick={onNavigateBenchmark}
        >
          Explore Benchmark Suite →
        </button>
      </section>

      {/* 5. Footer */}
      <footer className="mobile-footer">
        <div className="mobile-eyebrow">EPOCLAIM PLATFORM</div>
        <div className="mobile-footer-links">
          <button type="button" className="mobile-footer-link" onClick={onLaunchAnalyzer}>
            Answer Analyzer
          </button>
          <button type="button" className="mobile-footer-link" onClick={onNavigateBenchmark}>
            Benchmark Suite
          </button>
          <button type="button" className="mobile-footer-link" onClick={onOpenExtensionInstall}>
            Chrome Extension
          </button>
          <button type="button" className="mobile-footer-link" onClick={onNavigateDevelopers}>
            Developer Hub
          </button>
        </div>
      </footer>
    </div>
  );
}
