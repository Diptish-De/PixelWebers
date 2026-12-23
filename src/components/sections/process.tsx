"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { At, Landscape, cq } from "@/components/work/art/primitives";
import { processSteps } from "@/data/studio";

const LAST = processSteps.length - 1;
const serif = { fontFamily: "var(--font-serif)" } as const;

function Notes() {
  const notes: [string, number, number, number, string][] = [
    ["Who is it for?", 7, 8, -4, "#ffc23d"],
    ["What should they feel in the first five seconds?", 35, 5, 2, "#e9a27a"],
    ["What isn't working today?", 68, 9, -2, "#9df0c8"],
    ["What makes you different?", 17, 32, 3, "#f8f1e6"],
    ["How will we know it worked?", 52, 31, -3, "#ffc23d"],
  ];
  return (
    <div className="pr-dots absolute inset-0" style={{ background: "#2a2a28" }}>
      {notes.map(([t, l, top, r, bg]) => (
        <At key={t} left={l} top={top} width={23} height={18} style={{ background: bg, color: "#141413", rotate: `${r}deg`, padding: cq(1.8), fontSize: cq(2.9), lineHeight: 1.08, ...serif, fontStyle: "italic" }}>
          {t}
        </At>
      ))}
    </div>
  );
}

function Plan() {
  const box = (label: string, left: number, top: number, main = false) => (
    <At key={label} left={left} top={top} width={16} height={7} className="grid place-items-center" style={{ border: "0.2cqw solid #efe3d0", background: main ? "#efe3d0" : "#3e4128", color: main ? "#3e4128" : "#efe3d0", fontSize: cq(1.9), fontWeight: 500 }}>
      {label}
    </At>
  );
  return (
    <div className="absolute inset-0" style={{ background: "#3e4128" }}>
      <svg viewBox="0 0 100 56.25" className="absolute inset-0 size-full" fill="none" stroke="#efe3d0" strokeWidth="0.2">
        <path d="M50 16v10M16 34v-8h68v8M38.7 34v-8M61.3 34v-8" />
      </svg>
      {box("Home", 42, 9, true)}
      {box("Suites", 8, 34)}
      {box("Dining", 30.7, 34)}
      {box("Journal", 53.3, 34)}
      {box("Booking", 76, 34, true)}
    </div>
  );
}

/** One page in three states: drawn, being built, and finished. */
function Page({ mode }: { mode: "wire" | "build" | "live" }) {
  const c = {
    wire: { bg: "#f4f2ed", ink: "#3d6bff", line: "0.2cqw dashed #3d6bff", fill: "transparent" },
    build: { bg: "#141413", ink: "#efe3d0", line: "0.2cqw solid #2ee59d", fill: "transparent" },
    live: { bg: "#efe3d0", ink: "#3e4128", line: "0.2cqw solid transparent", fill: "#c0623a" },
  }[mode];
  const tag = (name: string) =>
    mode === "build" ? (
      <span className="absolute left-0 top-0 -translate-y-full" style={{ background: "#2ee59d", color: "#141413", fontFamily: "ui-monospace, monospace", fontSize: cq(1.3), padding: `0 ${cq(0.6)}` }}>
        {`<${name}>`}
      </span>
    ) : null;
  return (
    <div className="absolute inset-0" style={{ background: c.bg, color: c.ink }}>
      <At left={5} top={3.4} width={90} className="flex justify-between" style={{ fontSize: cq(1.5) }}>
        <span>Suites&ensp;Dining&ensp;Journal</span>
        <span style={{ ...serif, fontSize: cq(2.4), letterSpacing: "0.3em", lineHeight: 1 }}>AURELLE</span>
        <span>Book a stay</span>
      </At>
      <At left={5} top={14} width={46} height={18} style={{ border: c.line }}>
        {tag("Headline")}
        <p style={{ ...serif, fontStyle: "italic", fontSize: cq(8), lineHeight: 0.98, letterSpacing: "-0.02em" }}>
          Where the hills slow you down.
        </p>
      </At>
      <At left={63} top={10} width={27} height={35} style={{ border: c.line, borderRadius: "99cqw 99cqw 0 0" }}>
        {tag("Arch")}
        {mode === "live" ? (
          <div className="size-full overflow-hidden" style={{ borderRadius: "inherit" }}>
            <Landscape className="size-full" />
          </div>
        ) : (
          <svg viewBox="0 0 27 35" preserveAspectRatio="none" className="size-full" fill="none" stroke={mode === "wire" ? "#3d6bff" : "#2ee59d"} strokeWidth="0.2">
            <path d="M0 24c7-4 12 2 27-2M0 29c9-3 14 2 27 0" />
            <circle cx="17" cy="18" r="4" />
          </svg>
        )}
      </At>
      <At left={5} top={47.5} width={85} height={5.5} className="flex items-center justify-between" style={{ border: mode === "live" ? "0.1cqw solid rgb(62 65 40 / 0.25)" : c.line, fontSize: cq(1.6), paddingLeft: cq(2) }}>
        {tag("Booking")}
        <span>12 Mar</span>
        <span>15 Mar</span>
        <span>2 adults</span>
        <span className="grid h-full place-items-center" style={{ background: c.fill, color: mode === "live" ? "#f8f1e6" : c.ink, padding: `0 ${cq(2.4)}`, borderLeft: c.line }}>
          Check availability
        </span>
      </At>
    </div>
  );
}

const LAYERS = [<Notes key="n" />, <Plan key="p" />, <Page key="w" mode="wire" />, <Page key="b" mode="build" />, <Page key="l" mode="live" />];

/**
 * How a project runs, shown rather than told: one page goes from open questions to a finished site
 * as the slider moves. It plays through once when it comes into view, until the visitor takes over.
 */
export function Process() {
  const [step, setStep] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const pos = useRef(0);
  const frame = useRef(0);

  const show = useCallback((p: number) => {
    pos.current = p;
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
      const ms = 700 + Math.abs(to - from) * 150;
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
      timer = window.setTimeout(() => glide(to, () => to < LAST && play(to + 1)), 1100);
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
            <div className="art aspect-video rounded-[6px]" aria-hidden="true">
              {LAYERS.map((layer, i) => (
                <div key={i} className="pr-layer" style={{ "--n": i } as CSSProperties}>
                  {layer}
                </div>
              ))}
            </div>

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
