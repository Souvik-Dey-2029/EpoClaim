import { useRef } from "react";
import { EpoClaimLogo } from "../EpoClaimLogo";
import { usePaperExpansion } from "./usePaperExpansion";
import type { CircleOrigin } from "../../motion/hooks";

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
  const footerRef = useRef<HTMLElement | null>(null);
  usePaperExpansion(footerRef);

  return (
    <footer ref={footerRef} className="cine-footer" role="contentinfo">
      <div className="cine-container cine-footer-grid">
        {/* Brand Column */}
        <div className="cine-footer-brand" data-motion="footer-col">
          <EpoClaimLogo size={36} showWordmark={true} />
          <p className="cine-footer-tagline">
            Temporal fact verification and stale-answer detection for AI-generated
            knowledge.
          </p>
          <p className="cine-footer-copy mono-label">
            © {new Date().getFullYear()} EPOCLAIM. ALL RIGHTS RESERVED.
          </p>
        </div>

        {/* Column 1 — Workspace */}
        <div className="cine-footer-col" data-motion="footer-col">
          <h3 className="cine-footer-heading mono-label">WORKSPACE</h3>
          <ul className="cine-footer-list">
            <li>
              <button
                type="button"
                className="cine-footer-link"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button
                type="button"
                className="cine-footer-link"
                onClick={() => onLaunchAnalyzer()}
              >
                Verification
              </button>
            </li>
            <li>
              <button
                type="button"
                className="cine-footer-link"
                onClick={onNavigateBenchmark}
              >
                Reports
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2 — Engineering */}
        <div className="cine-footer-col" data-motion="footer-col">
          <h3 className="cine-footer-heading mono-label">ENGINEERING</h3>
          <ul className="cine-footer-list">
            <li>
              <button
                type="button"
                className="cine-footer-link"
                onClick={() => onScrollToSection("forensic-engine")}
              >
                How it works
              </button>
            </li>
            <li>
              <button
                type="button"
                className="cine-footer-link"
                onClick={() => onNavigateDevelopers?.()}
              >
                Technology
              </button>
            </li>
            <li>
              <a
                className="cine-footer-link"
                href="https://github.com/Souvik-Dey-2029/EpoClaim"
                target="_blank"
                rel="noopener noreferrer"
              >
                Documentation ↗
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 — System Telemetry */}
        <div className="cine-footer-col" data-motion="footer-col">
          <h3 className="cine-footer-heading mono-label">SYSTEM TELEMETRY</h3>
          <ul className="cine-footer-list">
            <li className="cine-telemetry-item mono-label">
              <span className="status-dot" />
              <span>Engine status: Operational</span>
            </li>
            <li className="cine-telemetry-item mono-label">
              <span className="tavily-dot" />
              <span>Live web status: Ready</span>
            </li>
            <li>
              <button
                type="button"
                className="cine-footer-link mono-label"
                onClick={() => onNavigateDevelopers?.()}
              >
                API status: /api/v1/analyze
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
