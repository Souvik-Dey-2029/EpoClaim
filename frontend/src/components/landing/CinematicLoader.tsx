import { useEffect, useState } from "react";
import { EpoClaimLogo } from "../EpoClaimLogo";

interface CinematicLoaderProps {
  onComplete: () => void;
}

/**
 * Cinematic initial loading sequence:
 * 1. Transparent dark emerald backdrop preserving the original Aurora
 * 2. EpoClaim hourglass & wordmark reveal
 * 3. Thin honest indeterminate progress bar
 * 4. Fades out as the Hero expands into view
 */
export function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 680);
    const doneTimer = window.setTimeout(() => onComplete(), 1050);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`cine-loader-overlay ${fading ? "is-fading" : ""}`}
      aria-hidden="true"
    >
      <div className="cine-loader-content">
        <EpoClaimLogo size={48} showWordmark={true} />
        <div className="cine-loader-bar-track">
          <div className="cine-loader-bar-indeterminate" />
        </div>
      </div>
    </div>
  );
}
