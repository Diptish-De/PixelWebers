"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;

/** The active Lenis instance, or null (reduced motion, or before mount). */
export function getLenis(): Lenis | null {
  return instance;
}

/** Pause/resume page scrolling (used by the mobile menu). Falls back to overflow when Lenis is off. */
export function lockScroll(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  } else {
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }
}

function navOffset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--nav-h").trim();
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const value = raw.endsWith("rem") ? parseFloat(raw) * rem : parseFloat(raw) || 68;
  return value + rem;
}

/**
 * Scroll to an element by id, smoothly when Lenis is running. Moves keyboard focus to the
 * target when it can receive it, so skip links and in-page navigation stay accessible.
 */
export function scrollToId(id: string, { focus = true }: { focus?: boolean } = {}) {
  const target = document.getElementById(id);
  if (!target) return false;
  const done = () => {
    if (!focus) return;
    const focusable = target.matches("a, button, input, select, textarea, [tabindex]");
    if (focusable) target.focus({ preventScroll: true });
  };
  if (instance) {
    // Lenis already subtracts the root's scroll-padding-top (the fixed header), so no offset here.
    instance.scrollTo(target, { duration: 1.4, onComplete: done });
  } else {
    // A coordinate scroll ignores scroll-padding: clear the fixed header by hand.
    const offset = id === "main" || id === "top" ? 0 : -navOffset();
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "auto" });
    done();
  }
  return true;
}

/**
 * Smooth, inertial page scrolling (Lenis). Native scrolling stays the source of truth, so
 * sticky positioning, scroll-linked animation and browser find all keep working.
 * Off entirely when the visitor prefers reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      wheelMultiplier: 0.95,
      stopInertiaOnNavigate: true,
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    instance = lenis;

    // Same-page hash links (e.g. "/#work" while on "/") glide instead of jumping.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const id = decodeURIComponent(url.hash.slice(1));
      if (!document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
      if (id !== "main") window.history.pushState(null, "", url.hash);
    };
    window.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("click", onClick, true);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
