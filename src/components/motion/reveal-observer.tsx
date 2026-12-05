"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __pwReveal?: boolean;
  }
}

/**
 * One observer for the whole site. Elements opt in with `data-reveal="up|fade|clip|clip-x|lines|rule"`
 * (and optional `style={{"--reveal-delay": "120ms"}}`). New elements added by client-side
 * navigation are picked up automatically.
 */
export function RevealObserver() {
  useEffect(() => {
    window.__pwReveal = true;
    const root = document.documentElement;

    if (!("IntersectionObserver" in window)) {
      root.classList.remove("js");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    };

    let frame = 0;
    const queue = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        scan();
      });
    };

    scan();
    const mo = new MutationObserver(queue);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
