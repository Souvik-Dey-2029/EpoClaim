import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MOTION_EASE = { enter: "expo.out", move: "power3.inOut" } as const;
const MOTION_DURATION = { element: 0.45 } as const;

interface CircleOrigin {
  x: number;
  y: number;
}

interface ScrollStorySectionProps {
  onLaunchAnalyzer: (origin?: CircleOrigin) => void;
}

export function ScrollStorySection({ onLaunchAnalyzer }: ScrollStorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const answerRef = useRef<HTMLDivElement | null>(null);
  const claimsRef = useRef<HTMLDivElement | null>(null);
  const timelineLineRef = useRef<HTMLDivElement | null>(null);
  const stampRef = useRef<HTMLSpanElement | null>(null);
  const correctionRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const canPin =
      !reduced &&
      typeof window !== "undefined" &&
      window.innerWidth >= 900 &&
      window.innerHeight >= 700;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(
          [
            answerRef.current,
            claimsRef.current,
            timelineLineRef.current,
            stampRef.current,
            correctionRef.current,
            ctaRef.current,
          ],
          { opacity: 1, clearProps: "transform" }
        );
        return;
      }

      if (canPin) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=1400",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          answerRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.4, ease: MOTION_EASE.enter }
        )
          .fromTo(
            claimsRef.current?.children ?? [],
            { opacity: 0, y: 20, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              stagger: 0.12,
              duration: 0.45,
              ease: MOTION_EASE.enter,
            }
          )
          .fromTo(
            timelineLineRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.5, ease: MOTION_EASE.move }
          )
          .fromTo(
            stampRef.current,
            { opacity: 0, scale: 1.6, rotation: -12 },
            {
              opacity: 1,
              scale: 1,
              rotation: -4,
              duration: 0.35,
              ease: MOTION_EASE.enter,
            }
          )
          .fromTo(
            correctionRef.current,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.45, ease: MOTION_EASE.enter }
          )
          .fromTo(
            ctaRef.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.35, ease: MOTION_EASE.enter }
          );
      } else {
        const blocks = [
          answerRef.current,
          claimsRef.current,
          timelineLineRef.current,
          stampRef.current,
          correctionRef.current,
          ctaRef.current,
        ].filter(Boolean);

        blocks.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: MOTION_DURATION.element,
              ease: MOTION_EASE.enter,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="scroll-story-section"
      aria-label="Example temporal verification walkthrough"
      style={{
        padding: "5.5rem 2rem 3rem",
        maxWidth: "1080px",
        margin: "0 auto",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
        <span
          className="mono-label"
          style={{
            padding: "0.25rem 0.65rem",
            borderRadius: "999px",
            border: "1px solid rgba(18, 185, 129, 0.4)",
            background: "rgba(18, 185, 129, 0.12)",
            color: "#34D399",
            fontSize: "0.72rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Example
        </span>
        <span className="mono-label" style={{ color: "#D6C7A9", fontSize: "0.78rem" }}>
          OpenAI Leadership — 17 Nov 2023 vs. 29 Nov 2023
        </span>
      </div>

      {/* 1. Confident Answer */}
      <div
        ref={answerRef}
        style={{
          padding: "1.25rem 1.5rem",
          borderRadius: "14px",
          background: "rgba(10, 32, 22, 0.78)",
          border: "1px solid rgba(240, 229, 206, 0.16)",
          marginBottom: "1.25rem",
        }}
      >
        <div className="mono-label" style={{ fontSize: "0.7rem", color: "#9CA3AF", marginBottom: "0.4rem" }}>
          AI ANSWER
        </div>
        <p style={{ margin: 0, fontSize: "1.15rem", color: "#F5EFE0", lineHeight: 1.5 }}>
          “OpenAI is based in San Francisco, and its interim CEO is Mira Murati.”
        </p>
      </div>

      {/* 2. Two Claim Cards */}
      <div
        ref={claimsRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1rem",
          marginBottom: "1.25rem",
        }}
      >
        <div
          style={{
            padding: "1rem 1.25rem",
            borderRadius: "12px",
            background: "rgba(16, 185, 129, 0.08)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
          }}
        >
          <div className="mono-label" style={{ fontSize: "0.68rem", color: "#34D399", marginBottom: "0.35rem" }}>
            CLAIM 01 • SUPPORTED
          </div>
          <p style={{ margin: 0, color: "#E5DEC9", fontSize: "0.95rem" }}>
            OpenAI is based in San Francisco.
          </p>
        </div>

        <div
          style={{
            padding: "1rem 1.25rem",
            borderRadius: "12px",
            background: "rgba(245, 158, 11, 0.08)",
            border: "1px solid rgba(245, 158, 11, 0.4)",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.35rem" }}>
            <span className="mono-label" style={{ fontSize: "0.68rem", color: "#FBBF24" }}>
              CLAIM 02 • LEADERSHIP
            </span>
            {/* 4. Outdated Stamp */}
            <span
              ref={stampRef}
              className="mono-label"
              style={{
                padding: "0.18rem 0.55rem",
                borderRadius: "6px",
                background: "rgba(239, 68, 68, 0.18)",
                border: "1px solid rgba(239, 68, 68, 0.65)",
                color: "#FCA5A5",
                fontSize: "0.68rem",
                fontWeight: 700,
              }}
            >
              OUTDATED
            </span>
          </div>
          <p style={{ margin: 0, color: "#E5DEC9", fontSize: "0.95rem" }}>
            Its interim CEO is <span style={{ textDecoration: "line-through", color: "#FCA5A5" }}>Mira Murati</span>.
          </p>
        </div>
      </div>

      {/* 3. Timeline 17 Nov 2023 -> 29 Nov 2023 */}
      <div style={{ marginBottom: "1.25rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.75rem",
            color: "#D6C7A9",
            marginBottom: "0.4rem",
          }}
          className="mono-label"
        >
          <span>17 Nov 2023 — Interim appointment</span>
          <span>29 Nov 2023 — Sam Altman returns</span>
        </div>
        <div
          style={{
            height: "4px",
            borderRadius: "999px",
            background: "rgba(240, 229, 206, 0.14)",
            overflow: "hidden",
          }}
        >
          <div
            ref={timelineLineRef}
            style={{
              height: "100%",
              width: "100%",
              transformOrigin: "left center",
              background: "linear-gradient(90deg, #F59E0B 0%, #10B981 100%)",
            }}
          />
        </div>
      </div>

      {/* 5. Corrected Sentence with Source */}
      <div
        ref={correctionRef}
        style={{
          padding: "1.15rem 1.4rem",
          borderRadius: "12px",
          background: "rgba(16, 185, 129, 0.1)",
          border: "1px solid rgba(16, 185, 129, 0.35)",
          marginBottom: "1.5rem",
        }}
      >
        <div className="mono-label" style={{ fontSize: "0.7rem", color: "#34D399", marginBottom: "0.35rem" }}>
          GROUNDED CORRECTION
        </div>
        <p style={{ margin: 0, color: "#F5EFE0", fontSize: "1rem", lineHeight: 1.5 }}>
          OpenAI is based in San Francisco, and Sam Altman officially returned as CEO on November 29, 2023.
        </p>
      </div>

      {/* 6. Try your own answer */}
      <div ref={ctaRef} style={{ display: "flex", justifyContent: "flex-start" }}>
        <button
          type="button"
          className="btn-primary"
          onClick={(e) => onLaunchAnalyzer({ x: e.clientX, y: e.clientY })}
          style={{ minHeight: "44px", padding: "0.75rem 1.5rem" }}
        >
          Try your own answer →
        </button>
      </div>
    </section>
  );
}
