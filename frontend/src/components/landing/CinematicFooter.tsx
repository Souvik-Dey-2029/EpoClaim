import type { CircleOrigin } from "../../motion/hooks";
import { EpoClaimLogo } from "../EpoClaimLogo";

interface CinematicFooterProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
  onNavigateBenchmark: () => void;
  onNavigateDevelopers?: () => void;
  onScrollToSection: (id: string) => void;
}

export function CinematicFooter({
  onLaunchAnalyzer,
  onNavigateBenchmark,
  onNavigateDevelopers,
  onScrollToSection,
}: CinematicFooterProps) {
  return (
    <footer className="cine-footer" role="contentinfo">
      <div className="cine-footer-inner">
        <div className="cine-footer-brand">
          <EpoClaimLogo size={32} showWordmark={true} />
          <p className="cine-footer-tagline">
            Temporal fact verification and evidence-backed claim auditing for AI
            answers.
          </p>
        </div>

        <div className="cine-footer-groups">
          <div className="cine-footer-group">
            <h3 className="cine-footer-heading mono-label">WORKSPACE</h3>
            <ul className="cine-footer-links">
              <li>
                <button type="button" onClick={() => onLaunchAnalyzer()}>
                  Dashboard
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onLaunchAnalyzer()}>
                  Verification
                </button>
              </li>
              <li>
                <button type="button" onClick={onNavigateBenchmark}>
                  Reports
                </button>
              </li>
            </ul>
          </div>

          <div className="cine-footer-group">
            <h3 className="cine-footer-heading mono-label">ENGINEERING</h3>
            <ul className="cine-footer-links">
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection("knowledge-cutoff")}
                >
                  How it works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection("forensic-engine")}
                >
                  Technology
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigateDevelopers
                      ? onNavigateDevelopers()
                      : onNavigateBenchmark()
                  }
                >
                  Documentation
                </button>
              </li>
            </ul>
          </div>

          <div className="cine-footer-group">
            <h3 className="cine-footer-heading mono-label">SYSTEM</h3>
            <ul className="cine-footer-links">
              <li>
                <button type="button" onClick={() => onLaunchAnalyzer()}>
                  Engine status
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onLaunchAnalyzer()}>
                  Live web status
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigateDevelopers
                      ? onNavigateDevelopers()
                      : onNavigateBenchmark()
                  }
                >
                  API status
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cine-footer-bottom">
        <span className="mono-label">
          EPOCLAIM · TEMPORAL VERIFICATION ENGINE
        </span>
        <span className="mono-label">PRECISION EVIDENCE ARCHITECTURE</span>
      </div>
    </footer>
  );
}
