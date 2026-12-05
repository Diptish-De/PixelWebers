"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

type Row = { project: Project; preview: ReactNode; thumb: ReactNode };

/**
 * Index list of all projects. On precise pointers, a preview of the hovered project
 * floats beside the cursor; on touch, each row shows its own thumbnail.
 */
export function WorkIndex({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotionSafe();
  const rootRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 32 });
  const sy = useSpring(y, { stiffness: 260, damping: 32 });
  const current = rows.find((r) => r.project.slug === active);

  /** Positions the preview at the pointer, relative to the list. `snap` skips the spring. */
  const place = (clientX: number, clientY: number, snap = false) => {
    const root = rootRef.current;
    if (!root) return;
    pointer.current = { x: clientX, y: clientY };
    const rect = root.getBoundingClientRect();
    x.set(clientX - rect.left);
    y.set(clientY - rect.top);
    if (snap) {
      sx.jump(clientX - rect.left);
      sy.jump(clientY - rect.top);
    }
  };

  // The page can scroll under a still cursor (wheel, smooth scroll): keep the preview under it.
  useEffect(() => {
    if (!active) return;
    const onScroll = () => {
      if (pointer.current) place(pointer.current.x, pointer.current.y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  });

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") place(e.clientX, e.clientY);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-t border-line">
        {rows.map(({ project, thumb }) => (
          <li key={project.slug} className="border-b border-line">
            <Link
              href={`/work/${project.slug}`}
              prefetch
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                // Open where the pointer is; only glide between rows once a preview is showing.
                place(e.clientX, e.clientY, active === null);
                setActive(project.slug);
              }}
              onFocus={() => setActive(null)}
              data-cursor="View"
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-4 py-6 md:grid-cols-12 md:gap-x-(--gutter) md:py-9"
            >
              <span className="t-label tabular-nums text-fg-muted md:col-span-1">{project.index}</span>
              {/* Sized to its column (cqi) so the widest name still clears the category at hover width. */}
              <span className="@container min-w-0 md:col-span-5">
                <span className="block font-display text-[clamp(2rem,14cqi,6.2rem)] font-extrabold uppercase leading-[0.86] transition-[font-variation-settings,transform] duration-700 ease-[var(--ease-out-expo)] [font-variation-settings:'wdth'_72] group-hover:translate-x-2 md:group-hover:translate-x-4 md:group-hover:[font-variation-settings:'wdth'_100]">
                  <span className="chroma">{project.name}</span>
                </span>
              </span>
              <span className="grid size-12 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-fg group-hover:bg-fg group-hover:text-bg md:order-last md:col-span-1 md:justify-self-end">
                <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="col-span-3 text-fg-muted md:col-span-3 md:col-start-7">
                {project.category}
              </span>
              <span className="col-span-3 flex flex-wrap gap-1.5 md:col-span-2 md:flex-col md:items-start">
                <span className="tag">{project.status === "concept" ? "Concept project" : "Client project"}</span>
                {project.services.slice(0, 1).map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </span>
              <span className="col-span-3 mt-2 block md:hidden">{thumb}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Floating preview (desktop) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[min(34vw,30rem)] md:block"
        style={{ x: sx, y: sy, translateX: "-30%" }}
      >
        <AnimatePresence>
          {current ? (
            <motion.div
              key={current.project.slug}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, rotate: -3, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, scale: 1, rotate: 0, clipPath: "inset(0% 0 0 0)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-0 -translate-y-1/2 overflow-hidden rounded-[4px] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8),-3px_0_0_0_var(--color-rgb-r),3px_0_0_0_var(--color-rgb-b)]"
            >
              {current.preview}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
