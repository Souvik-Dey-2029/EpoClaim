import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePaperExpansion } from "./usePaperExpansion";

gsap.registerPlugin(ScrollTrigger);

export function KnowledgeCutoffSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  usePaperExpansion(sectionRef);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) {
      setProgress(1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 55%",
        scrub: 0.4,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const isShifted = progress > 0.48;

  return (
    <section
      ref={sectionRef}
      id="knowledge-cutoff"
      className="cine-section cine-cutoff-section"
      aria-labelledby="cutoff-heading"
    >
      <div className="cine-container cine-paper-frame">
        <div className="cine-section-header">
          <div className="cine-eyebrow" data-motion="eyebrow">01 / THE PROBLEM</div>
          <h2 id="cutoff-heading" className="cine-section-title">
            <span data-motion="headline-left">TRUE THEN.</span>
            <span className="cine-text-muted" data-motion="headline-right">WRONG NOW?</span>
          </h2>
          <p className="cine-section-desc" data-motion="description">
            An answer can be perfectly correct when generated and dangerously outdated
            months later. Traditional fact-checking often misses the moment when
            information changes.
          </p>
        </div>

        {/* Interactive Editorial Comparison */}
        <div className="cine-cutoff-stage">
          <div className="cine-illustrative-badge">
            ILLUSTRATIVE EXAMPLE • TEMPORAL DRIFT SIMULATION
          </div>

          <div className="cine-comparison-grid">
            {/* Left: Original AI Answer */}
            <article
              className={`cine-compare-panel ${!isShifted ? "is-active" : "is-historical"}`}
              data-motion="card-expand"
            >
              <div className="cine-panel-top">
                <span className="mono-label">ORIGINAL AI ANSWER</span>
                <span className="cine-status-tag tag-emerald">VALID AT GENERATION</span>
              </div>
              <div className="cine-panel-timestamp mono-label">
                CAPTURED • NOV 2023
              </div>
              <blockquote className="cine-panel-quote">
                &ldquo;The organization&rsquo;s interim leadership is currently overseeing
                operations following the recent executive transition.&rdquo;
              </blockquote>
              <div className="cine-panel-meta">
                <span className="mono-label">MODEL CUTOFF SNAPSHOT</span>
                <span className="cine-meta-value">Accurate at T₀</span>
              </div>
            </article>

            {/* Center: Cinematic Timeline & Moving Marker */}
            <div className="cine-timeline-bridge" aria-hidden="true">
              <div className="cine-timeline-track">
                <div
                  className="cine-timeline-fill"
                  style={{ height: `${Math.round(progress * 100)}%` }}
                />
                <div
                  className="cine-timeline-marker"
                  style={{ top: `${Math.round(progress * 100)}%` }}
                >
                  <span className="cine-marker-pulse" />
                </div>
              </div>
              <div className="cine-timeline-label mono-label">
                {isShifted ? "REALITY SHIFTED" : "TIME ELAPSING"}
              </div>
            </div>

            {/* Right: Current Reality */}
            <article
              className={`cine-compare-panel ${isShifted ? "is-active is-shifted" : ""}`}
              data-motion="card-expand"
            >
              <div className="cine-panel-top">
                <span className="mono-label">CURRENT REALITY</span>
                <span className="cine-status-tag tag-violet">TEMPORAL CHANGE DETECTED</span>
              </div>
              <div className="cine-panel-timestamp mono-label">
                VERIFIED • PRESENT DAY
              </div>
              <blockquote className="cine-panel-quote">
                &ldquo;Permanent executive leadership was reinstated shortly after,
                superseding the interim appointment.&rdquo;
              </blockquote>
              <div className="cine-panel-meta">
                <span className="mono-label">NEW EVIDENCE</span>
                <span className="cine-meta-value">Superseded at T₁</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
