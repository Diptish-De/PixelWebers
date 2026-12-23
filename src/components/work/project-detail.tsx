import type { CSSProperties, ReactNode } from "react";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PaletteDots, StatusTag } from "@/components/work/project-card";
import { ProjectMedia } from "@/components/work/project-media";
import { getNextProject, getProject } from "@/data/projects";

function Label({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="t-label text-fg-muted">
      {children}
    </h2>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 border-t border-line py-3">
      <dt className="text-fg-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The case-study body. Reads the route param inside the page's <Suspense> boundary,
 * so the shared App Shell for /work/[slug] stays URL-independent.
 */
export async function ProjectDetail({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);
  const isConcept = project.status === "concept";
  const cover = project.showcase.find((s) => s.variant === "cover");
  const mobile = project.showcase.find((s) => s.variant === "mobile");
  const system = project.showcase.find((s) => s.variant === "system");

  return (
    <article>
      {/* Header */}
      <header className="shell pb-10 pt-[calc(var(--nav-h)+2rem)] md:pb-14 md:pt-[calc(var(--nav-h)+3rem)]">
        <div className="enter flex items-center justify-between gap-4" style={d(40)}>
          <Link href="/work" className="t-label group inline-flex items-center gap-2 text-fg-muted hover:text-fg">
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
            All work
          </Link>
          <StatusTag status={project.status} />
        </div>

        <p className="t-label enter mt-14 text-fg-muted md:mt-20" style={d(100)}>
          {project.category}
        </p>
        <h1 className="t-h1 enter mt-3" style={d(140)}>
          {project.name}
        </h1>
        <div className="grid-12 mt-8 gap-y-6">
          <p className="t-lead enter col-span-4 md:col-span-7 lg:col-span-6" style={d(220)}>
            {project.summary}
          </p>
          <ul
            className="enter col-span-4 flex flex-wrap content-start gap-1.5 md:col-span-4 md:col-start-9"
            style={d(280)}
            aria-label="Services and technology"
          >
            {[...project.services, ...project.tags].map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Hero visual: the same element as the card it was opened from (shared view transition). */}
      <figure className="shell">
        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <div className="relative aspect-[2125/1462] overflow-hidden rounded-[4px]" style={{ background: project.colors.bg }}>
            <ProjectMedia project={project} variant="cover" fill sizes="(min-width: 1600px) 1488px, 100vw" preload />
          </div>
        </ViewTransition>
        {cover ? (
          <figcaption className="t-label flex items-center justify-between gap-6 pt-4 text-fg-muted">
            <span>{cover.caption}</span>
            {isConcept ? <span className="hidden sm:inline">Concept: fictional brand</span> : null}
          </figcaption>
        ) : null}
      </figure>

      {/* Overview */}
      <section className="shell section-y" aria-labelledby="overview-title">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-7">
            <Label id="overview-title">Overview</Label>
            <p className="t-h3 mt-5" data-reveal="up">
              {project.overview}
            </p>
          </div>
          <dl className="col-span-4 self-end text-[0.9375rem] md:col-span-4 md:col-start-9" data-reveal="up">
            <Meta label="Client">{isConcept ? "Concept: fictional brand, self-initiated" : project.name}</Meta>
            <Meta label="Services">{project.services.join(", ")}</Meta>
            <Meta label="Technology">{project.tags.join(", ")}</Meta>
            <Meta label="Palette">
              <span className="flex items-center gap-3">
                <PaletteDots palette={project.palette} />
                <span className="text-fg-muted">{project.palette.map((p) => p.name).join(", ")}</span>
              </span>
            </Meta>
          </dl>
        </div>

        <div className="mt-16 grid gap-x-(--gutter) gap-y-12 md:mt-24 md:grid-cols-2">
          {[
            { title: "The challenge", body: project.challenge },
            { title: "Creative approach", body: project.approach },
          ].map((b) => (
            <div key={b.title} className="border-t border-line pt-5" data-reveal="up">
              <h3 className="t-label text-fg-muted">{b.title}</h3>
              <p className="t-lead mt-4">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcase: the mobile set beside the decisions, then the identity board */}
      <section className="shell pb-(--section-y)" aria-labelledby="showcase-title">
        <h2 id="showcase-title" className="sr-only">
          Visual showcase
        </h2>
        <div className="grid-12 gap-y-14">
          {mobile ? (
            <figure className="col-span-4 md:col-span-7">
              <div className="overflow-hidden rounded-[4px]" data-reveal="up">
                <ProjectMedia project={project} variant="mobile" sizes="(min-width: 768px) 58vw, 100vw" />
              </div>
              <figcaption className="t-label mt-3 text-fg-muted">{mobile.caption}</figcaption>
            </figure>
          ) : null}
          <div className="col-span-4 md:col-span-4 md:col-start-9">
            <h3 className="t-h3">Design decisions</h3>
            <ol className="mt-6">
              {project.decisions.map((dec, i) => (
                <li
                  key={dec.title}
                  className="border-t border-line py-5"
                  data-reveal="up"
                  style={{ "--reveal-delay": `${i * 60}ms` } as CSSProperties}
                >
                  <p className="flex gap-3 font-medium">
                    <span className="t-label pt-0.5 tabular-nums text-fg-muted">0{i + 1}</span>
                    {dec.title}
                  </p>
                  <p className="mt-2 text-[0.9375rem] text-fg-muted">{dec.body}</p>
                </li>
              ))}
            </ol>
          </div>
          {system ? (
            <figure className="col-span-4 md:col-span-12">
              <div className="overflow-hidden rounded-[4px]" data-reveal="up">
                <ProjectMedia project={project} variant="system" />
              </div>
              <figcaption className="t-label mt-3 text-fg-muted">{system.caption}</figcaption>
            </figure>
          ) : null}
          {/* Real project imagery (project.images.gallery) follows the compositions. */}
          {project.images?.gallery?.map((img) => (
            <figure key={img.src} className="col-span-4 md:col-span-12">
              <div className="overflow-hidden rounded-[4px]" data-reveal="up">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1600px) 1488px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              {img.caption ? <figcaption className="t-label mt-3 text-fg-muted">{img.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      </section>

      {/* Development */}
      <section className="shell section-y border-t border-line" aria-labelledby="dev-title">
        <div className="grid-12 gap-y-6">
          <div className="col-span-4 md:col-span-4">
            <Label id="dev-title">Development approach</Label>
          </div>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <p className="t-h3" data-reveal="up">
              {project.development}
            </p>
            {isConcept ? (
              <p className="mt-10 border-t border-line pt-5 text-[0.9375rem] text-fg-muted">
                <span className="text-fg">This is a concept project.</span> {project.name} is a fictional brand created by
                PixelWebers as a self-initiated exploration. It is not client work, and no results or business outcomes are
                implied.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* Next project */}
      <nav aria-label="Next project" className="shell">
        <Link
          href={`/work/${next.slug}`}
          prefetch
          className="group grid items-end gap-8 border-t border-line py-14 md:grid-cols-12 md:gap-(--gutter) md:py-20"
        >
          <div className="md:col-span-6">
            <p className="t-label text-fg-muted">Next project</p>
            <p className="t-h1 mt-3">{next.name}</p>
            <p className="mt-4 flex items-center gap-2 text-fg-muted">
              {next.category}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
            </p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <ViewTransition name={`project-${next.slug}`} share="morph" default="none">
              <div className="relative aspect-[2125/1462] overflow-hidden rounded-[4px]" style={{ background: next.colors.bg }}>
                <ProjectMedia
                  project={next}
                  variant="cover"
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.025]"
                />
              </div>
            </ViewTransition>
          </div>
        </Link>
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line py-12 md:flex-row md:items-center">
          <p className="t-h3">Like how we think? Let&apos;s build yours for real.</p>
          <ButtonLink href="/#contact">Start a project</ButtonLink>
        </div>
      </nav>
    </article>
  );
}
