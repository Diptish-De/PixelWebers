import Link from "next/link";
import { ProjectCard } from "@/components/work/project-card";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";

/**
 * An editorial grid that alternates wide covers and tall mobile sets, offset so the eye zig-zags
 * down the page. The pattern repeats every four projects.
 */
const PLACEMENT = [
  { cell: "md:col-span-7", sizes: "(min-width: 768px) 56vw, 100vw" },
  { cell: "md:col-span-4 md:col-start-9 md:mt-[14vw]", sizes: "(min-width: 768px) 32vw, 100vw" },
  { cell: "md:col-span-4 md:col-start-2", sizes: "(min-width: 768px) 32vw, 100vw" },
  { cell: "md:col-span-6 md:col-start-7 md:mt-[10vw]", sizes: "(min-width: 768px) 48vw, 100vw" },
];

export function SelectedWork() {
  return (
    <section id="work" data-nav="work" aria-labelledby="work-title" className="pb-(--section-y)">
      <div className="shell">
        <div className="flex items-baseline justify-between gap-6 border-t border-line pt-5">
          <h2 id="work-title" className="t-h3">
            Selected work
          </h2>
          <p className="t-label hidden text-fg-muted md:block">
            Self-initiated concepts, each labelled as one
          </p>
          <Link href="/work" className="t-label link-static">
            All projects
          </Link>
        </div>

        <ul className="grid-12 mt-10 gap-y-14 md:mt-14 md:gap-y-20">
          {projects.map((p, i) => {
            const place = PLACEMENT[i % PLACEMENT.length];
            return (
              <li key={p.slug} className={cn("col-span-4", place.cell)} data-reveal="up">
                <ProjectCard project={p} sizes={place.sizes} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
