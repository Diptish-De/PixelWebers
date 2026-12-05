"use client";

import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DistortImage } from "@/components/motion/distort-image";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionLabel } from "@/components/ui/section-label";
import { cn } from "@/lib/cn";

export type RailItem = {
  slug: string;
  index: string;
  name: string;
  category: string;
  summary: string;
  status: "concept" | "client";
  services: string[];
  media: ReactNode;
};

/**
 * Selected work. On large screens the section pins and the projects travel sideways as you
 * scroll down (a horizontal rail driven by vertical scroll). On smaller screens and with
 * reduced motion it is a plain vertical list. Covers bend under the cursor (DistortImage) and
 * morph into the case-study header on navigation (shared view transition).
 */
export function WorkRail({ items }: { items: RailItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem) and (min-height: 36rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPinned(wide.matches && !reduce.matches);
    update();
    wide.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!pinned || !track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(items.length - 1, Math.max(0, Math.floor(v * 1.12 * items.length - 0.35)));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section
      ref={sectionRef}
      id="work"
      data-nav="work"
      aria-labelledby="work-title"
      className="relative"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={cn(pinned ? "sticky top-0 flex h-svh flex-col overflow-hidden" : "section-y")}>
        <div className={cn("shell flex items-center justify-between gap-6", pinned && "pt-[calc(var(--nav-h)+1rem)]")}>
          <SectionLabel index="02">Selected work</SectionLabel>
          <div className="t-label flex items-center gap-4 text-fg-muted" aria-hidden={!pinned}>
            {pinned ? (
              <>
                <span className="tabular-nums text-fg">
                  {String(active + 1).padStart(2, "0")}
                </span>
                <span className="relative block h-px w-24 overflow-hidden bg-line">
                  <motion.span className="absolute inset-0 origin-left bg-fg" style={{ scaleX: scrollYProgress }} />
                </span>
                <span className="tabular-nums">{String(items.length).padStart(2, "0")}</span>
              </>
            ) : (
              <span>{items.length} projects</span>
            )}
          </div>
        </div>

        <motion.ul
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={cn(
            pinned
              ? "flex w-max flex-1 items-center gap-[5vw] px-(--pad-x) pb-8"
              : "shell mt-12 flex flex-col gap-20 md:mt-16 md:gap-28",
          )}
        >
          {/* Intro panel */}
          <li className={cn(pinned ? "w-[min(30vw,30rem)] shrink-0" : "")}>
            <h2 id="work-title" className="t-display" data-reveal="up">
              Selected
              <br />
              <span className="t-wide chroma-soft text-[0.62em]">work</span>
            </h2>
            <p className="mt-8 max-w-[38ch] text-fg-muted" data-reveal="up">
              Concept projects that show how we think across brand, product and commerce. Each one is labelled
              as a concept, because it is one.
            </p>
            {pinned ? (
              <p className="t-label mt-10 flex items-center gap-3 text-fg-muted">
                <span className="inline-block h-px w-10 bg-current" aria-hidden="true" /> Keep scrolling
              </p>
            ) : null}
          </li>

          {items.map((item) => (
            <li key={item.slug} className={cn(pinned ? "shrink-0" : "")}>
              <Link
                href={`/work/${item.slug}`}
                prefetch
                data-cursor="View"
                className={cn("group block", pinned && "w-[min(56vw,calc((100svh-19rem)*1.45))]")}
              >
                <div className="t-label flex items-center justify-between gap-4 text-fg-muted">
                  <span className="tabular-nums">{item.index}</span>
                  <span className="truncate">{item.category}</span>
                </div>
                <ViewTransition name={`project-${item.slug}`} share="morph" default="none">
                  <div className="relative mt-3 aspect-[2125/1462] overflow-hidden bg-night-2" data-reveal={pinned ? undefined : "clip"}>
                    <DistortImage className="absolute inset-0">{item.media}</DistortImage>
                    <span className="tag absolute left-3 top-3 bg-void/70 text-bone backdrop-blur-md md:left-4 md:top-4">
                      {item.status === "concept" ? "Concept project" : "Client project"}
                    </span>
                  </div>
                </ViewTransition>
                {/* Title sized to the panel (cqi): panels narrow with viewport height, names must still fit wide. */}
                <div className="@container mt-4 flex items-end justify-between gap-6">
                  <h3 className="rail-title min-w-0 font-display text-[clamp(2.2rem,10.5cqi,5.6rem)] font-extrabold uppercase leading-[0.85]">
                    <span className="chroma">{item.name}</span>
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mb-1 grid size-12 shrink-0 place-items-center rounded-full border border-line transition-[background-color,color,border-color] duration-500 group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
                  >
                    <ArrowUpRight className="size-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45" strokeWidth={1.5} />
                  </span>
                </div>
                <p className={cn("mt-3 max-w-[52ch] text-fg-muted", pinned && "sr-only")}>{item.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Services">
                  {item.services.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}

          {/* End panel */}
          <li className={cn(pinned ? "w-[min(34vw,32rem)] shrink-0" : "border-t border-line pt-12")}>
            <p className="t-label text-fg-muted">That&apos;s the selection</p>
            <p className="t-h2 mt-5">
              Every project, the thinking behind it, and how we&apos;d build it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/work">All projects</ButtonLink>
              <ButtonLink href="/#contact" variant="ghost">
                Start yours
              </ButtonLink>
            </div>
          </li>
        </motion.ul>
      </div>
    </section>
  );
}
