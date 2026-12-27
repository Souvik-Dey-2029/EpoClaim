import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePaperExpansion } from "./usePaperExpansion";

gsap.registerPlugin(ScrollTrigger);

const VERDICT_CATEGORIES = [
  {
    code: "01",
    label: "SUPPORTED",
    tone: "supported",
    description: "Backed by reliable evidence.",
  },
  {
    code: "02",
    label: "CONTRADICTED",
    tone: "contradicted",
    description: "Refuted by credible sources.",
  },
  {
    code: "03",
    label: "PARTIALLY SUPPORTED",
    tone: "partial",
    description: "Mixed or incomplete support.",
  },
  {
    code: "04",
    label: "OUTDATED",
    tone: "outdated",
    description: "Was true earlier but no longer current.",
  },
  {
    code: "05",
    label: "INSUFFICIENT EVIDENCE",
    tone: "insufficient",
    description: "Not enough reliable information.",
  },
];

export function VerdictSection() {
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
      gsap.from(".cine-s3-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });

      gsap.from(".cine-verdict-card", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cine-verdict-grid",
          start: "top 75%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="verdict-categories"
      className="cine-section cine-verdict-section"
      aria-label="EpoClaim Verdict Categories"
    >
      <div className="cine-paper-surface">
        <div className="cine-flow-grid">
          {/* Left: Narrative */}
          <div className="cine-copy-column">
            <div className="cine-section-index mono-label cine-s3-reveal">
              03 / THE VERDICT
            </div>

            <h2 className="cine-section-headline cine-s3-reveal">
              KNOW WHAT IS TRUE.{" "}
              <span className="cine-headline-accent">NOW.</span>
            </h2>

            <p className="cine-section-copy cine-s3-reveal">
              A clear, evidence-backed verdict for each claim, not just a yes or
              no.
            </p>
          </div>

          {/* Center-Left: Hourglass Reserve */}
          <div className="cine-hourglass-gap" aria-hidden="true" />

          {/* Right: 5-Column Verdict Taxonomy */}
          <div className="cine-verdict-grid" role="list">
            {VERDICT_CATEGORIES.map((v) => (
              <div
                key={v.label}
                className={`cine-verdict-card cine-tone-${v.tone}`}
                role="listitem"
              >
                <span className="cine-verdict-dot" aria-hidden="true" />
                <span className="cine-verdict-title">{v.label}</span>
                <p className="cine-verdict-desc">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
