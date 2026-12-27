import { useRef } from "react";
import { usePaperExpansion } from "./usePaperExpansion";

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
  usePaperExpansion(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="verdicts"
      className="cine-section cine-verdict-section"
      aria-labelledby="verdict-heading"
    >
      <div className="cine-container cine-paper-frame">
        <div className="cine-section-header">
          <div className="cine-eyebrow" data-motion="eyebrow">03 / THE VERDICT</div>
          <h2 id="verdict-heading" className="cine-section-title" data-motion="headline-left">
            KNOW WHAT IS TRUE. NOW.
          </h2>
          <p className="cine-section-desc" data-motion="description">
            EpoClaim distinguishes unsupported claims from genuinely outdated claims,
            giving every proposition a precise, evidence-grounded classification.
          </p>
        </div>

        <div className="cine-verdict-grid">
          {VERDICT_PANELS.map((panel, idx) => (
            <article
              key={panel.key}
              className="cine-verdict-panel"
              data-motion={idx % 2 === 0 ? "alternate-left" : "alternate-right"}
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
