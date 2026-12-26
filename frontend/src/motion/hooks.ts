import { useEffect, useState, useRef, type RefObject } from "react";
import gsap from "gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER, prefersReducedMotion } from "./tokens";

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export interface CircleOrigin {
  x: number;
  y: number;
}

export function usePageTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const lockRef = useRef(false);

  const runOutgoing = (el: HTMLElement | null): Promise<void> => {
    if (!el) return Promise.resolve();
    if (prefersReducedMotion()) {
      return new Promise((resolve) => {
        gsap.to(el, {
          opacity: 0,
          duration: 0.12,
          ease: MOTION_EASE.exit,
          onComplete: () => {
            gsap.set(el, { clearProps: "transform" });
            resolve();
          },
        });
      });
    }
    return new Promise((resolve) => {
      gsap.to(el, {
        opacity: 0,
        scale: 0.98,
        duration: MOTION_DURATION.pageExit,
        ease: MOTION_EASE.exit,
        onComplete: () => {
          gsap.set(el, { clearProps: "transform" });
          resolve();
        },
      });
    });
  };

  const runIncoming = (el: HTMLElement | null, circleOrigin?: CircleOrigin | null): void => {
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.18,
          ease: MOTION_EASE.enter,
          clearProps: "transform,opacity",
        }
      );
      return;
    }

    if (circleOrigin) {
      const maxRadius = Math.hypot(
        Math.max(circleOrigin.x, window.innerWidth - circleOrigin.x),
        Math.max(circleOrigin.y, window.innerHeight - circleOrigin.y)
      );
      gsap.fromTo(
        el,
        {
          clipPath: `circle(0px at ${circleOrigin.x}px ${circleOrigin.y}px)`,
          opacity: 1,
        },
        {
          clipPath: `circle(${Math.ceil(maxRadius)}px at ${circleOrigin.x}px ${circleOrigin.y}px)`,
          duration: MOTION_DURATION.circleReveal,
          ease: MOTION_EASE.move,
          clearProps: "clipPath,transform",
        }
      );
      return;
    }

    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.94, y: 24 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: MOTION_DURATION.page,
        ease: MOTION_EASE.enter,
        clearProps: "transform",
      }
    );
  };

  const acquireLock = () => {
    if (lockRef.current) return false;
    lockRef.current = true;
    setIsTransitioning(true);
    return true;
  };

  const releaseLock = () => {
    lockRef.current = false;
    setIsTransitioning(false);
  };

  return {
    isTransitioning,
    acquireLock,
    releaseLock,
    runOutgoing,
    runIncoming,
  };
}

export function useSplitHeadingMotion(
  ref: RefObject<HTMLElement | null>,
  enabled = true
): void {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    if (reduced) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { opacity: 0 },
          { opacity: 1, duration: 0.2, ease: MOTION_EASE.enter, clearProps: "opacity" }
        );
      }, el);
      return () => ctx.revert();
    }

    const originalText = el.textContent?.trim() ?? "";
    if (!originalText) return;
    el.setAttribute("aria-label", originalText);

    const words = originalText.split(/\s+/);
    el.innerHTML = words
      .map(
        (word) =>
          `<span class="motion-word-mask" aria-hidden="true" style="display:inline-block;overflow:hidden;vertical-align:bottom;"><span class="motion-word-inner" style="display:inline-block;">${word}</span></span>`
      )
      .join(" ");

    const inners = el.querySelectorAll<HTMLElement>(".motion-word-inner");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inners,
        { y: "100%" },
        {
          y: "0%",
          duration: MOTION_DURATION.heading,
          stagger: MOTION_STAGGER.heading,
          ease: MOTION_EASE.enter,
          clearProps: "transform",
        }
      );
    }, el);

    return () => {
      ctx.revert();
      el.textContent = originalText;
    };
  }, [ref, enabled, reduced]);
}
