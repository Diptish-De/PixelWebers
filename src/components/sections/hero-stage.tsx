"use client";

import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HeroArt } from "./hero-art";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

export type HeroWorld = {
  /** Matches `[data-world="<key>"]` and `.dw-<key>` in globals.css. */
  key: string;
  name: string;
  href: string;
  link: string;
};

const INTERVAL = 3600;
const COLUMNS = 12;

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The hero, dressed as one project after another: typeface, palette, buttons and site header all
 * change together behind a rising wave of pixel columns. Picking a name stops the tour there.
 * It waits while the names are hovered or focused, off screen and in background tabs, and never
 * starts by itself with reduced motion.
 */
export function HeroStage({ worlds, children }: { worlds: HeroWorld[]; children: ReactNode }) {
  const [{ index, prev }, setView] = useState<{ index: number; prev: number | null }>({ index: 0, prev: null });
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useReducedMotionSafe();
  const playing = choice ?? !reduced;
  const held = useRef(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!playing) return;
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (rootRef.current) io.observe(rootRef.current);
    const id = window.setInterval(() => {
      if (!visible || held.current || document.hidden) return;
      setView((v) => ({ index: (v.index + 1) % worlds.length, prev: v.index }));
    }, INTERVAL);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [playing, worlds.length]);

  const current = worlds[index];

  function pick(i: number) {
    setChoice(false);
    if (i !== index) setView({ index: i, prev: index });
  }

  return (
    <section
      ref={rootRef}
      id="top"
      aria-labelledby="hero-title"
      data-world={current.key}
      className="hero-world relative isolate overflow-hidden"
    >
      {/* The previous world stays underneath while the new one rises over it. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div data-world={worlds[prev ?? index].key} className="absolute inset-0 bg-bg" />
        <div key={index} className="hero-wave absolute inset-0" data-animate={prev !== null || undefined}>
          {Array.from({ length: COLUMNS }, (_, i) => (
            <i key={i} style={{ "--i": i } as CSSProperties} />
          ))}
        </div>
      </div>

      <div className="shell flex min-h-svh flex-col pb-6 pt-[calc(var(--nav-h)+2.5rem)]">
        <div className="relative flex flex-1 flex-col">
          <HeroArt worlds={worlds.map((w) => w.key)} active={current.key} />
          <h1 id="hero-title" className="t-hero enter py-8 md:my-auto" style={d(60)}>
            <span className="block">We make digital</span>{" "}
            <span className="block">
              feel{" "}
              <span className="relative inline-block">
                <span className="sr-only">different.</span>
                {/* Decorative copies are drawn from data-text (see `.gen-text`), so the heading's text
                    stays "We make digital feel different." for search engines and copy-paste. */}
                <span className="dw" aria-hidden="true">
                  {worlds.map((w, i) => (
                    <span
                      key={w.key}
                      className={`dw-v dw-${w.key} gen-text`}
                      data-text="different."
                      data-on={i === index || undefined}
                    />
                  ))}
                </span>
              </span>
            </span>
          </h1>
        </div>

        <div className="grid-12 enter items-end gap-y-8" style={d(220)}>
          {children}
        </div>

        <div
          className="enter mt-8 flex flex-col gap-x-8 gap-y-1 border-t border-line pt-3 md:mt-12 md:flex-row md:items-center md:justify-between"
          style={d(340)}
          onPointerEnter={(e) => (held.current = e.pointerType === "mouse")}
          onPointerLeave={() => (held.current = false)}
          onFocus={() => (held.current = true)}
          onBlur={() => (held.current = false)}
        >
          <div className="-ml-2 flex flex-wrap items-center" role="group" aria-label="Show the hero in a project's style">
            <button
              type="button"
              className="grid size-10 place-items-center"
              aria-label={playing ? "Pause the changing styles" : "Play the changing styles"}
              onClick={() => setChoice(!playing)}
            >
              {playing ? (
                <Pause className="size-3.5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
              ) : (
                <Play className="size-3.5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
              )}
            </button>
            {worlds.map((w, i) => (
              <button
                key={w.key}
                type="button"
                className="hero-pick t-label min-h-10 px-2 sm:px-3"
                aria-pressed={i === index}
                onClick={() => pick(i)}
              >
                <span>{w.name}</span>
              </button>
            ))}
          </div>
          <Link href={current.href} className="t-label group flex min-h-10 items-center gap-2 self-start">
            {current.link}
            <ArrowRight
              className="size-4 transition-transform duration-500 group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
