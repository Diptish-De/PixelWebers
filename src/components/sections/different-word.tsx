"use client";

import { useEffect, useRef, useState } from "react";
import { Triad } from "@/components/brand/wordmark";

export type WordVariant = {
  /** Matches a `.dw-<key>` style in globals.css. */
  key: string;
  name: string;
  note: string;
  /** Swatch shown in the caption; null shows the RGB triad. */
  color: string | null;
};

const INTERVAL = 2200;

/**
 * "different.", set in one project's typeface and colour after another, with a small caption
 * naming whose voice it is. Pauses under the pointer, off screen and in background tabs; with
 * reduced motion it stays on the first version. Screen readers get the plain word once.
 */
export function DifferentWord({ variants }: { variants: WordVariant[] }) {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (rootRef.current) io.observe(rootRef.current);
    const id = window.setInterval(() => {
      if (!visible || paused.current || document.hidden) return;
      setIndex((i) => (i + 1) % variants.length);
    }, INTERVAL);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [variants.length]);

  const current = variants[index];

  return (
    <span
      ref={rootRef}
      className="relative inline-block"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <span className="sr-only">different.</span>
      {/* Decorative copies are drawn from data-text (see `.gen-text` in globals.css), so the heading's
          text stays "We make digital feel different." for search engines and copy-paste. */}
      <span className="dw" aria-hidden="true">
        {variants.map((v, i) => (
          <span key={v.key} className={`dw-v dw-${v.key} gen-text`} data-text="different." data-on={i === index || undefined} />
        ))}
      </span>
      <span
        aria-hidden="true"
        className="t-label absolute left-[0.06em] top-full mt-2 flex items-center gap-2 whitespace-nowrap text-fg-muted md:mt-3"
      >
        {current.color ? (
          <span className="inline-block size-2 rounded-[1px]" style={{ background: current.color }} />
        ) : (
          <Triad className="text-[0.85rem]" />
        )}
        <span className="gen-text text-fg" data-text={current.name} />
        <span className="gen-text hidden sm:inline" data-text={current.note} />
      </span>
    </span>
  );
}
