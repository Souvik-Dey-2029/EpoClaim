import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePaperExpansion } from "./usePaperExpansion";

gsap.registerPlugin(ScrollTrigger);

export function ForensicEngineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  usePaperExpansion(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".cine-s2-reveal", {
        x: -28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });

      gsap.from(".cine-pipeline-step", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cine-pipeline-row",
          start: "top 78%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="forensic-engine"
      className="cine-section cine-forensic-section"
      aria-label="Forensic Claim Verification"
    >
      <div className="cine-paper-surface">
        <div className="cine-flow-grid">
          {/* Left: Narrative */}
          <div className="cine-copy-column">
            <div className="cine-section-index mono-label cine-s2-reveal">
              02 / THE INVESTIGATION
            </div>

            <h2 className="cine-section-headline cine-s2-reveal">
              EVERY CLAIM NEEDS{" "}
              <span className="cine-headline-accent">EVIDENCE.</span>
            </h2>

            <p className="cine-section-copy cine-s2-reveal">
              EpoClaim decomposes AI-generated answers into atomic claims,
              investigates them against web evidence and assesses their factual
              and temporal validity.
            </p>
          </div>

          {/* Center-Left: Hourglass Reserve */}
          <div className="cine-hourglass-gap" aria-hidden="true" />

          {/* Right: 4-Step Horizontal Investigation Pipeline */}
          <div className="cine-pipeline-row">
            <div className="cine-pipeline-step">
              <span className="mono-label">AI ANSWER</span>
              <p className="cine-node-body">
                Full generated response ingested for forensic inspection.
              </p>
            </div>

            <div className="cine-pipeline-step">
              <span className="mono-label">ATOMIC CLAIMS</span>
              <ul className="cine-claim-mini-list">
                <li>Claim 1</li>
                <li>Claim 2</li>
                <li>Claim 3</li>
              </ul>
            </div>

            <div className="cine-pipeline-step">
              <span className="mono-label">WEB EVIDENCE</span>
              <p className="cine-node-body">
                Live primary sources retrieved with publication timestamps.
              </p>
            </div>

            <div className="cine-pipeline-step">
              <span className="mono-label">ANALYSIS</span>
              <p className="cine-node-body">
                Semantic alignment &amp; temporal validity scored.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
