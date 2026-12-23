"use client";

import { useImperativeHandle, useRef, type CSSProperties, type Ref } from "react";
import { Landscape, cq } from "@/components/work/art/primitives";

/**
 * One project growing up. Five pieces stay on the canvas from start to finish: each begins as a
 * question on a sticky note, becomes a page in the plan, then a part of the design, then built
 * code, then the live site. Everything is interpolated from a single number, 0 to 4, so it runs
 * smoothly in both directions under the slider.
 */
type RGBA = [number, number, number, number];
/** left, top, width, height (in % of the canvas width), rotation in degrees */
type Place = [number, number, number, number, number];

const hex = (h: string, a = 1): RGBA => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), a];
const INK = hex("#141413");
const OLIVE = hex("#3e4128");
const SAND = hex("#efe3d0");
const BLUE = hex("#3d6bff");
const GREEN = hex("#2ee59d");
const PAPER = hex("#f4f2ed");
const clear = (c: RGBA): RGBA => [c[0], c[1], c[2], 0];

const CANVAS: RGBA[] = [hex("#2a2a28"), OLIVE, PAPER, INK, SAND];

type PieceId = "nav" | "headline" | "arch" | "logo" | "booking";
type Piece = { id: PieceId; question: string; page: string; note: RGBA; main?: boolean; tag: string; round?: boolean; at: [Place, Place, Place] };

/** In the order they move: each change starts at the top left and hands on to the next piece. */
const PIECES: Piece[] = [
  { id: "nav", question: "Who is it for?", page: "Journal", tag: "Nav", note: hex("#ffc23d"), at: [[7, 8, 23, 18, -4], [30.7, 34, 16, 7, 0], [5, 3.4, 20, 3.4, 0]] },
  { id: "headline", question: "What makes you different?", page: "Home", tag: "Headline", note: hex("#f8f1e6"), main: true, at: [[17, 32, 23, 18, 3], [42, 9, 16, 7, 0], [5, 14, 46, 18, 0]] },
  { id: "arch", question: "What should they feel in the first five seconds?", page: "Suites", tag: "Arch", note: hex("#e9a27a"), round: true, at: [[36, 5, 23, 18, 2], [8, 34, 16, 7, 0], [63, 10, 27, 35, 0]] },
  { id: "logo", question: "What isn't working today?", page: "About", tag: "Logo", note: hex("#9df0c8"), at: [[68, 9, 23, 18, -2], [53.3, 34, 16, 7, 0], [35, 3.4, 22, 3.4, 0]] },
  { id: "booking", question: "How will we know it worked?", page: "Booking", tag: "Booking", note: hex("#ffc23d"), main: true, at: [[52, 32, 23, 18, -3], [76, 34, 16, 7, 0], [5, 47.5, 85, 5.5, 0]] },
];

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rgba = (stops: RGBA[], x: number) => {
  const i = Math.min(stops.length - 2, Math.floor(x));
  const c = stops[i].map((v, k) => mix(v, stops[i + 1][k], x - i));
  return `rgb(${c[0].toFixed(0)} ${c[1].toFixed(0)} ${c[2].toFixed(0)} / ${c[3].toFixed(3)})`;
};
const STAGGER = 0.11;

/** How far along (0 to 4) one piece is: the same as the slider at every stop, staggered between them. */
function progress(p: number, order: number) {
  const stage = Math.min(3, Math.floor(p));
  return stage + smooth(clamp((p - stage) * (1 + STAGGER * (PIECES.length - 1)) - order * STAGGER));
}

function pieceStyle(piece: Piece, order: number, p: number): Record<string, string> {
  const x = progress(p, order);
  const places = [...piece.at, piece.at[2], piece.at[2]];
  const i = Math.min(3, Math.floor(x));
  const g = places[i].map((v, k) => mix(v, places[i + 1][k], x - i));
  const bar = piece.id === "nav" || piece.id === "logo";
  const radius = piece.round ? 13.5 * clamp(x - 1) : 0;
  return {
    left: cq(g[0]),
    top: cq(g[1]),
    width: cq(g[2]),
    height: cq(g[3]),
    rotate: `${g[4].toFixed(2)}deg`,
    borderRadius: `${cq(radius)} ${cq(radius)} 0 0`,
    background: rgba([piece.note, piece.main ? SAND : OLIVE, clear(PAPER), clear(INK), clear(SAND)], x),
    color: rgba([INK, piece.main ? OLIVE : SAND, BLUE, SAND, OLIVE], x),
    borderColor: rgba([clear(piece.note), SAND, bar ? hex("#3d6bff", 0.45) : BLUE, GREEN, piece.id === "booking" ? hex("#3e4128", 0.3) : clear(SAND)], x),
    borderStyle: x > 1.5 && x < 2.6 ? "dashed" : "solid",
    "--note": clamp(1 - x * 2.6).toFixed(3),
    "--page": (clamp((x - 0.6) * 2.6) * clamp(1 - (x - 1) * 2.6)).toFixed(3),
    "--part": clamp((x - 1.55) * 2.4).toFixed(3),
    "--draw": clamp((x - 1.6) * 2.5).toFixed(3),
    "--tag": (clamp((x - 2.5) * 2.4) * clamp(1 - (x - 3) * 2.6)).toFixed(3),
    "--paint": clamp(x - 3).toFixed(3),
    "--line": rgba([BLUE, BLUE, BLUE, GREEN, GREEN], x),
  };
}

const canvasStyle = (p: number): Record<string, string> => ({
  background: rgba(CANVAS, p),
  // The plan's connecting lines draw in as the boxes land, and let go as they leave.
  "--links": (clamp((p - 0.72) * 3.6) * clamp(1 - (p - 1) * 5)).toFixed(3),
});

const START = PIECES.map((piece, i) => pieceStyle(piece, i, 0) as CSSProperties);
const CANVAS_START = canvasStyle(0) as CSSProperties;

function apply(el: HTMLElement | null, style: Record<string, string>) {
  if (!el) return;
  for (const [k, v] of Object.entries(style)) {
    if (k.startsWith("--")) el.style.setProperty(k, v);
    else (el.style as unknown as Record<string, string>)[k] = v;
  }
}

const serif = { fontFamily: "var(--font-serif)" } as const;

function Part({ id }: { id: PieceId }) {
  if (id === "nav") {
    return <span style={{ fontSize: cq(1.5) }}>Suites&ensp;Dining&ensp;Journal</span>;
  }
  if (id === "logo") {
    return <span style={{ ...serif, fontSize: cq(2.4), letterSpacing: "0.3em" }}>AURELLE</span>;
  }
  if (id === "headline") {
    return (
      <p className="absolute left-0 top-0" style={{ ...serif, width: cq(46), fontStyle: "italic", fontSize: cq(8), lineHeight: 0.98, letterSpacing: "-0.02em" }}>
        Where the hills slow you down.
      </p>
    );
  }
  if (id === "arch") {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: "inherit" }}>
        <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className="mo-lines absolute inset-0 size-full" fill="none">
          <circle cx="190" cy="205" r="46" pathLength="1" />
          <path pathLength="1" d="M0 250C60 215 110 230 160 245S260 220 300 232" />
          <path pathLength="1" d="M0 285C70 255 120 272 180 288S270 265 300 275" />
          <path pathLength="1" d="M0 320C80 300 140 312 200 328S280 312 300 318" />
        </svg>
        <div className="mo-paint absolute inset-0">
          <Landscape className="size-full" />
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-between" style={{ fontSize: cq(1.6), paddingLeft: cq(2) }}>
      <span>12 Mar</span>
      <span>15 Mar</span>
      <span>2 adults</span>
      <span className="relative grid h-full place-items-center" style={{ padding: `0 ${cq(2.4)}`, borderLeft: "0.2cqw solid var(--line)" }}>
        Check availability
        <span className="mo-paint absolute inset-0 grid place-items-center" style={{ background: "#c0623a", color: "#f8f1e6" }}>
          Check availability
        </span>
      </span>
    </div>
  );
}

export type ProcessMorphHandle = { show: (p: number) => void };

export function ProcessMorph({ ref }: { ref: Ref<ProcessMorphHandle> }) {
  const canvas = useRef<HTMLDivElement>(null);
  const pieces = useRef<(HTMLDivElement | null)[]>([]);

  // Written straight to the elements: this runs every frame, so it stays out of React's render.
  useImperativeHandle(ref, () => ({
    show(p) {
      apply(canvas.current, canvasStyle(p));
      PIECES.forEach((piece, i) => apply(pieces.current[i], pieceStyle(piece, i, p)));
    },
  }), []);

  return (
    <div ref={canvas} className="art aspect-video rounded-[6px]" style={CANVAS_START} aria-hidden="true">
      <svg viewBox="0 0 100 56.25" className="mo-links absolute inset-0 size-full" fill="none" stroke="#efe3d0" strokeWidth="0.2">
        <path pathLength="1" d="M50 16v10H16v8" />
        <path pathLength="1" d="M50 16v10H38.7v8" />
        <path pathLength="1" d="M50 16v10H61.3v8" />
        <path pathLength="1" d="M50 16v10H84v8" />
      </svg>
      {PIECES.map((piece, i) => (
        <div
          key={piece.id}
          ref={(el) => {
            pieces.current[i] = el;
          }}
          className="mo-piece"
          style={START[i]}
        >
          <span className="mo-note" style={{ ...serif, fontSize: cq(2.9), padding: cq(1.8) }}>
            {piece.question}
          </span>
          <span className="mo-page" style={{ fontSize: cq(1.9) }}>
            {piece.page}
          </span>
          <div className="mo-part">
            <Part id={piece.id} />
          </div>
          <span className="mo-tag" style={{ fontSize: cq(1.3), padding: `0 ${cq(0.6)}` }}>{`<${piece.tag}>`}</span>
        </div>
      ))}
    </div>
  );
}
