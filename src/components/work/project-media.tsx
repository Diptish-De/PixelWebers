import Image from "next/image";
import type { ComponentType } from "react";
import type { ArtKey, ArtVariant, Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { AurelleCover, AurelleMobile } from "./art/aurelle";
import { HaldenCover, HaldenMobile } from "./art/halden";
import { LedgerlineCover, LedgerlineMobile } from "./art/ledgerline";
import { OddHoursCover, OddHoursMobile } from "./art/oddhours";
import { SystemBoard } from "./art/system-board";

const art: Record<ArtKey, Record<"cover" | "mobile", ComponentType>> = {
  aurelle: { cover: AurelleCover, mobile: AurelleMobile },
  ledgerline: { cover: LedgerlineCover, mobile: LedgerlineMobile },
  halden: { cover: HaldenCover, mobile: HaldenMobile },
  oddhours: { cover: OddHoursCover, mobile: OddHoursMobile },
};

/**
 * Renders a project visual. Real images (project.images) take priority and go through
 * next/image; otherwise the art-directed coded composition is used.
 */
export function ProjectMedia({
  project,
  variant,
  className,
  sizes = "(min-width: 768px) 60vw, 100vw",
  preload,
  fill,
}: {
  project: Project;
  variant: ArtVariant;
  className?: string;
  sizes?: string;
  /** Preload the real cover image (above-the-fold use only). */
  preload?: boolean;
  /** Fill a positioned, sized parent (object-cover) instead of using intrinsic size. */
  fill?: boolean;
}) {
  const real = variant === "system" ? undefined : project.images?.[variant];
  if (real) {
    const alt = real.alt || project.visualAlt[variant];
    if (fill) {
      return <Image src={real.src} alt={alt} fill sizes={sizes} preload={preload} className={cn("object-cover", className)} />;
    }
    return (
      <Image
        src={real.src}
        alt={alt}
        width={real.width}
        height={real.height}
        sizes={sizes}
        preload={preload}
        className={cn("h-auto w-full", className)}
      />
    );
  }

  const label = project.visualAlt[variant];
  if (variant === "system") {
    return (
      <div role="img" aria-label={label} className={className}>
        <SystemBoard project={project} />
      </div>
    );
  }
  const Art = art[project.art][variant];
  return (
    <div role="img" aria-label={label} className={className}>
      <Art />
    </div>
  );
}
