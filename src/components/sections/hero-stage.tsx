"use client";

import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HeroArt } from "./hero-art";
import { TRANSITIONS } from "./hero-transitions";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

export type HeroWorld = {
  /** Matches `[data-world="<key>"]` and `.dw-<key>` in globals.css. */
  key: string;
  name: string;
  href: string;
  link: string;
};

/** Time from one change to the next. A transition takes about 1.5s of it. */
const INTERVAL = 3600;

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The hero, dressed as one project after another: typeface, palette, artwork, buttons and site
 * header all change together, and each project breaks in with a transition of its own (see
 * hero-transitions.ts). The previous scene stays underneath as an inert copy, so everything changes
 * exactly where the edge passes. Picking a name stops the tour there. It waits while the names are
 * hovered or focused, off screen and in background tabs, and never starts by itself with reduced
 * motion.
 */
export function HeroStage({ worlds, children }: { worlds: HeroWorld[]; children: ReactNode }) {
  const [{ index, prev }, setView] = useState<{ index: number; prev: number | null }>({ index: 0, prev: null });
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useReducedMotionSafe();
  const playing = choice ?? !reduced;
  const held = useRef(false);
  const rootRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLDivElement>(null);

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

  // Before paint, so the new scene never shows unclipped.
  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const lead = leadRef.current;
    const build = TRANSITIONS[worlds[index].key];
    if (prev === null || !scene || !lead || !build) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const box = scene.getBoundingClientRect();
    const art = scene.querySelector(".ha[data-on] .ha-col")?.getBoundingClientRect();
    const t = build(
      box.width,
      box.height,
      art && art.width > 0
        ? { left: art.left - box.left, right: art.right - box.left, top: art.top - box.top, bottom: art.bottom - box.top }
        : null,
    );
    scene.dataset.turning = "";
    lead.style.background = t.lead;
    lead.style.visibility = "visible";
    const leading = lead.animate(t.leadFrames, { duration: t.duration, fill: "both" });
    const arriving = scene.animate(t.sceneFrames, { duration: t.duration, delay: t.lag, fill: "both" });
    const settle = () => {
      leading.cancel();
      arriving.cancel();
      lead.style.visibility = "hidden";
      delete scene.dataset.turning;
    };
    arriving.onfinish = settle;
    return settle;
  }, [index, prev, worlds]);

  function pick(i: number) {
    setChoice(false);
    if (i !== index) setView({ index: i, prev: index });
  }

  const headline = (world: HeroWorld) => (
    <>
      <span className="block">We make digital</span>{" "}
      <span className="block">
        feel{" "}
        <span className="relative inline-block">
          <span className="sr-only">different.</span>
          {/* Decorative copies are drawn from data-text (see `.gen-text`), so the heading's text
              stays "We make digital feel different." for search engines and copy-paste. */}
          <span className="dw" aria-hidden="true">
            {worlds.map((w) => (
              <span
                key={w.key}
                className={`dw-v dw-${w.key} gen-text`}
                data-text="different."
                data-on={w === world || undefined}
              />
            ))}
          </span>
        </span>
      </span>
    </>
  );

  /** One full hero. `live` is the real one; otherwise a still copy of the world being left. */
  const scene = (world: HeroWorld, live: boolean) => (
    <div className="shell flex min-h-[calc(100svh-4rem)] flex-col pb-6 pt-[calc(var(--nav-h)+2.5rem)]">
      <div className="relative flex flex-1 flex-col">
        <HeroArt worlds={live ? worlds.map((w) => w.key) : [world.key]} active={world.key} />
        {live ? (
          <h1 id="hero-title" className="t-hero enter py-8 md:my-auto" style={d(60)}>
            {headline(world)}
          </h1>
        ) : (
          <div className="t-hero py-8 md:my-auto">{headline(world)}</div>
        )}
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
              aria-pressed={w === world}
              onClick={() => pick(i)}
            >
              <span>{w.name}</span>
            </button>
          ))}
        </div>
        <Link href={world.href} className="t-label group flex min-h-10 items-center gap-2 self-start">
          {world.link}
          <ArrowRight
            className="size-4 transition-transform duration-500 group-hover:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );

  return (
    <section
      ref={rootRef}
      id="top"
      aria-labelledby="hero-title"
      data-world={current.key}
      className="relative isolate overflow-hidden bg-paper"
    >
      <div ref={sceneRef} data-world={current.key} data-first={prev === null || undefined} className="hero-scene relative z-[2]">
        {scene(current, true)}
      </div>
      <div ref={leadRef} className="invisible absolute inset-0 z-[1]" aria-hidden="true" />
      {prev !== null ? (
        <div data-world={worlds[prev].key} className="hero-scene hero-ghost absolute inset-0" aria-hidden="true" inert>
          {scene(worlds[prev], false)}
        </div>
      ) : null}
    </section>
  );
}
