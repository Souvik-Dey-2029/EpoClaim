import { useState, useEffect } from "react";
import { EpoClaimLogo } from "./EpoClaimLogo";
import { ChromeIcon } from "./ChromeExtensionModal";
import type { TavilyStatus } from "../types";
import type { AppRoute } from "../App";
import "./LandingHeader.css";

interface LandingHeaderProps {
  engineOnline?: boolean;
  engineChecking?: boolean;
  tavilyStatus?: TavilyStatus | null;
  onNavigate?: (route: AppRoute) => void;
  onOpenExtensionModal?: () => void;
}

export function LandingHeader({
  engineOnline = true,
  engineChecking = false,
  tavilyStatus = null,
  onNavigate = () => {},
  onOpenExtensionModal = () => {},
}: LandingHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems: Array<{
    id: AppRoute | "extension" | "docs";
    label: string;
    action?: () => void;
    isExternal?: boolean;
    href?: string;
  }> = [
    {
      id: "analyzer",
      label: "Workspace",
      action: () => onNavigate("analyzer"),
    },
    {
      id: "benchmark",
      label: "Benchmark",
      action: () => onNavigate("benchmark"),
    },
    {
      id: "developers",
      label: "Developers",
      action: () => onNavigate("developers"),
    },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    setMobileMenuOpen(false);
    if (item.action) {
      item.action();
    }
  };

  return (
    <header
      className={`landing-cinematic-header ${scrolled ? "scrolled" : ""}`}
      role="banner"
    >
      {/* Left: EpoClaim Hourglass Logo, Wordmark & Subtitle */}
      <div
        className="landing-brand-anchor"
        title="EpoClaim — Temporal Fact Verification & Stale-Answer Detection"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          onNavigate("landing");
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            onNavigate("landing");
          }
        }}
      >
        <EpoClaimLogo size={38} showWordmark={true} />
      </div>

      {/* Right: Engine Status, Live Web, Workspace Navigation & Get Started CTA */}
      <div className="landing-status-anchor">
        <div className="landing-desktop-status-group">
          {engineChecking ? (
            <div
              className="landing-status-pill checking"
              title="Querying verification engine health..."
            >
              <span className="status-dot-pulse" />
              <span className="mono-label">ENGINE STATUS</span>
            </div>
          ) : (
            <div
              className={`landing-status-pill ${engineOnline ? "online" : "offline"}`}
              title={
                engineOnline
                  ? "Temporal verification engine active"
                  : "Verification engine offline"
              }
            >
              <span className="status-dot" />
              <span className="mono-label">
                {engineOnline ? "ENGINE ONLINE" : "ENGINE OFFLINE"}
              </span>
            </div>
          )}

          {tavilyStatus?.configured ? (
            <div
              className={`landing-tavily-pill ${tavilyStatus.available ? "live" : "unavailable"}`}
              title={
                tavilyStatus.available
                  ? "Live web retrieval active"
                  : "Live web retrieval unavailable"
              }
            >
              <span className="tavily-dot" />
              <span className="mono-label">
                {tavilyStatus.available ? "LIVE WEB" : "WEB OFFLINE"}
              </span>
            </div>
          ) : (
            <div
              className="landing-tavily-pill fallback"
              title="Live web retrieval status"
            >
              <span className="tavily-dot" />
              <span className="mono-label">LIVE WEB</span>
            </div>
          )}
        </div>

        <nav className="landing-desktop-nav" aria-label="Workspace navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="landing-nav-link"
              onClick={() => handleNavClick(item)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="landing-header-cta"
          onClick={() => onNavigate("analyzer")}
        >
          <span>Get Started</span>
          <span aria-hidden="true">→</span>
        </button>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="landing-mobile-menu-btn"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span className={`hamburger-line ${mobileMenuOpen ? "open" : ""}`} />
          <span className={`hamburger-line ${mobileMenuOpen ? "open" : ""}`} />
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="landing-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer-status">
            <span className={`mono-label ${engineOnline ? "text-emerald" : "text-muted"}`}>
              {engineChecking ? "CHECKING ENGINE..." : engineOnline ? "● ENGINE ONLINE" : "○ ENGINE OFFLINE"}
            </span>
            <span className="mono-label">
              {tavilyStatus?.available ? "● LIVE WEB" : "○ LIVE WEB"}
            </span>
          </div>
          <div className="mobile-drawer-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-drawer-link"
                onClick={() => handleNavClick(item)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="mobile-drawer-link"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenExtensionModal();
              }}
            >
              <ChromeIcon size={16} />
              <span>Chrome Extension</span>
            </button>
            <button
              type="button"
              className="mobile-drawer-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate("analyzer");
              }}
            >
              Get Started →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
