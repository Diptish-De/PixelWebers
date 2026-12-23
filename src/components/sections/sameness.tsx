import type { CSSProperties } from "react";

/** The page everyone has: a header, a stock photo, three boxes. */
function Same() {
  return (
    <svg viewBox="0 0 80 56" className="same-face">
      <rect width="80" height="56" fill="#dedbd3" />
      <path d="M6 5h12v2H6zM52 5h6v2h-6zM61 5h6v2h-6zM70 5h5v2h-5z" fill="#b5b2a9" />
      <rect x="6" y="11" width="68" height="22" fill="#cbc8bf" />
      <path d="M22 33l12-13 9 9 5-5 9 9z" fill="#b5b2a9" />
      <circle cx="54" cy="17" r="2.5" fill="#b5b2a9" />
      <path d="M6 37h20v13H6zM30 37h20v13H30zM54 37h20v13H54z" fill="#cbc8bf" />
    </svg>
  );
}

const DIFFERENT = [
  <svg key="a" viewBox="0 0 80 56" className="same-face same-back">
    <rect width="80" height="56" fill="#3e4128" />
    <path d="M42 56V28a15 15 0 0 1 30 0v28z" fill="#e89c71" />
    <circle cx="60" cy="33" r="6" fill="#f8e2c3" />
    <path d="M42 42c10-5 18 3 30-2v16H42z" fill="#c0623a" />
    <path d="M8 24h24v4H8zM8 32h16v4H8z" fill="#efe3d0" />
  </svg>,
  <svg key="l" viewBox="0 0 80 56" className="same-face same-back">
    <rect width="80" height="56" fill="#2c3cf0" />
    <path d="M8 56V44h10v12zM21 56V36h10v20zM34 56V40h10v16zM47 56V24h10v32z" fill="#7f89fb" />
    <path d="M60 56V9h12v47z" fill="#9df0c8" />
  </svg>,
  <svg key="h" viewBox="0 0 80 56" className="same-face same-back">
    <rect width="80" height="56" fill="#d9a48f" />
    <path d="M35 8h10v3c0 3-3 4-3 7 0 4 12 9 12 20 0 9-6 14-14 14s-14-5-14-14c0-11 12-16 12-20 0-3-3-4-3-7z" fill="#46532f" />
  </svg>,
  <svg key="o" viewBox="0 0 80 56" className="same-face same-back">
    <rect width="80" height="56" fill="#ff5a3c" />
    <circle cx="28" cy="22" r="9" fill="#f4ede1" />
    <circle cx="30" cy="24" r="4" fill="#141414" />
    <path d="M44 13h18v18H44z" fill="#f4ede1" />
    <path d="M51 19h8v8h-8z" fill="#141414" />
    <path d="M24 39c8 9 24 9 32 0" fill="none" stroke="#141414" strokeWidth="4" />
  </svg>,
  <svg key="p" viewBox="0 0 80 56" className="same-face same-back" shapeRendering="crispEdges">
    <rect width="80" height="56" fill="#141413" />
    <path d="M18 24h12v24H18zM18 16h4v4h-4z" fill="#ff3b30" />
    <path d="M34 20h12v28H34zM42 12h4v4h-4z" fill="#2ee59d" />
    <path d="M50 12h12v36H50zM54 6h4v4h-4z" fill="#3d6bff" />
  </svg>,
];

/** Tiles that turn by themselves once the wall is seen; the rest turn under the pointer. */
const TURNED = new Map([
  [2, 0], [5, 4], [9, 3], [12, 1], [15, 2], [19, 0], [22, 3], [24, 2], [27, 4], [30, 1],
]);

/** "Too much of the web looks the same", as a picture. Decorative. */
export function Sameness() {
  return (
    <div className="same" data-reveal="fade" aria-hidden="true">
      {Array.from({ length: 32 }, (_, i) => {
        const pick = TURNED.get(i);
        return (
          <div key={i} className="same-tile" data-turned={pick !== undefined || undefined} style={{ "--i": (i % 8) + Math.floor(i / 8) } as CSSProperties}>
            <div className="same-card">
              <Same />
              {DIFFERENT[pick ?? (i * 3) % DIFFERENT.length]}
            </div>
          </div>
        );
      })}
    </div>
  );
}
