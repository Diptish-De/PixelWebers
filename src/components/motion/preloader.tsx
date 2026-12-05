"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Triad } from "@/components/brand/wordmark";

const COLS = 12;
const ROWS = 7;
const TILES = COLS * ROWS;
/** Lit tiles glow softly; every seventh burns at full strength. */
const RGB_SOFT = ["rgb(255 59 48 / 0.3)", "rgb(46 229 157 / 0.24)", "rgb(61 107 255 / 0.34)"];
const RGB_FULL = ["#ff3b30", "#2ee59d", "#3d6bff"];

export const INTRO_EVENT = "pw:intro-done";

/** True once the intro has finished (or was skipped). Safe to call on the client only. */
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

/**
 * First-visit intro, once per session: a counter runs to 100 while a grid of tiles lights up
 * in red, green and blue, then the tiles fall away diagonally to reveal the page.
 * Hidden by CSS unless the head script marked the visit `intro-pending` (never with
 * reduced motion), with a CSS failsafe if this component never runs.
 */
export function Preloader() {
  // The running phases live on the element (data-phase) so the effect never sets state synchronously.
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = rootRef.current;
    if (!root.classList.contains("intro-pending") || !el) {
      const id = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(id);
    }
    el.dataset.phase = "run";

    const tiles = Array.from(tilesRef.current?.children ?? []) as HTMLElement[];
    const order = tiles.map((_, i) => i).sort(() => Math.random() - 0.5);
    let lit = 0;
    let raf = 0;
    const timers: number[] = [];
    const DURATION = 1700;
    const start = performance.now();

    const finish = () => {
      try {
        sessionStorage.setItem("pw-intro", "1");
      } catch {
        /* private mode: the intro will simply play again next visit */
      }
      el.dataset.phase = "exit";
      timers.push(
        window.setTimeout(() => {
          root.classList.remove("intro-pending");
          root.classList.add("intro-done");
          window.dispatchEvent(new Event(INTRO_EVENT));
        }, 260),
      );
      timers.push(window.setTimeout(() => setGone(true), 1500));
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // Ease-in-out so the count hesitates, then rushes, then settles.
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const value = Math.round(eased * 100);
      if (countRef.current) countRef.current.textContent = String(value).padStart(3, "0");
      const target = Math.floor(eased * TILES);
      while (lit < target) {
        const el = tiles[order[lit]];
        if (el) el.style.backgroundColor = (lit % 7 === 3 ? RGB_FULL : RGB_SOFT)[lit % 3];
        lit++;
      }
      if (t < 1) raf = requestAnimationFrame(tick);
      else timers.push(window.setTimeout(finish, 220));
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div
        ref={tilesRef}
        className="absolute inset-0 grid gap-px"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
      >
        {Array.from({ length: TILES }, (_, i) => {
          const row = Math.floor(i / COLS);
          const col = i % COLS;
          return (
            <span
              key={i}
              className="preloader-tile"
              style={{ "--d": `${(row + col) * 34}ms` } as CSSProperties}
            />
          );
        })}
      </div>

      <div className="preloader-ui shell relative flex h-full flex-col justify-between py-6 md:py-8">
        <div className="t-label flex items-center justify-between text-bone/70">
          <span className="flex items-center gap-2">
            <Triad className="text-[0.9rem]" /> PixelWebers
          </span>
          <span>Warming up the pixels</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p className="t-label max-w-[22ch] text-bone/70">Every pixel is red, green and blue light.</p>
          <span
            ref={countRef}
            className="font-display text-[clamp(6rem,22vw,20rem)] font-extrabold leading-[0.78] tabular-nums tracking-[-0.02em] text-bone [font-variation-settings:'wdth'_70]"
          >
            000
          </span>
        </div>
      </div>
    </div>
  );
}
