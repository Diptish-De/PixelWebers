"use client";

import { useEffect, useRef } from "react";

/** Sent by the enquiry form as it is filled in: how complete each part is, 0 to 1. */
export const PROGRESS_EVENT = "pw:enquiry-progress";
export type EnquiryProgress = [who: number, what: number, story: number];

const ROWS = [8, 10, 12];
const COLORS = ["var(--color-rgb-r)", "var(--color-rgb-g)", "var(--color-rgb-b)"];

/** The wordmark's three bars, lit pixel by pixel as the enquiry takes shape. Decorative. */
export function EnquiryLights() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const onProgress = (e: Event) => {
      (e as CustomEvent<EnquiryProgress>).detail.forEach((value, b) => {
        const cells = ref.current?.querySelectorAll<SVGRectElement>(`[data-bar="${b}"]`) ?? [];
        const lit = Math.round(value * cells.length);
        cells.forEach((c, i) => c.toggleAttribute("data-lit", i < lit));
      });
    };
    window.addEventListener(PROGRESS_EVENT, onProgress);
    return () => window.removeEventListener(PROGRESS_EVENT, onProgress);
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 110 120" className="lights" aria-hidden="true" shapeRendering="crispEdges">
      {ROWS.map((rows, b) =>
        Array.from({ length: rows * 3 }, (_, i) => (
          <rect
            key={`${b}-${i}`}
            data-bar={b}
            x={b * 40 + (i % 3) * 10 + 0.5}
            y={110 - Math.floor(i / 3) * 10 + 0.5}
            width="9"
            height="9"
            style={{ color: COLORS[b], transitionDelay: `${(i % 9) * 22}ms` }}
          />
        )),
      )}
    </svg>
  );
}
