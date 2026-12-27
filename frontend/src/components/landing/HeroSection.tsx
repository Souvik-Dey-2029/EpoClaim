import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TemporalHourglass3D } from "../TemporalHourglass3D";
import type { CircleOrigin } from "../../motion/hooks";

interface HeroSectionProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onExploreEngine: () => void;
}

export function HeroSection({ onLaunchAnalyzer, onExploreEngine }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
      <div className="cine-hero-inner">
        {/* Upper-middle: 3D Hourglass + Orbital Rings */}
        <div className="cine-hourglass-stage" aria-hidden="true">
          {/* Orbital SVG curves */}
          <svg
            className="cine-orbital-svg"
            viewBox="0 0 520 520"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="orbitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#16D6A0" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#9CEBD0" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#8D62D8" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="orbitGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#9CEBD0" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#16D6A0" stopOpacity="0.06" />
              </linearGradient>
            </defs>

            <g className="cine-orbit-ring cine-orbit-ring-1">
              <ellipse
                cx="260"
                cy="260"
                rx="224"
                ry="88"
                transform="rotate(-18 260 260)"
                stroke="url(#orbitGrad1)"
                strokeWidth="1"
              />
              <circle cx="468" cy="192" r="3" fill="#16D6A0" />
            </g>

            <g className="cine-orbit-ring cine-orbit-ring-2">
              <ellipse
                cx="260"
                cy="260"
                rx="196"
                ry="76"
                transform="rotate(24 260 260)"
                stroke="url(#orbitGrad2)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle cx="82" cy="180" r="2.5" fill="#9CEBD0" />
            </g>

            <circle
              cx="260"
              cy="260"
              r="148"
              stroke="rgba(22, 214, 160, 0.12)"
              strokeWidth="1"
            />
          </svg>

          {/* Soft shadow under hourglass */}
          <div className="cine-hourglass-shadow" />

          {/* Existing 3D Hourglass */}
          <div className="cine-hourglass-canvas-wrap">
            <TemporalHourglass3D />
          </div>
        </div>

        {/* Eyebrow beneath main visual */}
        <div className="cine-eyebrow hero-stagger">
          EPOCLAIM • TEMPORAL VERIFICATION ENGINE
        </div>

        {/* Oversized Editorial Headlines */}
        <h1 className="cine-hero-title hero-stagger">
          <span className="cine-hero-line">AI ANSWERS AGE.</span>
          <span className="cine-hero-line cine-hero-line-accent">TRUTH SHOULD NOT.</span>
        </h1>

        {/* Supporting copy */}
        <p className="cine-hero-copy hero-stagger">
          AI answers can become outdated without warning. EpoClaim investigates the
          claims behind them, checks the evidence, and reveals when the truth has
          changed.
        </p>

        {/* CTAs */}
        <div className="cine-hero-actions hero-stagger">
          <button
            type="button"
            className="cine-btn-primary"
            onClick={handlePrimaryClick}
          >
            <span>CHECK AN AI ANSWER</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            className="cine-btn-secondary"
            onClick={onExploreEngine}
          >
            <span>EXPLORE THE ENGINE</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>

        {/* Subtle scroll indicator */}
        <div className="cine-scroll-indicator hero-stagger" aria-hidden="true">
          <span className="cine-scroll-line" />
          <span className="mono-label">SCROLL TO INVESTIGATE</span>
        </div>
      </div>
    </section>
  );
}
