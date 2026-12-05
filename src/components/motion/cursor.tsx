"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a[href], button:not(:disabled), [role='button'], label, summary, select";
const TEXT_ENTRY = "input:not([type='checkbox']):not([type='radio']), textarea";

/**
 * A two-part cursor for precise pointers: a dot that tracks exactly and a ring that trails.
 * Links swell the ring; elements with `data-cursor="View"` turn it into a label.
 * Inverts against whatever is beneath it (mix-blend difference). Off for touch and reduced motion,
 * where the system cursor is left alone.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const text = textRef.current;
    if (!root || !dot || !ring || !text) return;

    document.documentElement.classList.add("has-cursor");
    const pos = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let raf = 0;
    let visible = false;
    let label = "";

    const loop = () => {
      trail.x += (pos.x - trail.x) * 0.2;
      trail.y += (pos.y - trail.y) * 0.2;
      // Position with `translate`: it applies outside `scale`, so resizing never moves the ring.
      dot.style.translate = `${pos.x}px ${pos.y}px`;
      ring.style.translate = `${trail.x}px ${trail.y}px`;
      text.style.translate = `${trail.x}px ${trail.y}px`;
      raf = Math.abs(pos.x - trail.x) + Math.abs(pos.y - trail.y) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const setState = (target: Element | null) => {
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const next = labelled?.dataset.cursor ?? "";
      root.classList.toggle("is-label", Boolean(next));
      if (next && next !== label) text.textContent = next;
      label = next;
      root.classList.toggle("is-link", !next && Boolean(target?.closest(INTERACTIVE)));
      root.classList.toggle("is-text", Boolean(target?.closest(TEXT_ENTRY)));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        trail.x = pos.x;
        trail.y = pos.y;
        root.classList.remove("is-hidden");
      }
      kick();
    };
    const onOver = (e: PointerEvent) => setState(e.target as Element);
    const onLeave = () => {
      visible = false;
      root.classList.add("is-hidden");
    };
    const onDown = () => root.classList.add("is-down");
    const onUp = () => root.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="cursor is-hidden" aria-hidden="true">
      {/* Position is the `translate` property; size changes use `scale`. */}
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
      <span ref={textRef} className="cursor-text" />
    </div>
  );
}
