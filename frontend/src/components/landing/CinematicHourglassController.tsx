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

  useEffect(() => {
    const root = containerRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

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

      // Continuous scroll-linked storytelling timeline that settles and stops at Final CTA
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          endTrigger: "#final-cta",
          end: "center center",
          scrub: 0.85,
        },
      });

      // 1. Hero (right) -> Section 01 (open center-left gap between copy & cards)
      tl.to(stage, {
        xPercent: isMobile ? 0 : -185,
        yPercent: 0,
        scale: isMobile ? 0.72 : 0.78,
        rotation: 4,
        duration: 0.22,
        ease: "none",
      })
        // 2. Section 01 -> Section 02 (open center-left gap)
        .to(stage, {
          xPercent: isMobile ? 0 : -185,
          yPercent: 0,
          scale: isMobile ? 0.7 : 0.78,
          rotation: -3,
          duration: 0.26,
          ease: "none",
        })
        // 3. Section 02 -> Section 03 (open center-left gap)
        .to(stage, {
          xPercent: isMobile ? 0 : -185,
          yPercent: 0,
          scale: isMobile ? 0.72 : 0.78,
          rotation: 3,
          duration: 0.26,
          ease: "none",
        })
        // 4. Section 03 -> Final CTA (sweeps back to the right)
        .to(stage, {
          xPercent: isMobile ? 0 : 0,
          yPercent: 0,
          scale: isMobile ? 0.76 : 0.9,
          rotation: 0,
          duration: 0.26,
          ease: "none",
        });

    }, root);

    return () => ctx.revert();
  }, [containerRef]);

  return (
    <div className="cine-persistent-hourglass-layer" aria-hidden="true">
      <div ref={stageRef} className="cine-hourglass-stage">
        <div className="cine-hourglass-canvas-wrap">
          <TemporalHourglass3D />
        </div>
      </div>
    </div>
  );
}
