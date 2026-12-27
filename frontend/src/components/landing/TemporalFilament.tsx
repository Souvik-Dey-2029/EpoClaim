import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TemporalFilamentProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * TemporalFilament
 *
 * One continuous, fine, glowing emerald/mint SVG filament that travels
 * throughout the entire homepage from Hero -> Timeline -> Evidence Network ->
 * Verdict Orbit -> Final CTA -> Footer.
 *
 * - Positioned behind content (z-index: 1) and in front of Aurora (z-index: 0).
 * - Driven by GSAP ScrollTrigger scrub for smooth, deterministic drawing.
 * - Respects prefers-reduced-motion.
 */
export function TemporalFilament({ containerRef }: TemporalFilamentProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const mainPathRef = useRef<SVGPathElement | null>(null);
  const glowPathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const mainPath = mainPathRef.current;
    const glowPath = glowPathRef.current;

    if (!container || !mainPath || !glowPath) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const length = mainPath.getTotalLength();

    if (prefersReducedMotion) {
      mainPath.style.strokeDasharray = "none";
      mainPath.style.strokeDashoffset = "0";
      glowPath.style.strokeDasharray = "none";
      glowPath.style.strokeDashoffset = "0";
      return;
    }

    const ctx = gsap.context(() => {
      // Initialize main filament & glow filament
      gsap.set([mainPath, glowPath], {
        strokeDasharray: length,
        strokeDashoffset: length * 0.88,
      });

      // Quick hero entrance draw
      gsap.to([mainPath, glowPath], {
        strokeDashoffset: length * 0.82,
        duration: 1.4,
        ease: "power3.out",
        delay: 0.25,
      });

      // Continuous scroll-driven drawing from Hero to Footer
      gsap.to([mainPath, glowPath], {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
    }, container);

    return () => ctx.revert();
  }, [containerRef]);

  // ViewBox 0 0 1440 5400: Right (Hero) -> Center-Left (S1, S2, S3) -> Right (Final CTA) -> Footer
  const mainFilamentD = [
    "M 1140 240",
    "C 1220 460, 820 680, 560 920",
    "C 420 1050, 520 1320, 560 1580",
    "C 600 1840, 480 2120, 560 2420",
    "C 620 2640, 500 2940, 560 3260",
    "C 620 3580, 520 3840, 620 4100",
    "C 760 4380, 1080 4480, 1140 4720",
    "C 1180 4920, 860 5160, 720 5360",
  ].join(" ");

  return (
    <div className="cine-filament-layer" aria-hidden="true">
      <svg
        ref={svgRef}
        className="cine-filament-svg"
        viewBox="0 0 1440 5400"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="filamentGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="25%" stopColor="#FB923C" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#F97316" stopOpacity="0.85" />
            <stop offset="80%" stopColor="#FDBA74" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
          </linearGradient>
          <filter id="filamentGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft restrained outer glow */}
        <path
          ref={glowPathRef}
          d={mainFilamentD}
          stroke="url(#filamentGrad)"
          strokeWidth="4"
          strokeOpacity="0.22"
          strokeLinecap="round"
          filter="url(#filamentGlow)"
        />

        {/* Primary ultra-fine emerald filament */}
        <path
          ref={mainPathRef}
          d={mainFilamentD}
          stroke="url(#filamentGrad)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Tiny travelling light particle along the main filament */}
        <circle r="3" fill="#FFFFFF" filter="url(#filamentGlow)">
          <animateMotion
            dur="18s"
            repeatCount="indefinite"
            path={mainFilamentD}
          />
        </circle>
      </svg>
    </div>
  );
}
