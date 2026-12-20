/**
 * Signals shared by the loader (an inline script, see preloader.tsx) and the page.
 *
 * - `html.intro-pending`: the loader is on screen and hero entrances are paused.
 * - `.preloader[data-phase=exit]`: the loader is leaving (its tiles fall away).
 * - `html.intro-done`: entrances run. INTRO_EVENT fires at the same moment.
 *
 * The loader waits for HERO_READY_EVENT on pages with the 3D hero, so the hero is revealed whole.
 */
export const INTRO_EVENT = "pw:intro-done";
export const HERO_READY_EVENT = "pw:hero-ready";

type PwWindow = Window & { __pwHeroReady?: boolean };

/** True once the intro has finished (or was skipped). Client only. */
export function introIsDone() {
  return !document.documentElement.classList.contains("intro-pending");
}

/** Run `cb` once the intro is over (immediately if it already is). Returns a cleanup. */
export function onIntroDone(cb: () => void): () => void {
  if (introIsDone()) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(INTRO_EVENT, handler, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, handler);
}

/** Tell the loader the hero has drawn its first frame, or never will (no WebGL). Client only. */
export function markHeroReady() {
  const w = window as PwWindow;
  if (w.__pwHeroReady) return;
  w.__pwHeroReady = true;
  window.dispatchEvent(new Event(HERO_READY_EVENT));
}
