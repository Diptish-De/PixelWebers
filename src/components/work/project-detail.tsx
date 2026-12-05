import type { CSSProperties, ReactNode } from "react";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Triad } from "@/components/brand/wordmark";
import { DistortImage } from "@/components/motion/distort-image";
import { KineticText } from "@/components/motion/kinetic-text";
import { ButtonLink } from "@/components/ui/button-link";
import { ProjectMedia } from "@/components/work/project-media";
import { getNextProject, getProject, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";

export function StatusBadge({ status, className }: { status: Project["status"]; className?: string }) {
  return (
    <span className={cn("tag gap-2 text-fg", className)}>
      <span className="inline-block size-1.5 rounded-full bg-rgb-g" aria-hidden="true" />
      {status === "concept" ? "Concept project" : "Client project"}
    </span>
  );
}

function Label({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="t-label flex items-center gap-3">
      <Triad className="text-[0.95rem]" />
      {children}
    </h2>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-4">
      <dt className="t-label text-fg-muted">{label}</dt>
      <dd className="mt-1.5">{children}</dd>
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
  const gallery = project.showcase.filter((s) => s.variant !== "cover");

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden pt-(--nav-h)">
        <div className="shell pb-12 pt-10 md:pb-16 md:pt-14">
          <div className="enter-fade flex flex-wrap items-center justify-between gap-4" style={d(80)}>
            <Link href="/work" className="t-label group inline-flex items-center gap-2 text-fg/75 hover:text-fg">
              <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.75} aria-hidden="true" />
              All work
            </Link>
            <StatusBadge status={project.status} />
          </div>

          <p className="t-label enter-fade mt-14 flex gap-3 text-fg-muted md:mt-20" style={d(160)}>
            <span className="tabular-nums">{project.index}</span>
            {project.category}
          </p>
          <KineticText as="h1" className="t-mega mt-5" base={66} peak={122} delay={60} lines={[project.name]} />
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-(--gutter)">
            <p className="t-lead enter-fade text-fg/85 md:col-span-6" style={d(450)}>
              {project.summary}
            </p>
            <ul
              className="enter-fade flex flex-wrap content-start gap-1.5 md:col-span-4 md:col-start-9"
              style={d(550)}
              aria-label="Services and technology"
            >
              {[...project.services, ...project.tags].map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* Hero visual: the same element as the card it was opened from (shared view transition). */}
      <figure>
        <div className="shell">
          <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
            <div className="relative aspect-[2125/1462] overflow-hidden rounded-[4px] bg-night-2">
              <DistortImage className="absolute inset-0">
                <ProjectMedia project={project} variant="cover" fill sizes="(min-width: 1720px) 1608px, 100vw" preload />
              </DistortImage>
            </div>
          </ViewTransition>
          {cover ? (
            <figcaption className="t-label flex items-center justify-between gap-6 py-5 text-fg-muted">
              <span>{cover.caption}</span>
              {isConcept ? <span className="hidden sm:inline">Concept: fictional brand</span> : null}
            </figcaption>
          ) : null}
        </div>
      </figure>

      {/* Overview: the page's one light section */}
      <section className="theme-light section-y mt-16 md:mt-24" aria-labelledby="overview-title">
        <div className="shell grid-shell gap-y-12">
          <div className="col-span-4 md:col-span-7">
            <Label id="overview-title">Overview</Label>
            <p className="t-h3 mt-8 text-balance" data-reveal="up">
              {project.overview}
            </p>
          </div>
          <dl className="col-span-4 self-end text-[0.9375rem] md:col-span-4 md:col-start-9" data-reveal="up">
            <Meta label="Client">{isConcept ? "Concept: fictional brand, self-initiated" : project.name}</Meta>
            <Meta label="Category">{project.category}</Meta>
            <Meta label="Services">{project.services.join(", ")}</Meta>
            <Meta label="Technology">{project.tags.join(", ")}</Meta>
          </dl>
        </div>

        {/* Challenge / approach */}
        <div className="shell mt-20 grid gap-x-(--gutter) gap-y-14 md:mt-32 md:grid-cols-12">
          {[
            { k: "01", title: "The challenge", body: project.challenge },
            { k: "02", title: "Creative approach", body: project.approach },
          ].map((b, i) => (
            <div
              key={b.k}
              className={i === 0 ? "border-t border-line pt-6 md:col-span-5" : "border-t border-line pt-6 md:col-span-5 md:col-start-8 md:mt-24"}
              data-reveal="up"
            >
              <p className="t-label flex gap-3 text-fg-muted">
                <span className="tabular-nums">{b.k}</span>
                {b.title}
              </p>
              <p className="t-lead mt-6">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcase */}
      <section className="section-y" aria-labelledby="showcase-title">
        <div className="shell">
          <Label id="showcase-title">Visual showcase</Label>
          <div className="mt-12 grid gap-x-(--gutter) gap-y-16 md:grid-cols-12">
            {gallery.map((g, i) => (
              <figure key={g.variant} className={g.variant === "mobile" ? "md:col-span-7" : "md:col-span-12"}>
                <div className="overflow-hidden rounded-[4px]" data-reveal="clip">
                  <ProjectMedia
                    project={project}
                    variant={g.variant}
                    sizes={g.variant === "mobile" ? "(min-width: 768px) 58vw, 100vw" : "100vw"}
                  />
                </div>
                <figcaption className="t-label mt-4 flex gap-3 text-fg-muted">
                  <span className="shrink-0 tabular-nums">Fig. 0{i + 2}</span>
                  {g.caption}
                </figcaption>
              </figure>
            ))}
            {/* Real project imagery (project.images.gallery) follows the compositions. */}
            {project.images?.gallery?.map((img, j) => (
              <figure key={img.src} className="md:col-span-12">
                <div className="overflow-hidden rounded-[4px]" data-reveal="clip">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1720px) 1608px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                {img.caption ? (
                  <figcaption className="t-label mt-4 flex gap-3 text-fg-muted">
                    <span className="shrink-0 tabular-nums">Fig. {String(gallery.length + j + 2).padStart(2, "0")}</span>
                    {img.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
            {/* Design decisions sit beside the tall mobile composition */}
            <div className="md:col-span-4 md:col-start-9 md:row-start-1">
              <h3 className="t-h2" data-reveal="up">
                Design <span className="t-wide">decisions</span>
              </h3>
              <ol className="mt-10">
                {project.decisions.map((dec, i) => (
                  <li
                    key={dec.title}
                    className="border-t border-line py-6"
                    data-reveal="up"
                    style={{ "--reveal-delay": `${i * 60}ms` } as CSSProperties}
                  >
                    <p className="t-label tabular-nums text-fg-muted">0{i + 1}</p>
                    <h4 className="t-h3 mt-3">{dec.title}</h4>
                    <p className="mt-3 text-fg-muted">{dec.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Development */}
      <section className="section-y border-t border-line" aria-labelledby="dev-title">
        <div className="shell grid-shell gap-y-10">
          <div className="col-span-4 md:col-span-4">
            <Label id="dev-title">Development approach</Label>
          </div>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <p className="t-h3" data-reveal="up">
              {project.development}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technology">
              {project.tags.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
            {isConcept ? (
              <p className="mt-14 border-t border-line pt-6 text-[0.9375rem] text-fg-muted">
                <span className="text-fg">This is a concept project.</span> {project.name} is a fictional brand created by
                PixelWebers as a self-initiated exploration. It is not client work, and no results or business outcomes are
                implied.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* Next project */}
      <nav aria-label="Next project">
        <div className="shell">
          <Link
            href={`/work/${next.slug}`}
            prefetch
            className="group grid gap-10 border-t border-line py-16 md:grid-cols-12 md:gap-(--gutter) md:py-24"
            data-cursor="Next"
          >
            {/* Sized to its column (cqi) so a ten-letter name still fits at the hover width. */}
            <div className="@container min-w-0 md:col-span-7">
              <p className="t-label text-fg-muted">Next project</p>
              <p className="mt-6 font-display text-[clamp(2.75rem,13cqi,10rem)] font-extrabold uppercase leading-[0.82] transition-[font-variation-settings] duration-700 ease-[var(--ease-out-expo)] [font-variation-settings:'wdth'_68] group-hover:[font-variation-settings:'wdth'_104]">
                <span className="chroma">{next.name}</span>
              </p>
              <p className="mt-6 flex items-center gap-3 text-fg-muted">
                {next.category}
                <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} aria-hidden="true" />
              </p>
            </div>
            <div className="md:col-span-5">
              <ViewTransition name={`project-${next.slug}`} share="morph" default="none">
                <div className="relative aspect-[2125/1462] overflow-hidden rounded-[4px] bg-night-2">
                  <DistortImage className="absolute inset-0">
                    <ProjectMedia project={next} variant="cover" fill sizes="(min-width: 768px) 40vw, 100vw" />
                  </DistortImage>
                </div>
              </ViewTransition>
            </div>
          </Link>
          <div className="flex flex-col items-start justify-between gap-6 border-t border-line py-12 md:flex-row md:items-center">
            <p className="t-h3">Like how we think? Let&apos;s build yours for real.</p>
            <ButtonLink href="/#contact">Start a project</ButtonLink>
          </div>
        </div>
      </nav>
    </article>
  );
}
