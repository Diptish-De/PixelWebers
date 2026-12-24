"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ViewTransition, useRef, useState } from "react";
import { StatusTag } from "@/components/work/project-card";
import { ProjectMedia } from "@/components/work/project-media";
import type { Project } from "@/data/projects";

/**
 * The projects in one screen. On wide screens they stand side by side: one open, the rest as strips
 * of their own colour that open on hover, click or the arrows. On phones they are a row to swipe.
 */
export function WorkSlider({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLUListElement>(null);

  function goTo(i: number) {
    const next = (i + projects.length) % projects.length;
    setActive(next);
    const el = track.current;
    if (el && el.scrollWidth > el.clientWidth + 1) {
      const item = el.children[next] as HTMLElement;
      el.scrollTo({ left: item.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: "smooth" });
    }
  }

  /** Phones: keep the counter on the card nearest the left edge. */
  function onScroll() {
    const el = track.current;
    if (!el || el.scrollWidth <= el.clientWidth + 1) return;
    const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setActive(atEnd ? projects.length - 1 : Math.round(el.scrollLeft / step));
  }

  return (
    <div className="work-slider">
      <ul ref={track} className="work-track" onScroll={onScroll}>
        {projects.map((p, i) => {
          const open = i === active;
          return (
            <li
              key={p.slug}
              data-world={p.art}
              data-open={open || undefined}
              className="work-slide"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(i);
              }}
            >
              <button type="button" className="work-strip" onClick={() => goTo(i)} aria-label={`Show ${p.name}`}>
                <span className={`dw-${p.art}`}>{p.name}</span>
              </button>
              <Link href={`/work/${p.slug}`} prefetch className="work-open group">
                <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
                  <div className="relative min-h-0 flex-1 overflow-hidden">
                    <ProjectMedia
                      project={p}
                      variant="cover"
                      fill
                      sizes="(min-width: 768px) 70vw, 86vw"
                      className="object-left-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                    />
                  </div>
                </ViewTransition>
                <div className="work-copy">
                  <div>
                    <h3 className="work-name">
                      <span className={`dw-${p.art}`}>{p.name}</span>
                    </h3>
                    <p className="mt-2 flex items-center gap-3">
                      <StatusTag status={p.status} />
                      <span className="t-label text-fg-muted">{p.category}</span>
                    </p>
                  </div>
                  <div className="max-w-[36ch] text-[0.9375rem] leading-normal">
                    <p>{p.summary}</p>
                    <p className="mt-2 inline-flex items-center gap-2 font-medium">
                      <span className="link-static">See how we made it</span>
                      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="shell mt-4 flex items-center justify-between">
        <p className="t-label tabular-nums" aria-live="polite">
          <span className="sr-only">Project </span>
          {active + 1} <span className="text-fg-muted">of {projects.length}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" className="work-arrow" aria-label="Previous project" onClick={() => goTo(active - 1)}>
            <ArrowLeft className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button type="button" className="work-arrow" aria-label="Next project" onClick={() => goTo(active + 1)}>
            <ArrowRight className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
