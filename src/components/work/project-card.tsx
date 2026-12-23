import Link from "next/link";
import { ViewTransition } from "react";
import { ProjectMedia } from "@/components/work/project-media";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

/** The project's palette as overlapping dots that fan out on hover. */
export function PaletteDots({ palette, className }: { palette: Project["palette"]; className?: string }) {
  return (
    <span className={cn("flex", className)} aria-hidden="true">
      {palette.map((sw, i) => (
        <span
          key={sw.hex}
          className={cn(
            "size-3.5 rounded-full shadow-[0_0_0_1.5px_var(--bg)] transition-[margin] duration-500 ease-[var(--ease-out-expo)]",
            i > 0 && "-ml-1.5 group-hover:ml-1",
          )}
          style={{ background: sw.hex }}
        />
      ))}
    </span>
  );
}

export function StatusTag({ status }: { status: Project["status"] }) {
  return <span className="tag">{status === "concept" ? "Concept" : "Client project"}</span>;
}

/**
 * A project in the grid: its image on the brand's own colour, then name, category, palette and
 * status. The image travels into the case-study header on navigation (shared view transition).
 */
export function ProjectCard({
  project,
  variant = project.cardVariant,
  sizes,
  preload,
}: {
  project: Project;
  variant?: "cover" | "mobile";
  sizes: string;
  preload?: boolean;
}) {
  const image = project.images?.[variant];
  const ratio = image ? `${image.width} / ${image.height}` : variant === "cover" ? "2125 / 1462" : "1221 / 1528";

  return (
    <Link href={`/work/${project.slug}`} prefetch className="group block">
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
        <div
          className="relative overflow-hidden rounded-[4px]"
          style={{ aspectRatio: ratio, background: project.colors.bg }}
        >
          <ProjectMedia
            project={project}
            variant={variant}
            fill
            sizes={sizes}
            preload={preload}
            className="transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.025]"
          />
        </div>
      </ViewTransition>
      <div className="mt-4 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h3 className="t-h3">{project.name}</h3>
          <p className="mt-0.5 text-[0.9375rem] text-fg-muted">{project.category}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3 pt-1.5">
          <PaletteDots palette={project.palette} className="hidden sm:flex" />
          <StatusTag status={project.status} />
        </div>
      </div>
    </Link>
  );
}
