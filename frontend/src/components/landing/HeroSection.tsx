import { useEffect, useRef } from "react";
import gsap from "gsap";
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

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".cine-hero-eyebrow", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        delay: 0.15,
      })
        .from(
          ".cine-hero-line-inner",
          {
            yPercent: 110,
            duration: 0.85,
            stagger: 0.12,
          },
          "-=0.35"
        )
        .from(
          ".cine-hero-copy",
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.4"
        )
        .from(
          ".cine-hero-actions .cine-btn",
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
          },
          "-=0.35"
        )
        .from(
          ".cine-scroll-indicator",
          {
            opacity: 0,
            y: 10,
            duration: 0.5,
          },
          "-=0.2"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  const handleLaunch = (e: React.MouseEvent<HTMLButtonElement>) => {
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
      className="cine-section cine-hero-section"
      aria-label="EpoClaim Temporal Verification Engine"
    >
      <div className="cine-editorial-grid cine-hero-grid">
        {/* Left / Central Content Column */}
        <div className="cine-hero-content">
          <div className="cine-hero-eyebrow mono-label">
            <span className="cine-eyebrow-dot" />
            EPOCLAIM / TEMPORAL VERIFICATION ENGINE
          </div>

          <h1 className="cine-hero-headline">
            <span className="cine-hero-line-mask">
              <span className="cine-hero-line-inner">AI ANSWERS AGE.</span>
            </span>
            <span className="cine-hero-line-mask">
              <span className="cine-hero-line-inner cine-headline-accent">
                TRUTH SHOULD NOT.
              </span>
            </span>
          </h1>

          <p className="cine-hero-copy">
            AI answers can sound certain and still be temporally outdated.
            EpoClaim investigates individual claims, retrieves evidence and
            evaluates whether the information remains accurate.
          </p>

          <div className="cine-hero-actions">
            <button
              type="button"
              className="cine-btn cine-btn-primary"
              onClick={handleLaunch}
            >
              CHECK AN AI ANSWER
            </button>
            <button
              type="button"
              className="cine-btn cine-btn-secondary cine-btn-chrome"
              onClick={onOpenExtensionInstall}
            >
              <ChromeIcon size={16} />
              <span>ADD TO CHROME</span>
            </button>
          </div>
        </div>

        {/* Right Visual Reserve for Persistent 3D Hourglass */}
        <div className="cine-visual-reserve" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="cine-scroll-indicator"
        onClick={onExploreEngine}
        aria-label="Scroll to explore temporal verification"
      >
        <span className="mono-label">SCROLL TO INVESTIGATE</span>
        <span className="cine-scroll-line" />
      </button>
    </section>
  );
}
