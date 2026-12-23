import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { ButtonLink } from "@/components/ui/button-link";
import { ProjectCard } from "@/components/work/project-card";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Concept projects by PixelWebers: hospitality, SaaS, e-commerce and personal brand explorations showing how we design and build.",
  alternates: { canonical: "/work" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function WorkPage() {
  return (
    <>
      <PageTransition />
      <div>
        <section className="shell pb-14 pt-[calc(var(--nav-h)+clamp(3.5rem,10vh,7rem))] md:pb-20">
          <h1 className="t-h1 enter" style={d(60)}>
            Work
          </h1>
          <div className="grid-12 mt-8 gap-y-5">
            <p className="t-lead enter col-span-4 md:col-span-6" style={d(160)}>
              Self-initiated concept projects across hospitality, SaaS, commerce and personal branding, each explored end
              to end: strategy, identity, interface and build plan.
            </p>
            <p className="enter col-span-4 text-fg-muted md:col-span-4 md:col-start-9" style={d(240)}>
              Client case studies will be added as projects launch. We will never present fictional work as real client
              results.
            </p>
          </div>
        </section>

        <section className="shell pb-(--section-y)" aria-label="All projects">
          <ul className="grid gap-x-(--gutter) gap-y-14 md:grid-cols-2 md:gap-y-20">
            {projects.map((p, i) => (
              <li key={p.slug} data-reveal="up" style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as CSSProperties}>
                <ProjectCard project={p} variant="cover" sizes="(min-width: 768px) 48vw, 100vw" preload={i < 2} />
              </li>
            ))}
          </ul>
          <div className="mt-24 flex flex-col items-start gap-6 border-t border-line pt-10 md:flex-row md:items-center md:justify-between">
            <p className="t-h3 max-w-xl">Have a project that should be on this page?</p>
            <ButtonLink href="/#contact">Start a project</ButtonLink>
          </div>
        </section>
      </div>
    </>
  );
}
