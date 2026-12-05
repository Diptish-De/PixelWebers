import { ProjectMedia } from "@/components/work/project-media";
import { WorkRail, type RailItem } from "@/components/work/work-rail";
import { projects } from "@/data/projects";

/** Server wrapper: renders the media on the server and hands it to the client rail. */
export function SelectedWork() {
  const items: RailItem[] = projects.map((p) => ({
    slug: p.slug,
    index: p.index,
    name: p.name,
    category: p.category,
    summary: p.summary,
    status: p.status,
    services: p.services.slice(0, 3),
    media: <ProjectMedia project={p} variant="cover" fill sizes="(min-width: 1024px) 56vw, 100vw" />,
  }));
  return <WorkRail items={items} />;
}
