"use client";

import { useEffect, useRef } from "react";
import { markHeroReady } from "@/components/motion/intro";
import { mountScene } from "@/components/three/hero-gl";
import { cn } from "@/lib/cn";

/** Tells React not to manage the host's children: the canvas is added outside React. */
const UNMANAGED = { __html: "" };

/** A scene started before hydration, waiting for the component to take it over. */
let early: { host: HTMLElement; cleanup: () => void } | null = null;

function start(host: HTMLDivElement): () => void {
  try {
    return mountScene(host, markHeroReady);
  } catch {
    // No WebGL: the CSS subpixel pattern stays.
    host.dataset.webgl = "off";
    markHeroReady();
    return () => {};
  }
}

// Start the 3D field as soon as this module runs, which is before React hydrates the page. On a
// phone, hydrating a long page takes a while and the hero needs none of it. On client-side
// navigation the hero is not in the DOM yet, so the component's effect starts it instead.
if (typeof window !== "undefined") {
  const boot = () => {
    const host = document.querySelector<HTMLDivElement>(".hero-scene");
    if (host && !early) early = { host, cleanup: start(host) };
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
}

/**
 * The hero: a macro view of a screen. Thousands of red, green and blue subpixel bars form a
 * field that glows with a slow, shifting image. The cursor is a lens: pixels under it light up
 * and lift. The field assembles after the intro and comes apart as you scroll away.
 *
 * The WebGL scene (hero-gl.ts) is imported statically on purpose: three.js then downloads with
 * the page's first scripts, and the scene starts before hydration (above). Only the home page
 * imports this, so other pages never load three.js.
 *
 * The loop pauses when the hero is off screen or the tab is hidden, and reduced motion gets a
 * single still frame. Without WebGL, a CSS subpixel pattern stays in place. Either way the loader
 * is told when the hero is ready.
 */
export function HeroScene({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cleanup: () => void;
    if (early?.host === host) {
      cleanup = early.cleanup;
    } else {
      early?.cleanup();
      cleanup = start(host);
    }
    early = null;
    return cleanup;
  }, []);

  return (
    <div
      ref={hostRef}
      className={cn("hero-scene", className)}
      aria-hidden="true"
      dangerouslySetInnerHTML={UNMANAGED}
      suppressHydrationWarning
    />
  );
}
