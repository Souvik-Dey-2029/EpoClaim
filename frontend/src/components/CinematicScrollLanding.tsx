import { useCallback } from "react";
import type { BenchmarkReport } from "../types";
import type { CircleOrigin } from "../motion/hooks";
import { HeroSection } from "./landing/HeroSection";
import { KnowledgeCutoffSection } from "./landing/KnowledgeCutoffSection";
import { ForensicEngineSection } from "./landing/ForensicEngineSection";
import { VerdictSection } from "./landing/VerdictSection";
import { FinalCTASection } from "./landing/FinalCTASection";
import { CinematicFooter } from "./landing/CinematicFooter";
import "./landing/CinematicLanding.css";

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
  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="cine-landing-root">
      <HeroSection
        onLaunchAnalyzer={onLaunchAnalyzer}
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
