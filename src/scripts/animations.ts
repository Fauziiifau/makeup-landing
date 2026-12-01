/**
 * AULIAAS_MAKEUP — Motion.dev, Phase 1
 * Scope: navbar + hero entrance only.
 *
 * This file intentionally does not modify the existing Hero flip-card logic,
 * Firebase, booking form, calculator, modals, or testimonial handlers.
 */
import { animate } from "motion";

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const easeOut = [0.22, 1, 0.36, 1] as const;

function reveal(
  element: HTMLElement | null,
  options: { delay?: number; y?: number; duration?: number } = {}
) {
  if (!element) return;

  if (reduceMotion) {
    element.style.opacity = "1";
    return;
  }

  const { delay = 0, y = 22, duration = 0.75 } = options;

  // Avoid a hidden state if the browser doesn't support IntersectionObserver.
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;

      animate(
        element,
        { opacity: [0, 1], y: [y, 0] },
        { duration, delay, ease: easeOut }
      );
      observer.disconnect();
    },
    { threshold: 0.12 }
  );

  observer.observe(element);
}
function initNavbar() {
  const navbar = document.querySelector<HTMLElement>("#main-navbar");
  if (!navbar) return;

  if (reduceMotion) return;

  // The navbar is fixed, so use a short downward-to-rest entrance.
  animate(
    navbar,
    { opacity: [0, 1], y: [-12, 0] },
    { duration: 0.65, ease: easeOut }
  );
}

function initHero() {
  const hero = document.querySelector<HTMLElement>("#about");
  if (!hero) return;

  const heroGrid = hero.querySelector<HTMLElement>(
    ":scope > div > div.grid"
  );
  const textColumn = heroGrid?.querySelector<HTMLElement>(
    ":scope > div:first-child"
  );
  const imageColumn = heroGrid?.querySelector<HTMLElement>(
    ":scope > div:last-child"
  );

  if (!textColumn || !imageColumn) return;

  const heading = textColumn.querySelector<HTMLElement>("h1");
  const description = textColumn.querySelector<HTMLElement>("p");
  const actions = textColumn.querySelector<HTMLElement>(
    ".flex.flex-col"
  );
  const stats = textColumn.querySelector<HTMLElement>(
    ".grid.grid-cols-3"
  );

  // Animate the text in a deliberate sequence.
  reveal(heading, { delay: 0.08, y: 26 });
  reveal(description, { delay: 0.2, y: 20 });
  reveal(actions, { delay: 0.3, y: 18 });
  reveal(stats, { delay: 0.4, y: 14 });

  // Animate the outer image column only. The inner flip-card keeps its
  // existing CSS 3D transform and click/tap behavior.
  reveal(imageColumn, { delay: 0.22, y: 28, duration: 0.9 });
}

function init() {
  initNavbar();
  initHero();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}