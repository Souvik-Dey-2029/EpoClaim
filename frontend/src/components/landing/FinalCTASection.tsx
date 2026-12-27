import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CircleOrigin } from "../../motion/hooks";

gsap.registerPlugin(ScrollTrigger);

interface FinalCTASectionProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onOpenExtensionInstall: () => void;
}

export function FinalCTASection({
  onLaunchAnalyzer,
  onOpenExtensionInstall,
}: FinalCTASectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".cine-cta-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });
    }, section);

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
      id="final-cta"
      className="cine-section cine-cta-section"
      aria-label="Start Verifying"
    >
      <div className="cine-editorial-grid cine-split-grid">
        <div className="cine-copy-column">
          <div className="cine-section-index mono-label cine-cta-reveal">
            04 / BEGIN VERIFICATION
          </div>

          <h2 className="cine-section-headline cine-cta-headline cine-cta-reveal">
            <span>DON&apos;T JUST READ AI ANSWERS.</span>
            <span className="cine-headline-accent">QUESTION THEIR AGE.</span>
          </h2>

          <p className="cine-section-copy cine-cta-reveal">
            Bring temporal awareness and evidence-backed verification to the
            answers you rely on.
          </p>

          <div className="cine-hero-actions cine-cta-reveal">
            <button
              type="button"
              className="cine-btn cine-btn-primary"
              onClick={handleLaunch}
            >
              START VERIFYING
            </button>
            <button
              type="button"
              className="cine-btn cine-btn-secondary"
              onClick={onOpenExtensionInstall}
            >
              ADD TO CHROME
            </button>
          </div>
        </div>

        <div className="cine-visual-reserve" aria-hidden="true" />
      </div>
    </section>
  );
}
