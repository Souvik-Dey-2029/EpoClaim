import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TemporalHourglass3D } from "../TemporalHourglass3D";

gsap.registerPlugin(ScrollTrigger);

interface CinematicHourglassControllerProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

/**
 * Continuous 3D Hourglass Storytelling Controller:
 * Coordinates one persistent TemporalHourglass3D + orbital ring system
 * across Hero -> Knowledge Cutoff -> Forensic Engine -> Verdict -> Final CTA.
 */
export function CinematicHourglassController({
  containerRef,
}: CinematicHourglassControllerProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const orbitRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    const stage = stageRef.current;
    const orbit = orbitRef.current;
    if (!root || !stage || !orbit) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth <= 768;

    const ctx = gsap.context(() => {
      // Hero emergence from depth (always visible, never stuck at opacity 0)
      gsap.from(stage, {
        scale: 0.78,
        duration: 0.95,
        delay: 0.25,
        ease: "power3.out",
      });

      // Continuous scroll-linked storytelling timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
        },
      });

      // 1. Hero -> Knowledge Cutoff (moves sideways to the right, 180-deg revolution)
      tl.to(stage, {
        xPercent: isMobile ? 0 : 32,
        yPercent: -4,
        scale: isMobile ? 0.72 : 0.82,
        rotation: 180,
        duration: 0.25,
        ease: "none",
      })
        // 2. Knowledge Cutoff -> Forensic Engine (moves sideways to the left, 3D investigation)
        .to(stage, {
          xPercent: isMobile ? 0 : -34,
          yPercent: 2,
          scale: isMobile ? 0.7 : 0.8,
          rotation: 270,
          duration: 0.25,
          ease: "none",
        })
        // 3. Forensic Engine -> Verdict System (moves sideways to the right, verification orbit)
        .to(stage, {
          xPercent: isMobile ? 0 : 34,
          yPercent: -2,
          scale: isMobile ? 0.72 : 0.82,
          rotation: 360,
          duration: 0.25,
          ease: "none",
        })
        // 4. Verdict System -> Final CTA (stays sideways on the right, framing the CTA)
        .to(stage, {
          xPercent: isMobile ? 0 : 34,
          yPercent: -4,
          scale: isMobile ? 0.76 : 0.88,
          rotation: 360,
          duration: 0.25,
          ease: "none",
        });

      // Orbital ring scale breathing across sections
      gsap.to(orbit, {
        scale: 1.18,
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [containerRef]);

  return (
    <div className="cine-persistent-hourglass-layer" aria-hidden="true">
      <div ref={stageRef} className="cine-hourglass-stage">
        <svg
          ref={orbitRef}
          className="cine-orbital-svg"
          viewBox="0 0 520 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="orbitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#16D6A0" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#9CEBD0" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8D62D8" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="orbitGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9CEBD0" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#16D6A0" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <g className="cine-orbit-ring-1">
            <ellipse
              cx="260"
              cy="260"
              rx="236"
              ry="94"
              transform="rotate(-22 260 260)"
              stroke="url(#orbitGrad1)"
              strokeWidth="1.2"
            />
            <circle cx="476" cy="176" r="3" fill="#16D6A0" />
          </g>
          <g className="cine-orbit-ring-2">
            <ellipse
              cx="260"
              cy="260"
              rx="204"
              ry="80"
              transform="rotate(26 260 260)"
              stroke="url(#orbitGrad2)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle cx="78" cy="174" r="2.5" fill="#9CEBD0" />
          </g>
          <circle
            cx="260"
            cy="260"
            r="152"
            stroke="rgba(22, 214, 160, 0.14)"
            strokeWidth="1"
          />
        </svg>

        <div className="cine-hourglass-canvas-wrap">
          <TemporalHourglass3D />
        </div>
      </div>
    </div>
  );
}
