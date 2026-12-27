import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VERDICT_PANELS = [
  {
    key: "SUPPORTED",
    title: "SUPPORTED",
    symbol: "✓",
    accent: "#4ade80",
    bg: "rgba(16, 75, 45, 0.25)",
    border: "rgba(74, 222, 128, 0.3)",
    description: "Corroborated by current primary evidence with no temporal conflict.",
  },
  {
    key: "CONTRADICTED",
    title: "CONTRADICTED",
    symbol: "✗",
    accent: "#fca5a5",
    bg: "rgba(127, 29, 29, 0.28)",
    border: "rgba(248, 113, 113, 0.35)",
    description: "Directly refuted by authoritative sources at the time of verification.",
  },
  {
    key: "PARTIALLY_SUPPORTED",
    title: "PARTIALLY SUPPORTED",
    symbol: "◐",
    accent: "#fde047",
    bg: "rgba(161, 98, 7, 0.24)",
    border: "rgba(250, 204, 21, 0.3)",
    description: "Contains accurate elements alongside unverified or nuanced details.",
  },
  {
    key: "OUTDATED",
    title: "OUTDATED",
    symbol: "⏳",
    accent: "#f87171",
    bg: "rgba(153, 27, 27, 0.28)",
    border: "rgba(248, 113, 113, 0.38)",
    description: "Was accurate at generation, but has since been superseded by newer events.",
  },
  {
    key: "INSUFFICIENT_EVIDENCE",
    title: "INSUFFICIENT EVIDENCE",
    symbol: "⊘",
    accent: "#d6d3d1",
    bg: "rgba(68, 64, 60, 0.28)",
    border: "rgba(168, 162, 158, 0.28)",
    description: "Available web evidence cannot conclusively confirm or refute the claim.",
  },
];

export function VerdictSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".cine-verdict-panel", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cine-verdict-grid",
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="verdicts"
      className="cine-section cine-verdict-section"
      aria-labelledby="verdict-heading"
    >
      <div className="cine-container">
        <div className="cine-section-header">
          <div className="cine-eyebrow">03 / THE VERDICT</div>
          <h2 id="verdict-heading" className="cine-section-title">
            KNOW WHAT IS TRUE. NOW.
          </h2>
          <p className="cine-section-desc">
            EpoClaim distinguishes unsupported claims from genuinely outdated claims,
            giving every proposition a precise, evidence-grounded classification.
          </p>
        </div>

        <div className="cine-verdict-grid">
          {VERDICT_PANELS.map((panel) => (
            <article
              key={panel.key}
              className="cine-verdict-panel"
              style={{
                borderColor: panel.border,
                backgroundColor: panel.bg,
              }}
            >
              <div className="cine-verdict-top">
                <span
                  className="cine-verdict-symbol"
                  style={{ color: panel.accent, borderColor: panel.border }}
                  aria-hidden="true"
                >
                  {panel.symbol}
                </span>
                <span className="cine-verdict-code mono-label" style={{ color: panel.accent }}>
                  {panel.title}
                </span>
              </div>
              <p className="cine-verdict-desc">{panel.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
