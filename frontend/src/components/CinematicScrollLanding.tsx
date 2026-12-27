import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BenchmarkReport } from "../types";
import type { CircleOrigin } from "../motion/hooks";
import { TemporalHourglass3D } from "./TemporalHourglass3D";
import { CinematicLoader } from "./landing/CinematicLoader";
import { HeroSection } from "./landing/HeroSection";
import { KnowledgeCutoffSection } from "./landing/KnowledgeCutoffSection";
import { ForensicEngineSection } from "./landing/ForensicEngineSection";
import { VerdictSection } from "./landing/VerdictSection";
import { FinalCTASection } from "./landing/FinalCTASection";
import { CinematicFooter } from "./landing/CinematicFooter";
import "./landing/CinematicLanding.css";

gsap.registerPlugin(ScrollTrigger);

interface CinematicScrollLandingProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onNavigateBenchmark: () => void;
  onNavigateDevelopers?: () => void;
  onOpenExtensionInstall: () => void;
  benchmarkResult?: BenchmarkReport | null;
}

export function CinematicScrollLanding({
  onLaunchAnalyzer,
  onNavigateBenchmark,
  onNavigateDevelopers,
  onOpenExtensionInstall,
}: CinematicScrollLandingProps) {
  const [loaderDone, setLoaderDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const hourglassStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !rootRef.current || !hourglassStageRef.current) return;

    const ctx = gsap.context(() => {
      const stage = hourglassStageRef.current;
      if (!stage) return;

      // Scrubbed 3D hourglass revolution & entry across all sections
      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      })
        .to(stage, { xPercent: 22, yPercent: -6, scale: 0.82, rotation: 45, opacity: 0.85, duration: 0.25 })
        .to(stage, { xPercent: -24, yPercent: 4, scale: 0.78, rotation: 110, opacity: 0.75, duration: 0.25 })
        .to(stage, { xPercent: 20, yPercent: 0, scale: 0.85, rotation: 185, opacity: 0.8, duration: 0.25 })
        .to(stage, { xPercent: 0, yPercent: -4, scale: 0.92, rotation: 270, opacity: 0.9, duration: 0.25 });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div ref={rootRef} className="cine-landing-root">
      {!loaderDone && <CinematicLoader onComplete={() => setLoaderDone(true)} />}

      {/* Persistent 3D Hourglass & Orbital Stage that revolves and enters every section */}
      <div className="cine-persistent-hourglass-layer" aria-hidden="true">
        <div ref={hourglassStageRef} className="cine-hourglass-stage">
          <svg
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
          </svg>
          <div className="cine-hourglass-canvas-wrap">
            <TemporalHourglass3D />
          </div>
        </div>
      </div>

      <HeroSection
        onLaunchAnalyzer={onLaunchAnalyzer}
        onOpenExtensionInstall={onOpenExtensionInstall}
        onExploreEngine={() => scrollToSection("knowledge-cutoff")}
      />

      <KnowledgeCutoffSection />

      <ForensicEngineSection />

      <VerdictSection />

      <FinalCTASection
        onLaunchAnalyzer={onLaunchAnalyzer}
        onOpenExtensionInstall={onOpenExtensionInstall}
      />

      <CinematicFooter
        onLaunchAnalyzer={onLaunchAnalyzer}
        onNavigateBenchmark={onNavigateBenchmark}
        onNavigateDevelopers={onNavigateDevelopers}
        onScrollToSection={scrollToSection}
      />
    </div>
  );
}
