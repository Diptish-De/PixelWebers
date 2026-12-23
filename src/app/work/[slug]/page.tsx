import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageTransition } from "@/components/motion/page-transition";
import { ProjectDetail } from "@/components/work/project-detail";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const label = project.status === "concept" ? "Concept project" : "Case study";
  return {
    title: `${project.name}: ${project.category}`,
    description: `${label}. ${project.summary}`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.name} | ${label} by PixelWebers`, description: project.summary },
  };
}

/** URL-independent placeholder that mirrors the case-study header, so nothing shifts when it streams in. */
function ProjectDetailFallback() {
  return (
    <div className="min-h-svh" aria-busy="true">
      <div className="shell pb-10 pt-[calc(var(--nav-h)+2rem)] md:pb-14 md:pt-[calc(var(--nav-h)+3rem)]">
        <Link href="/work" className="t-label inline-flex items-center gap-2 text-fg-muted hover:text-fg">
          <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
          All work
        </Link>
        <p className="t-label mt-14 text-fg-muted md:mt-20">Loading project</p>
        <div className="t-h1 mt-3 h-[0.95em] w-[min(70%,7ch)] rounded-[4px] bg-surface" aria-hidden="true" />
        <div className="mt-8 h-20 max-w-xl rounded-[4px] bg-surface" aria-hidden="true" />
      </div>
      <div className="shell">
        <div className="aspect-[2125/1462] w-full rounded-[4px] bg-surface" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <PageTransition />
      <div>
        <Suspense fallback={<ProjectDetailFallback />}>
          <ProjectDetail params={params} />
        </Suspense>
      </div>
    </>
  );
}
