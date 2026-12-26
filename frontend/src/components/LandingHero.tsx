import { useState, useEffect } from "react";
import { CinematicScrollLanding } from "./CinematicScrollLanding";
import { MobileLandingPage } from "./MobileLandingPage";
import type { BenchmarkReport } from "../types";
import type { CircleOrigin } from "../motion/hooks";

export interface LandingHeroProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onNavigateBenchmark: () => void;
  onNavigateDevelopers?: () => void;
  onOpenExtensionInstall: () => void;
  benchmarkResult?: BenchmarkReport | null;
}

/**
 * LandingHero
 *
 * - Desktop (> 768px): Continuous scroll-driven 3D cinematic film experience.
 * - Mobile (<= 768px): Dedicated static, vertical-flow mobile landing page (no scroll-jacking).
 */
export function LandingHero(props: LandingHeroProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (isMobile) {
    return <MobileLandingPage {...props} />;
  }

  return <CinematicScrollLanding {...props} />;
}
