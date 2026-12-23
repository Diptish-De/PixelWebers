/** Pause or resume page scrolling (used by the mobile menu). */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Scroll to an element by id. The root's `scroll-padding-top` clears the fixed header and
 * `scroll-behavior` (smooth, or instant with reduced motion) comes from CSS.
 */
export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ block: "start" });
  return true;
}
