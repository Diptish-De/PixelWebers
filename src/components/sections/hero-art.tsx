"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Vessel } from "@/components/work/art/primitives";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Aurelle: the arched window, with the sun coming up behind the hills. */
function Aurelle() {
  return (
    <>
      <div className="ha-arch ha-arch-sm" />
      <div className="ha-arch ha-col">
        <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMax slice" className="block size-full">
          <rect width="300" height="600" fill="#c0623a" />
          <rect y="150" width="300" height="450" fill="#d47249" />
          <rect y="235" width="300" height="365" fill="#de875c" />
          <rect y="310" width="300" height="290" fill="#e89c71" />
          <rect y="375" width="300" height="225" fill="#f0b387" />
          <circle className="ha-sun" cx="180" cy="355" r="62" fill="#f8e2c3" />
          <path d="M0 440C60 400 110 415 160 432S260 405 300 418V600H0Z" fill="#b86a48" />
          <path d="M0 482C70 450 120 468 180 485S270 460 300 470V600H0Z" fill="#7a5a3a" />
          <path d="M0 526C80 505 140 517 200 533S280 517 300 523V600H0Z" fill="#545330" />
          <path d="M66 540c-9-32-6-70 6-94 12 24 15 62 6 94zM92 546c-6-23-4-50 4-67 9 17 10 44 4 67z" fill="#22231a" />
        </svg>
      </div>
    </>
  );
}

/** Ledgerline: a quarter's cash flow, closing on a high. */
function Ledgerline() {
  return [7, 11, 9, 15, 13, 48, 41, 60, 72, 96].map((h, i, all) => (
    <i key={i} className="ha-bar" data-last={i === all.length - 1 || undefined} style={v({ "--h": `${h}%`, "--i": i })} />
  ));
}

/** Halden: the day's firing, set down on the shelf one piece at a time. */
function Halden() {
  return (
    <>
      <Vessel kind="bowl" color="#f6f0e8" className="ha-pot ha-pot-bowl" />
      <Vessel kind="mug" color="#2a2522" className="ha-pot ha-pot-mug" />
      <Vessel kind="vase" color="#66754f" className="ha-pot ha-pot-vase" />
    </>
  );
}

/** Odd Hours: a stack of night creatures. The face keeps an eye on the pointer. */
function OddHours() {
  return (
    <>
      <svg viewBox="0 0 100 100" className="ha-card" style={v({ "--r": "-5deg", "--i": 2 })}>
        <rect width="100" height="100" fill="#3346d3" />
        <path d="M58 20a26 26 0 1 0 20 38 22 22 0 0 1-20-38z" fill="#f4ede1" />
        <path d="M18 22h5v5h-5zM76 24h5v5h-5zM24 66h4v4h-4z" fill="#ffc23d" />
        <path d="M0 84c18-10 32 4 50-2s30-8 50 0v18H0z" fill="#141414" />
      </svg>
      <svg viewBox="0 0 100 100" className="ha-card" style={v({ "--r": "4deg", "--i": 1 })}>
        <rect width="100" height="100" fill="#141414" />
        <circle cx="32" cy="40" r="14" fill="#f4ede1" />
        <rect x="55" y="26" width="28" height="28" fill="#f4ede1" />
        <circle className="ha-eye" cx="32" cy="40" r="6" fill="#141414" />
        <rect className="ha-eye" x="63" y="34" width="12" height="12" fill="#ff5a3c" />
        <path d="M26 68c12 16 36 16 50 0" fill="none" stroke="#f4ede1" strokeWidth="6" />
      </svg>
      <svg viewBox="0 0 100 100" className="ha-card" style={v({ "--r": "-3deg", "--i": 0 })}>
        <rect width="100" height="100" fill="#ffc23d" />
        <circle cx="50" cy="56" r="27" fill="#ff5a3c" />
        <path d="M10 34c14-16 24 10 40 0s24-12 40-4" fill="none" stroke="#141414" strokeWidth="5" />
        <rect y="83" width="100" height="17" fill="#141414" />
      </svg>
    </>
  );
}

/** PixelWebers: the wordmark's three bars of light, built from pixels that are still arriving.
 * Each number is how many of 23 rows that pixel column is solid for; `loose` pixels float above. */
const BARS = [
  { color: "var(--color-rgb-r)", solid: [11, 9, 12], loose: [[0, 13], [2, 15], [1, 12], [0, 17]] },
  { color: "var(--color-rgb-g)", solid: [14, 16, 13], loose: [[2, 15], [1, 18], [0, 17], [2, 20]] },
  { color: "var(--color-rgb-b)", solid: [17, 18, 20], loose: [[0, 19], [1, 21], [0, 22]] },
];
function PixelWebers() {
  return (
    <svg viewBox="0 0 110 230" preserveAspectRatio="xMaxYMax meet" className="ha-col block h-full">
      {BARS.map((bar, b) => (
        <g key={b} fill={bar.color} shapeRendering="crispEdges">
          {bar.solid.flatMap((n, c) =>
            Array.from({ length: n }, (_, r) => (
              <rect key={`${c}-${r}`} className="ha-px" x={b * 40 + c * 10} y={220 - r * 10} width="10" height="10" style={v({ "--i": r + c })} />
            )),
          )}
          {bar.loose.map(([c, r], i) => (
            <rect key={`l${i}`} className="ha-px ha-loose" x={b * 40 + c * 10} y={220 - r * 10} width="10" height="10" style={v({ "--i": r + c, "--t": i + b })} />
          ))}
        </g>
      ))}
    </svg>
  );
}

const ART: Record<string, () => ReactNode> = {
  aurelle: Aurelle,
  ledgerline: Ledgerline,
  halden: Halden,
  oddhours: OddHours,
  pixelwebers: PixelWebers,
};

/** One piece of decorative artwork per hero world, taken from that project. Styles: "HERO ART" in
 * globals.css. A world without an entry simply shows none. */
export function HeroArt({ worlds, active }: { worlds: string[]; active: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Pointer position as -1..1, for the eyes.
  useEffect(() => {
    if (active !== "oddhours" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const clamp = (n: number) => Math.max(-1, Math.min(1, n)).toFixed(2);
      el.style.setProperty("--px", clamp((e.clientX - r.right + 130) / 500));
      el.style.setProperty("--py", clamp((e.clientY - r.top - r.height / 2) / 300));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [active]);

  return (
    <div ref={ref} className="hero-art t-hero" aria-hidden="true">
      {worlds.map((key) => {
        const Art = ART[key];
        return Art ? (
          <div key={key} className={`ha ha-${key}`} data-on={key === active || undefined}>
            <Art />
          </div>
        ) : null;
      })}
    </div>
  );
}
