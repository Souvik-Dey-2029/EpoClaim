import { useCallback, useRef, useState } from "react";
import type { BenchmarkReport } from "../types";
import type { CircleOrigin } from "../motion/hooks";
import { CinematicLoader } from "./landing/CinematicLoader";
import { CinematicHourglassController } from "./landing/CinematicHourglassController";
import { TemporalFilament } from "./landing/TemporalFilament";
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
  const [loaderDone, setLoaderDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div ref={rootRef} className="cine-landing-root">
      {!loaderDone && <CinematicLoader onComplete={() => setLoaderDone(true)} />}

      {/* Continuous emerald filament travelling from Hero to Footer */}
      <TemporalFilament containerRef={rootRef} />

      {/* Persistent 3D hourglass travelling across sections */}
      <CinematicHourglassController containerRef={rootRef} />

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
