import { useRef } from "react";
import { usePaperExpansion } from "./usePaperExpansion";
import { ChromeIcon } from "../ChromeExtensionModal";
import type { CircleOrigin } from "../../motion/hooks";

interface HeroSectionProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onOpenExtensionInstall: () => void;
  onExploreEngine: () => void;
}

export function HeroSection({
  onLaunchAnalyzer,
  onOpenExtensionInstall,
  onExploreEngine,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  usePaperExpansion(sectionRef, { immediate: true, delay: 0.35 });

  const handlePrimaryClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onLaunchAnalyzer({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="cine-hero-section"
      aria-label="EpoClaim Temporal Verification Engine"
    >
      <div className="cine-hero-stage cine-paper-frame">
        {/* Top Headline */}
        <h1 className="cine-hero-headline-top" data-motion="headline-left">
          AI ANSWERS AGE.
        </h1>

        {/* Center Spacer for Persistent 3D Hourglass */}
        <div className="cine-hero-center-spacer" aria-hidden="true" />

        {/* Lower Headline */}
        <h2 className="cine-hero-headline-bottom" data-motion="headline-right">
          TRUTH SHOULD NOT.
        </h2>

        {/* Bottom Split Row: Description Left, CTAs Right */}
        <div className="cine-hero-bottom-row">
          <p className="cine-hero-desc-left" data-motion="description">
            An answer can sound completely confident and still be temporally outdated.
            EpoClaim deconstructs AI responses into atomic propositions, audits their
            temporal validity intervals against live consensus, and restores grounded
            truth.
          </p>

          <div className="cine-hero-cta-group">
            <button
              type="button"
              className="cine-btn-amber"
              data-motion="cta"
              onClick={handlePrimaryClick}
            >
              <span>Check an AI Answer</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              className="cine-btn-chrome"
              data-motion="cta"
              onClick={onOpenExtensionInstall}
            >
              <ChromeIcon size={16} />
              <span>Add to Chrome</span>
              <span className="cine-free-badge">FREE</span>
            </button>
          </div>
        </div>

        {/* Bottom-Center Scroll Pill */}
        <button
          type="button"
          className="cine-scroll-pill"
          data-motion="cta"
          onClick={onExploreEngine}
        >
          <span>SCROLL TO INVESTIGATE</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>
    </section>
  );
}
