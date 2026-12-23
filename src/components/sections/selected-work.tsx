import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { StatusTag } from "@/components/work/project-card";
import { ProjectMedia } from "@/components/work/project-media";
import { projects } from "@/data/projects";

/**
 * Each project is a full screen of its own world (the hero's palettes, via `data-world`), and the
 * next one slides up over it like a stack of posters. Plain `position: sticky`, no scroll scripts.
 */
export function SelectedWork() {
  return (
    <section id="work" data-nav="work" aria-labelledby="work-title">
      <div className="shell flex items-baseline justify-between gap-6 pb-8 pt-5">
        <h2 id="work-title" className="t-h3">
          Selected work
        </h2>
        <p className="t-label hidden text-fg-muted md:block">Self-initiated concepts, each labelled as one</p>
        <Link href="/work" className="t-label link-static">
          All projects
        </Link>
      </div>

      <ul className="work-stack">
        {projects.map((p, i) => (
          <li key={p.slug} data-world={p.art} className="work-panel" style={{ "--i": i } as CSSProperties}>
            <Link href={`/work/${p.slug}`} prefetch className="group grid h-full md:grid-cols-[5fr_7fr]">
              <div className="flex flex-col justify-between gap-6 px-(--pad-x) pb-6 pt-[calc(var(--nav-h)+0.75rem)] md:pb-12 md:pr-0 md:pt-[calc(var(--nav-h)+1.5rem)]">
                <div className="flex items-center gap-3">
                  <StatusTag status={p.status} />
                  <span className="t-label text-fg-muted">{p.category}</span>
                </div>
                <div>
                  <h3 className="work-name">
                    <span className={`dw-${p.art}`}>{p.name}</span>
                  </h3>
                  <p className="mt-4 max-w-[36ch] text-[1.0625rem] leading-relaxed md:mt-6 md:text-[1.1875rem]">{p.summary}</p>
                  <p className="t-label mt-4 text-fg-muted md:mt-6">{p.services.join(" · ")}</p>
                </div>
                <span className="t-label inline-flex items-center gap-2 text-[0.9375rem]">
                  <span className="link-static">See how we made it</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </div>
              <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
                <div className="relative min-h-0 overflow-hidden">
                  <ProjectMedia
                    project={p}
                    variant="cover"
                    fill
                    sizes="(min-width: 768px) 75vw, 130vw"
                    className="object-left-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                </div>
              </ViewTransition>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
