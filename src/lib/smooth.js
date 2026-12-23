import Lenis from "lenis";

/* Inertia scrolling. Skipped entirely when the visitor prefers reduced motion. */
let lenis = null;

export function initSmooth() {
  if (lenis || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
  const raf = (t) => {
    lenis.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

export function scrollTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ behavior: "auto", block: "start" });
}

export function lockScroll(lock) {
  if (!lenis) return;
  if (lock) lenis.stop();
  else lenis.start();
}
