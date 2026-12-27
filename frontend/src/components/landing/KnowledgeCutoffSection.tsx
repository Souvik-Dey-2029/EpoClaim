import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePaperExpansion } from "./usePaperExpansion";

gsap.registerPlugin(ScrollTrigger);

export function KnowledgeCutoffSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);

  usePaperExpansion(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    const marker = markerRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".cine-s1-reveal", {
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

      if (marker) {
        gsap.fromTo(
          marker,
          { left: "12%" },
          {
            left: "88%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 60%",
              end: "bottom 40%",
              scrub: 0.6,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="knowledge-cutoff"
      className="cine-section cine-cutoff-section"
      aria-label="Temporal Invalidity"
    >
      <div className="cine-paper-surface">
        <div className="cine-flow-grid">
          {/* Left: Narrative */}
          <div className="cine-copy-column">
            <div className="cine-section-index mono-label cine-s1-reveal">
              01 / THE PROBLEM
            </div>

            <h2 className="cine-section-headline cine-s1-reveal">
              <span>TRUE THEN.</span>
              <span className="cine-headline-accent">WRONG NOW?</span>
            </h2>

            <p className="cine-section-copy cine-s1-reveal">
              An answer can be correct when generated and dangerously outdated
              months later. EpoClaim investigates the moment when information
              changes.
            </p>
          </div>

          {/* Center-Left: Hourglass Reserve */}
          <div className="cine-hourglass-gap" aria-hidden="true" />

          {/* Right: Side-by-Side Temporal Comparison */}
          <div className="cine-timeline-panel cine-s1-reveal">
            <div className="cine-timeline-header">
              <span className="mono-label">TEMPORAL DRIFT</span>
              <span className="cine-demo-badge mono-label">
                ILLUSTRATIVE DEMO
              </span>
            </div>

            <div className="cine-timeline-states">
              <div className="cine-state-block">
                <div className="cine-state-label mono-label">
                  ORIGINAL AI ANSWER
                </div>
                <p className="cine-state-text">
                  “The iPhone 16 Pro Max is Apple&apos;s latest flagship.”
                </p>
                <span className="cine-state-meta mono-label">
                  GENERATED: JAN 2025
                </span>
              </div>

              <div className="cine-time-passes">
                <span className="mono-label">TIME PASSES</span>
                <div className="cine-timeline-track-wrap">
                  <div className="cine-timeline-track" />
                  <div ref={markerRef} className="cine-timeline-marker" />
                </div>
              </div>

              <div className="cine-state-block cine-state-current">
                <div className="cine-state-label mono-label">
                  CURRENT REALITY
                </div>
                <p className="cine-state-text">
                  “Apple has since released the iPhone 17 Pro Max.”
                </p>
                <span className="cine-state-meta cine-meta-stale mono-label">
                  UPDATED: SEP 2025
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
