import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { Triad } from "@/components/brand/wordmark";
import { KineticText } from "@/components/motion/kinetic-text";
import { ButtonLink } from "@/components/ui/button-link";
import { ProjectMedia } from "@/components/work/project-media";
import { WorkIndex } from "@/components/work/work-index";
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
        <section className="relative overflow-hidden pt-(--nav-h)">
          <div aria-hidden="true" className="subpixel-field pointer-events-none absolute inset-0 -z-10" />
          <div className="shell pb-16 pt-16 md:pb-24 md:pt-24">
            <p className="t-label enter-fade flex items-center gap-3 text-fg-muted" style={d(100)}>
              <Triad className="text-[0.95rem]" />
              Index · {projects.length} projects
            </p>
            <KineticText
              as="h1"
              className="t-mega mt-10"
              base={66}
              peak={122}
              delay={80}
              lines={["The", { text: "work.", className: "pl-[0.9em] chroma-soft" }]}
            />
            <div className="mt-12 grid gap-8 md:grid-cols-12 md:gap-(--gutter)">
              <p className="t-lead enter-fade text-fg/85 md:col-span-5" style={d(500)}>
                Self-initiated concept projects across hospitality, SaaS, commerce and personal branding. Each one is
                labelled as a concept, explored end to end: strategy, identity, interface and build plan.
              </p>
              <p className="enter-fade text-fg-muted md:col-span-4 md:col-start-9" style={d(600)}>
                Client case studies will be added as projects launch. We will never present fictional work as real
                client results.
              </p>
            </div>
          </div>
        </section>

        <section className="section-y pt-0" aria-label="All projects">
          <div className="shell">
            <WorkIndex
              rows={projects.map((p) => ({
                project: p,
                preview: <ProjectMedia project={p} variant="cover" sizes="34vw" />,
                thumb: <ProjectMedia project={p} variant="cover" sizes="100vw" />,
              }))}
            />
            <div className="mt-24 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <p className="t-h2 max-w-xl">Have a project that should be on this page?</p>
              <ButtonLink href="/#contact">Start a project</ButtonLink>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
