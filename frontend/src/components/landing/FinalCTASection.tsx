import type { CircleOrigin } from "../../motion/hooks";

interface FinalCTASectionProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onOpenExtensionInstall: () => void;
}

export function FinalCTASection({
  onLaunchAnalyzer,
  onOpenExtensionInstall,
}: FinalCTASectionProps) {
  const handleStartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onLaunchAnalyzer({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section className="cine-section cine-final-cta-section" aria-labelledby="final-cta-heading">
      <div className="cine-final-glow" aria-hidden="true" />
      <div className="cine-container cine-final-inner">
        <h2 id="final-cta-heading" className="cine-final-title">
          <span>DON&rsquo;T JUST READ AI ANSWERS.</span>
          <span className="cine-hero-line-accent">QUESTION THEIR AGE.</span>
        </h2>
        <p className="cine-final-desc">
          Bring evidence and temporal awareness to the answers you rely on.
        </p>
        <div className="cine-hero-actions">
          <button
            type="button"
            className="cine-btn-primary"
            onClick={handleStartClick}
          >
            <span>START VERIFYING</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="cine-btn-secondary"
            onClick={onOpenExtensionInstall}
          >
            <span>ADD TO CHROME</span>
          </button>
        </div>
      </div>
    </section>
  );
}
