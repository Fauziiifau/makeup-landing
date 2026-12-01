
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

    const order = Number(
        element.dataset.motionOrder || 0
    );

    const safeOrder = Number.isFinite(order)
        ? Math.min(Math.max(order, 0), 4)
        : 0;

    // Stagger hanya pada layar desktop.
    const isDesktop = window.matchMedia(
        "(min-width: 768px)"
    ).matches;

    const delay = isDesktop
        ? safeOrder * MOTION.stagger
        : 0;

    return animate(
        element,
        {
            opacity: [0.75, 1],
            y: [MOTION.distance.medium, 0],
        },
        {
            duration: MOTION.duration.medium,
            delay,
            ease: MOTION.ease,
        }
    );
}

export function revealGallery(element: HTMLElement) {
    if (shouldReduceMotion()) return;

    return animate(
        element,
        {
            opacity: [0.8, 1],

            clipPath: [
                "inset(0 0 12% 0)",
                "inset(0 0 0% 0)",
            ],
        },
        {
            duration: MOTION.duration.slow,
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

    const elements = root.querySelectorAll<HTMLElement>(
        '[data-motion="reveal"], [data-motion="gallery"]'
    );

    elements.forEach((element) => {
        if (registered.has(element)) return;

        // Abaikan elemen yang tidak memiliki layout.
        if (!element.getClientRects().length) return;

        registered.add(element);

        // Hindari animasi ulang pada konten yang sudah terlihat.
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

                const preset = element.dataset.motion;

                if (preset === "gallery") {
                    revealGallery(element);
                } else {
                    reveal(element);
                }
            },
            {
                margin: "0px 0px 160px 0px",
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