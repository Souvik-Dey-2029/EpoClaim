import { CinematicScrollLanding } from "./CinematicScrollLanding";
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
 * Renders the continuous scroll-driven 3D cinematic storytelling experience
 * across desktop, laptop, and mobile viewports.
 */
export function LandingHero(props: LandingHeroProps) {
  return <CinematicScrollLanding {...props} />;
}
