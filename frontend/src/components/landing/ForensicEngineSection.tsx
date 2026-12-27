import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePaperExpansion } from "./usePaperExpansion";

gsap.registerPlugin(ScrollTrigger);

const PIPELINE_STEPS = [
  { id: "01", title: "Claim extraction", detail: "Decomposes prose into atomic, testable propositions." },
  { id: "02", title: "Web evidence retrieval", detail: "Queries live sources for primary corroboration." },
  { id: "03", title: "Source relevance", detail: "Ranks authority, domain trust, and semantic match." },
  { id: "04", title: "Semantic assessment", detail: "Evaluates entailment, nuance, and contradiction." },
  { id: "05", title: "Temporal comparison", detail: "Aligns claim timestamps against latest evidence." },
  { id: "06", title: "Final verdict", detail: "Assigns a calibrated, evidence-backed status." },
];

const ILLUSTRATIVE_SOURCES = [
  {
    domain: "official-release.example.org",
    date: "2024-10-14",
    excerpt: "Release notes confirm v3.13 is now the active stable distribution, superseding v3.11.",
    stance: "CONTRADICTS",
  },
  {
    domain: "documentation.example.dev",
    date: "2024-10-16",
    excerpt: "Migration guide updated for current runtime defaults and deprecation schedule.",
    stance: "SUPPORTS UPDATE",
  },
];

export function ForensicEngineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  usePaperExpansion(sectionRef);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".forensic-step-item", {
        x: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".forensic-pipeline-list",
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="forensic-engine"
      className="cine-section cine-forensic-section"
      aria-labelledby="forensic-heading"
    >
      <div className="cine-container cine-paper-frame">
        <div className="cine-section-header">
          <div className="cine-eyebrow" data-motion="eyebrow">02 / THE INVESTIGATION</div>
          <h2 id="forensic-heading" className="cine-section-title" data-motion="headline-left">
            EVERY CLAIM NEEDS EVIDENCE.
          </h2>
          <p className="cine-section-desc" data-motion="description">
            EpoClaim breaks AI-generated answers into individual claims, investigates
            them against web evidence and evaluates whether the information remains
            accurate.
          </p>
        </div>

        {/* Forensic Analysis Interface Centerpiece */}
        <div className="cine-forensic-board">
          <div className="cine-illustrative-badge">
            ILLUSTRATIVE FORENSIC WORKBENCH • SAMPLE DATA
          </div>

          <div className="cine-forensic-grid">
            {/* Left: Illustrative AI-Generated Answer + Evidence Sources */}
            <div className="cine-forensic-left">
              <div className="cine-forensic-card">
                <div className="cine-panel-top">
                  <span className="mono-label">AI-GENERATED ANSWER (ILLUSTRATIVE)</span>
                  <span className="cine-status-tag tag-sage">2 ATOMIC CLAIMS</span>
                </div>
                <p className="cine-forensic-answer">
                  &ldquo;The framework&rsquo;s latest stable release is{" "}
                  <mark className="cine-claim-highlight">version 3.11</mark>, and it{" "}
                  <mark className="cine-claim-highlight">
                    introduces faster runtime execution
                  </mark>
                  .&rdquo;
                </p>
              </div>

              {/* Evidence-Source Visualization */}
              <div className="cine-evidence-list">
                <div className="mono-label cine-evidence-header">
                  RETRIEVED EVIDENCE SOURCES (ILLUSTRATIVE)
                </div>
                {ILLUSTRATIVE_SOURCES.map((src) => (
                  <div key={src.domain} className="cine-evidence-item" data-motion="card-expand">
                    <div className="cine-evidence-meta">
                      <span className="cine-evidence-domain mono-label">{src.domain}</span>
                      <span className="cine-evidence-date mono-label">{src.date}</span>
                    </div>
                    <p className="cine-evidence-excerpt">{src.excerpt}</p>
                    <div className="cine-evidence-stance">
                      <span
                        className={`cine-stance-dot ${
                          src.stance === "CONTRADICTS" ? "is-contra" : "is-support"
                        }`}
                      />
                      <span className="mono-label">{src.stance}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Atomic Claim Investigation Pipeline */}
            <div className="cine-forensic-right">
              <div className="mono-label cine-pipeline-header">
                ATOMIC CLAIM INVESTIGATION
              </div>
              <ol className="forensic-pipeline-list">
                {PIPELINE_STEPS.map((step) => (
                  <li key={step.id} className="forensic-step-item">
                    <div className="forensic-step-num mono-label">{step.id}</div>
                    <div className="forensic-step-body">
                      <h3 className="forensic-step-title">{step.title}</h3>
                      <p className="forensic-step-detail">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
