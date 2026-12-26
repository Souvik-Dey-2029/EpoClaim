export const MOTION_EASE = {
  enter: "expo.out",
  exit: "power2.in",
  move: "power3.inOut",
} as const;

export const MOTION_DURATION = {
  micro: 0.15,
  element: 0.45,
  page: 0.6,
  pageExit: 0.18,
  circleReveal: 0.65,
  heading: 0.7,
} as const;

export const MOTION_STAGGER = {
  base: 0.07,
  max: 0.42,
  heading: 0.06,
} as const;

export function getCappedStagger(count: number, step = MOTION_STAGGER.base): number {
  if (count <= 1) return 0;
  return Math.min(step, MOTION_STAGGER.max / (count - 1));
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
