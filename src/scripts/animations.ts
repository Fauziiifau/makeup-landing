
/**
 * AULIAAS_MAKEUP
 * Motion Foundation — Phase 1
 *
 * Luxury Editorial Motion System
 */

import { animate, inView } from "motion";

const motionPreference = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

export const MOTION = {
  ease: [0.22, 1, 0.36, 1] as const,

  duration: {
    fast: 0.18,
    normal: 0.28,
    medium: 0.55,
    slow: 0.85,
    cinematic: 1.05,
  },

  distance: {
    small: 8,
    medium: 16,
    large: 24,
  },

  stagger: 0.08,
};
export function shouldReduceMotion() {
  return motionPreference.matches;
}

export function reveal(element: HTMLElement) {
  if (shouldReduceMotion()) return;

  return animate(
    element,
    {
      opacity: [0, 1],
      y: [MOTION.distance.medium, 0],
    },
    {
      duration: MOTION.duration.medium,
      ease: MOTION.ease,
    }
  );
}

const registered = new WeakSet<HTMLElement>();

export function initScrollReveal(
  root: ParentNode = document
) {
  if (shouldReduceMotion()) return;

  if (!("IntersectionObserver" in window)) return;

  const elements =
    root.querySelectorAll<HTMLElement>(
      '[data-motion="reveal"]'
    );

  elements.forEach((element) => {
    if (registered.has(element)) return;

    registered.add(element);

    if (
      element.getBoundingClientRect().top <
      window.innerHeight
    ) {
      return;
    }

    inView(
      element,
      () => {
        if (shouldReduceMotion()) return;

        if (
          element.getBoundingClientRect().top <
          window.innerHeight
        ) {
          return;
        }

        reveal(element);
      },
      {
        margin: "0px 0px 64px 0px",
      }
    );
  });
}

function initMotion() {
  initScrollReveal();
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initMotion,
    { once: true }
  );
} else {
  initMotion();
}