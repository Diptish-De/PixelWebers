import type { CSSProperties, ReactNode } from "react";

/** Container-query width unit helper: cq(4) → "4cqw". Art scales with its container like an image. */
export const cq = (n: number) => `${n}cqw`;

type Box = { left: number; top: number; width: number; height?: number };

/** Absolutely-positioned block, all values in cqw. */
export function At({
  left,
  top,
  width,
  height,
  className,
  style,
  children,
}: Box & { className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div
      className={`absolute ${className ?? ""}`}
      style={{ left: cq(left), top: cq(top), width: cq(width), height: height !== undefined ? cq(height) : undefined, ...style }}
    >
      {children}
    </div>
  );
}

/** A browser-less website "screen": flat panel with a soft drop shadow. */
export function Screen({
  className,
  style,
  children,
  ...box
}: Box & { className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <At
      {...box}
      className={`overflow-hidden ${className ?? ""}`}
      style={{ boxShadow: `0 ${cq(1.4)} ${cq(4)} rgb(0 0 0 / 0.22)`, borderRadius: cq(0.5), ...style }}
    >
      {children}
    </At>
  );
}

/** Phone frame. Width in cqw; height follows a 9:19.5 ratio. */
export function Phone({
  left,
  top,
  width = 29,
  screen,
  frame = "#141414",
  rotate = 0,
  children,
}: {
  left: number;
  top: number;
  width?: number;
  screen: string;
  frame?: string;
  rotate?: number;
  children?: ReactNode;
}) {
  const height = (width * 19.5) / 9;
  return (
    <div
      className="absolute"
      style={{
        left: cq(left),
        top: cq(top),
        width: cq(width),
        height: cq(height),
        borderRadius: cq(width * 0.14),
        background: frame,
        padding: cq(width * 0.028),
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        boxShadow: `0 ${cq(2)} ${cq(5)} rgb(0 0 0 / 0.28)`,
      }}
    >
      <div
        className="relative size-full overflow-hidden"
        style={{ borderRadius: cq(width * 0.115), background: screen }}
      >
        {/* status bar */}
        <div
          className="flex items-center justify-between"
          style={{ padding: `${cq(width * 0.04)} ${cq(width * 0.08)} 0`, fontSize: cq(width * 0.04), opacity: 0.8 }}
        >
          <span style={{ fontWeight: 600 }}>9:41</span>
          <span
            className="block"
            style={{ width: cq(width * 0.26), height: cq(width * 0.075), borderRadius: cq(4), background: frame }}
          />
          <span className="flex items-end gap-[0.3cqw]">
            <i className="block bg-current" style={{ width: cq(0.35), height: cq(0.5) }} />
            <i className="block bg-current" style={{ width: cq(0.35), height: cq(0.75) }} />
            <i className="block bg-current" style={{ width: cq(0.35), height: cq(1) }} />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Layered-hills sunset used by Aurelle. */
export function Landscape({ className, sun = true }: { className?: string; sun?: boolean }) {
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      {/* Banded sky (solid fills: no gradient ids to collide across instances) */}
      <rect width="300" height="400" fill="#D47249" />
      <rect y="70" width="300" height="400" fill="#DE875C" />
      <rect y="125" width="300" height="400" fill="#E89C71" />
      <rect y="170" width="300" height="400" fill="#F0B387" />
      <rect y="210" width="300" height="400" fill="#F5C9A0" />
      {sun ? <circle cx="190" cy="205" r="46" fill="#F8E2C3" /> : null}
      <path d="M0 250 C60 215 110 230 160 245 S260 220 300 232 V400 H0Z" fill="#B86A48" />
      <path d="M0 285 C70 255 120 272 180 288 S270 265 300 275 V400 H0Z" fill="#7A5A3A" />
      <path d="M0 320 C80 300 140 312 200 328 S280 312 300 318 V400 H0Z" fill="#545330" />
      <path d="M0 352 C90 340 170 350 300 344 V400 H0Z" fill="#3E4128" />
      {/* cypress trees */}
      <path d="M58 330 c-6 -22 -4 -48 4 -64 c8 16 10 42 4 64z" fill="#2E3020" />
      <path d="M74 336 c-4 -16 -3 -34 3 -46 c6 12 7 30 3 46z" fill="#2E3020" />
    </svg>
  );
}

type VesselKind = "vase" | "mug" | "bowl" | "cup";

/** Ceramic silhouettes for Halden. */
export function Vessel({ kind, color, className }: { kind: VesselKind; color: string; className?: string }) {
  const shade = "rgb(0 0 0 / 0.12)";
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden="true">
      <ellipse cx="50" cy="113" rx={kind === "bowl" ? 36 : 28} ry="4" fill="rgb(0 0 0 / 0.12)" />
      {kind === "vase" ? (
        <>
          <path
            d="M40 8h20v5c0 5-5 8-5 15 0 8 22 18 22 45 0 22-12 40-27 40S23 95 23 73c0-27 22-37 22-45 0-7-5-10-5-15z"
            fill={color}
          />
          <path d="M28 66c14 4 30 4 44 0M26 78c16 4 32 4 48 0M28 90c14 4 30 4 44 0" stroke={shade} strokeWidth="1.4" fill="none" />
          <path d="M62 40c8 6 14 16 15 30" stroke="rgb(255 255 255 / 0.25)" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : null}
      {kind === "mug" ? (
        <>
          <path d="M72 48c12 0 16 8 16 16s-6 16-17 16" stroke={color} strokeWidth="7" fill="none" />
          <path d="M22 36h52v58c0 10-8 18-18 18H40c-10 0-18-8-18-18z" fill={color} />
          <path d="M22 50h52" stroke={shade} strokeWidth="1.4" />
          <path d="M62 44v46" stroke="rgb(255 255 255 / 0.22)" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}
      {kind === "bowl" ? (
        <>
          <path d="M10 62h80c0 26-18 48-40 48S10 88 10 62z" fill={color} />
          <ellipse cx="50" cy="62" rx="40" ry="7" fill={color} />
          <ellipse cx="50" cy="62" rx="35" ry="5" fill={shade} />
          <path d="M70 72c-2 14-10 24-20 28" stroke="rgb(255 255 255 / 0.22)" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : null}
      {kind === "cup" ? (
        <>
          <path d="M28 50h44l-5 52c-1 6-6 10-12 10H45c-6 0-11-4-12-10z" fill={color} />
          <ellipse cx="50" cy="50" rx="22" ry="4" fill={shade} />
          <path d="M62 58l-3 40" stroke="rgb(255 255 255 / 0.22)" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}
    </svg>
  );
}

/** Simple bar chart for Ledgerline. */
export function Bars({
  values,
  color,
  highlight,
  className,
}: {
  values: number[];
  color: string;
  highlight: string;
  className?: string;
}) {
  const max = Math.max(...values);
  const w = 100 / values.length;
  return (
    <svg viewBox="0 0 100 50" preserveAspectRatio="none" className={className} aria-hidden="true">
      {[12.5, 25, 37.5].map((y) => (
        <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgb(255 255 255 / 0.08)" strokeWidth="0.3" />
      ))}
      {values.map((v, i) => {
        const h = (v / max) * 46;
        return (
          <rect
            key={i}
            x={i * w + w * 0.2}
            y={50 - h}
            width={w * 0.6}
            height={h}
            fill={i === values.length - 1 ? highlight : color}
            rx="0.6"
          />
        );
      })}
    </svg>
  );
}

export function Sparkline({ points, stroke, dot, className }: { points: number[]; stroke: string; dot: string; className?: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const step = 100 / (points.length - 1);
  const coords = points.map((p, i) => [i * step, 36 - ((p - min) / (max - min || 1)) * 30 - 3] as const);
  const d = coords.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [lx, ly] = coords[coords.length - 1];
  return (
    <svg viewBox="0 0 100 36" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={`${d} L100 36 L0 36Z`} fill={stroke} opacity="0.08" />
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <circle cx={lx} cy={ly} r="1.8" fill={dot} />
    </svg>
  );
}

/** Text placeholder lines — used sparingly for body copy in mockups. */
export function Lines({ count, color, width = [100, 92, 70], gap = 0.9, height = 0.55 }: { count: number; color: string; width?: number[]; gap?: number; height?: number }) {
  return (
    <div className="flex flex-col" style={{ gap: cq(gap) }}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="block"
          style={{ height: cq(height), width: `${width[i % width.length]}%`, background: color, borderRadius: cq(0.2) }}
        />
      ))}
    </div>
  );
}
