"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { processSteps } from "@/data/studio";
import { ProcessMorph, type ProcessMorphHandle } from "./process-morph";

const LAST = processSteps.length - 1;
/**
 * How a project runs, shown rather than told: the same five pieces grow from open questions into a
 * finished site as the slider moves (see process-morph.tsx). It plays through once when it comes into view, until the visitor takes over.
 */
export function Process() {
  const [step, setStep] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const morph = useRef<ProcessMorphHandle>(null);
  const input = useRef<HTMLInputElement>(null);
  const pos = useRef(0);
  const frame = useRef(0);

  const show = useCallback((p: number) => {
    pos.current = p;
    morph.current?.show(p);
    root.current?.style.setProperty("--p", p.toFixed(3));
    if (input.current) input.current.value = String(p);
    setStep(Math.round(p));
  }, []);

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);

  const glide = useCallback(
    (to: number, then?: () => void) => {
      stop();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return show(to);
      const from = pos.current;
      const ms = 700 + Math.abs(to - from) * 800;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / ms));
        show(from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2));
        if (t < 1) frame.current = requestAnimationFrame(tick);
        else then?.();
      };
      frame.current = requestAnimationFrame(tick);
    },
    [show, stop],
  );

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const play = (to: number) => {
      timer = window.setTimeout(() => glide(to, () => to < LAST && play(to + 1)), 800);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        play(1);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    const takeOver = () => {
      io.disconnect();
      window.clearTimeout(timer);
      stop();
    };
    el.addEventListener("pointerdown", takeOver);
    el.addEventListener("keydown", takeOver);
    return () => {
      takeOver();
      el.removeEventListener("pointerdown", takeOver);
      el.removeEventListener("keydown", takeOver);
    };
  }, [glide, stop]);

  const current = processSteps[step];

  return (
    <section data-nav="services" aria-labelledby="process-title" className="theme-dark section-y">
      <div className="shell">
        <h2 id="process-title" className="t-h1 max-w-[15ch]" data-reveal="up">
          From &ldquo;we have an idea&rdquo; to live.
        </h2>

        <div ref={root} className="mt-10 md:mt-16" style={{ "--p": 0 } as CSSProperties}>
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[1fr_20rem] lg:items-end">
            <ProcessMorph ref={morph} />

            <div className="min-h-[19rem] sm:min-h-[15rem] lg:min-h-0" aria-live="polite">
              <p className="t-label tabular-nums text-fg-muted">
                Step {step + 1} of {processSteps.length}
              </p>
              <h3 className="t-h2 mt-2">{current.title}</h3>
              <p className="mt-4 text-fg-muted lg:min-h-[12.5rem]">{current.body}</p>
              <p className="t-label mt-5">What you get</p>
              <ul className="mt-2 text-[0.9375rem] text-fg-muted">
                {current.outputs.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 md:mt-8">
            <input
              ref={input}
              type="range"
              min={0}
              max={LAST}
              step={0.01}
              defaultValue={0}
              className="pr-range"
              aria-label="Project stage"
              aria-valuetext={`Step ${step + 1}: ${current.title}`}
              onChange={(e) => show(Number(e.target.value))}
              onKeyDown={(e) => {
                const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
                if (!by) return;
                e.preventDefault();
                glide(Math.max(0, Math.min(LAST, Math.round(pos.current) + by)));
              }}
            />
            <div className="mt-2 flex justify-between">
              {processSteps.map((s, i) => (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => glide(i)}
                  aria-current={i === step ? "step" : undefined}
                  className={`t-label min-h-10 transition-colors ${i === step ? "text-fg" : "text-fg-muted hover:text-fg"}`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
