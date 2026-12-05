"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Line = string | { text: string; className?: string };

type Props = {
  lines: Line[];
  as?: ElementType;
  id?: string;
  className?: string;
  /** Resting width (Archivo `wdth`, 62–125). */
  base?: number;
  /** Width at the cursor. */
  peak?: number;
  /** Cursor influence radius as a fraction of the viewport width. */
  radius?: number;
  /** Delay before the first line rises, in ms. */
  delay?: number;
  /** Letters rise in on mount (hero), when scrolled into view, or not at all. */
  entrance?: "mount" | "reveal" | "none";
  /** Extra content after the last letter (e.g. the triad), kept out of the accessible name. */
  after?: ReactNode;
};

/**
 * Display type that reacts to the cursor: letters near the pointer stretch along Archivo's width
 * axis and relax as it moves away. Letters rise in on mount. Screen readers get one plain string;
 * the per-letter spans are presentational. Static for touch and reduced motion.
 */
export function KineticText({
  lines,
  as: Tag = "h2",
  id,
  className,
  base = 68,
  peak = 118,
  radius = 0.22,
  delay = 0,
  entrance = "mount",
  after,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const normalized = lines.map((l) => (typeof l === "string" ? { text: l } : l));
  const label = normalized.map((l) => l.text).join(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const letters = Array.from(el.querySelectorAll<HTMLElement>(".k-letter"));
    let inView = false;
    let raf = 0;
    let px = -9999;
    let py = -9999;
    let active = false;

    const apply = () => {
      raf = 0;
      const r = window.innerWidth * radius;
      // Read every position first, then write, to avoid layout thrash.
      const rects = letters.map((l) => l.getBoundingClientRect());
      const range = peak - base;
      for (let i = 0; i < letters.length; i++) {
        const b = rects[i];
        const dx = px - (b.left + b.width / 2);
        const dy = (py - (b.top + b.height / 2)) * 1.6;
        const d = Math.sqrt(dx * dx + dy * dy);
        const f = Math.max(0, 1 - d / r);
        const w = base + range * f * f * (3 - 2 * f);
        letters[i].style.setProperty("--w", w.toFixed(1));
      }
    };
    const relax = () => {
      for (const l of letters) l.style.removeProperty("--w");
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!inView) return;
      active = true;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (active) relax();
      active = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) onLeave();
    });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [base, peak, radius]);

  // Running letter index across lines (spaces excluded) for the stagger.
  const starts = normalized.reduce<number[]>((acc, line, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + normalized[i - 1].text.replace(/ /g, "").length);
    return acc;
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={entrance === "reveal" ? "kinetic" : undefined}
      className={cn(entrance === "none" && "k-static", className)}
      style={{ "--k-base": base } as CSSProperties}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="block">
        {normalized.map((line, lineIndex) => (
          <span
            key={lineIndex}
            className={cn("k-line", line.className)}
            style={{ "--line-delay": `${delay + lineIndex * 110}ms` } as CSSProperties}
          >
            {Array.from(line.text).map((ch, i) =>
              ch === " " ? (
                " "
              ) : (
                <span
                  key={i}
                  className="k-letter"
                  style={{ "--li": starts[lineIndex] + line.text.slice(0, i).replace(/ /g, "").length } as CSSProperties}
                >
                  {ch}
                </span>
              ),
            )}
            {lineIndex === normalized.length - 1 ? after : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
