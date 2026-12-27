import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PaperExpansionOptions {
  /** If true, plays immediately on mount (used for Hero) instead of waiting for ScrollTrigger */
  immediate?: boolean;
  /** Optional delay in seconds before starting */
  delay?: number;
}

/**
 * Reusable GSAP + ScrollTrigger hook implementing EpoClaim's
 * Paper Expansion & Directional Content Emergence motion language.
 */
export function usePaperExpansion(
  sectionRef: RefObject<HTMLElement | null>,
  options: PaperExpansionOptions = {}
) {
  const { immediate = false, delay = 0 } = options;

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth <= 768;
    const initialScale = isMobile ? 0.65 : 0.08;

    const ctx = gsap.context(() => {
      const paperFrame = root.querySelector<HTMLElement>(".cine-paper-frame");
      const tl = gsap.timeline({
        delay,
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: root,
                start: "top 82%",
                once: true,
              },
            }),
      });

      // Phase 1 & 2: Miniature note -> Full section expansion
      if (paperFrame) {
        tl.fromTo(
          paperFrame,
          {
            scale: initialScale,
            opacity: 0,
            borderRadius: "24px",
            transformPerspective: 1200,
            rotationX: isMobile ? 0 : 8,
            boxShadow: "0 24px 80px rgba(22, 214, 160, 0.14)",
          },
          {
            scale: 1,
            opacity: 1,
            borderRadius: "0px",
            rotationX: 0,
            boxShadow: "0 0 0 rgba(22, 214, 160, 0)",
            duration: isMobile ? 0.55 : 0.95,
            ease: "expo.out",
            clearProps: "transform,borderRadius,boxShadow",
          }
        );
      }

      // Phase 3 & 4: Directional content emergence & settling
      const eyebrows = root.querySelectorAll("[data-motion='eyebrow']");
      if (eyebrows.length) {
        tl.from(
          eyebrows,
          {
            y: -18,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.45"
        );
      }

      const headlinesLeft = root.querySelectorAll("[data-motion='headline-left']");
      if (headlinesLeft.length) {
        tl.fromTo(
          headlinesLeft,
          { clipPath: "inset(0 100% 0 0)", x: -28, opacity: 0 },
          {
            clipPath: "inset(0 0% 0 0)",
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,clipPath",
          },
          "-=0.4"
        );
      }

      const headlinesRight = root.querySelectorAll("[data-motion='headline-right']");
      if (headlinesRight.length) {
        tl.fromTo(
          headlinesRight,
          { clipPath: "inset(0 0 0 100%)", x: 28, opacity: 0 },
          {
            clipPath: "inset(0 0 0 0%)",
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,clipPath",
          },
          "-=0.55"
        );
      }

      const descriptions = root.querySelectorAll("[data-motion='description']");
      if (descriptions.length) {
        tl.from(
          descriptions,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.45"
        );
      }

      const depthItems = root.querySelectorAll("[data-motion='depth']");
      if (depthItems.length) {
        tl.from(
          depthItems,
          {
            scale: 0.84,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.65"
        );
      }

      const expandingCards = root.querySelectorAll("[data-motion='card-expand']");
      if (expandingCards.length) {
        tl.from(
          expandingCards,
          {
            scale: 0.74,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "back.out(1.2)",
            clearProps: "transform",
          },
          "-=0.4"
        );
      }

      const altLeft = root.querySelectorAll("[data-motion='alternate-left']");
      if (altLeft.length) {
        tl.from(
          altLeft,
          {
            x: -36,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.45"
        );
      }

      const altRight = root.querySelectorAll("[data-motion='alternate-right']");
      if (altRight.length) {
        tl.from(
          altRight,
          {
            x: 36,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.55"
        );
      }

      const ctas = root.querySelectorAll("[data-motion='cta']");
      if (ctas.length) {
        tl.from(
          ctas,
          {
            y: 26,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.35"
        );
      }

      const footerCols = root.querySelectorAll("[data-motion='footer-col']");
      if (footerCols.length) {
        tl.from(
          footerCols,
          {
            x: -24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.4"
        );
      }
    }, root);

    return () => ctx.revert();
  }, [sectionRef, immediate, delay]);
}
