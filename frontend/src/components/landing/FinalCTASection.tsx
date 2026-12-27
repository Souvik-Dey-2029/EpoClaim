import { useRef } from "react";
import { usePaperExpansion } from "./usePaperExpansion";
import type { CircleOrigin } from "../../motion/hooks";

interface FinalCTASectionProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onOpenExtensionInstall: () => void;
}

export function FinalCTASection({
  onLaunchAnalyzer,
  onOpenExtensionInstall,
}: FinalCTASectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  usePaperExpansion(sectionRef);
  const handleStartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onLaunchAnalyzer({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section
      ref={sectionRef}
      className="cine-section cine-final-cta-section"
      aria-labelledby="final-cta-heading"
    >
      <div className="cine-container cine-final-inner cine-paper-frame">
        <h2 id="final-cta-heading" className="cine-final-title">
          <span data-motion="headline-left">DON&rsquo;T JUST READ AI ANSWERS.</span>
          <span className="cine-hero-line-accent" data-motion="headline-right">
            QUESTION THEIR AGE.
          </span>
        </h2>
        <p className="cine-final-desc" data-motion="description">
          Bring evidence and temporal awareness to the answers you rely on.
        </p>
        <div className="cine-hero-actions">
          <button
            type="button"
            className="cine-btn-primary"
            data-motion="cta"
            onClick={handleStartClick}
          >
            <span>START VERIFYING</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="cine-btn-secondary"
            data-motion="cta"
            onClick={onOpenExtensionInstall}
          >
            <span>ADD TO CHROME</span>
          </button>
        </div>
      </div>
    </section>
  );
}
