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
    <div className="min-h-svh pt-(--nav-h)" aria-busy="true">
      <div className="shell pb-14 pt-10 md:pb-20 md:pt-16">
        <Link href="/work" className="t-label inline-flex items-center gap-2 text-fg/75 hover:text-fg">
          <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
          All work
        </Link>
        <p className="t-label mt-14 flex items-center gap-3 text-fg-muted md:mt-20">
          <span className="live-dot inline-block size-1.5 rounded-full bg-rgb-g" aria-hidden="true" />
          Loading project
        </p>
        <div className="t-mega mt-5 h-[0.9em] w-[min(70%,9ch)] rounded-[4px] bg-night-2" aria-hidden="true" />
        <div className="mt-10 h-24 max-w-xl rounded-[4px] bg-night-2/60" aria-hidden="true" />
      </div>
      <div className="shell">
        <div className="aspect-[2125/1462] w-full rounded-[4px] bg-night-2/60" aria-hidden="true" />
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
