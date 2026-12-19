import Image from "next/image";
import type { CSSProperties } from "react";
import { Triad } from "@/components/brand/wordmark";
import { KineticText } from "@/components/motion/kinetic-text";
import { ConfigSlot } from "@/components/ui/config-slot";
import { SectionLabel } from "@/components/ui/section-label";
import { siteConfig, type Founder } from "@/config/site";
import { aboutStory } from "@/data/studio";
import { configuredLinks, isConfigured } from "@/lib/config";
import { cn } from "@/lib/cn";

function FounderCard({ founder, n, className }: { founder: Founder; n: number; className?: string }) {
  const hasName = isConfigured(founder.name);
  const hasRole = isConfigured(founder.role);
  const hasBio = isConfigured(founder.bio);
  const links = configuredLinks(founder.links);
  const label = `0${n}`;
  const initials = hasName
    ? founder.name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : label;

  return (
    <article className={cn("group", className)} data-reveal="up">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-night-2" data-reveal="clip">
        {founder.photo ? (
          <Image
            src={founder.photo}
            alt={founder.photoAlt ?? (hasName ? `Portrait of ${founder.name}` : `Portrait of co-founder ${n}`)}
            fill
            sizes="(min-width: 768px) 40vw, 90vw"
            className="object-cover grayscale transition-[filter,transform] duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        ) : (
          // Portrait placeholder: a field of subpixels and a big numeral. On-brand, and clearly not a photo.
          <div className="portrait-field absolute inset-0 flex flex-col justify-between p-5 text-bone md:p-7">
            <div className="flex items-start justify-between">
              <span className="t-label text-bone/60">Partner {label}</span>
              <Triad className="text-[1.1rem]" />
            </div>
            <span
              className="chroma block font-display text-[clamp(7rem,18vw,15rem)] font-extrabold leading-[0.75] text-bone [font-variation-settings:'wdth'_70] transition-[font-variation-settings] duration-1000 ease-[var(--ease-out-expo)] group-hover:[font-variation-settings:'wdth'_120]"
              aria-hidden="true"
            >
              {initials}
            </span>
            <div className="flex items-end justify-between gap-4">
              <ConfigSlot label="Portrait" className="text-bone" />
              <span className="t-label text-bone/40">Fig. P{n}</span>
            </div>
          </div>
        )}
      </div>
      <div className="mt-6 flex items-start justify-between gap-6 border-t border-line pt-5">
        <div>
          <h3 className="t-h3">{hasName ? founder.name : `Co-founder ${label}`}</h3>
          {/* Without a name the heading already says "Co-founder", so only show a configured role. */}
          {hasRole || hasName ? <p className="t-label mt-2 text-fg-muted">{hasRole ? founder.role : "Co-founder"}</p> : null}
          {!hasName ? <ConfigSlot label="Name & role" className="mt-3" /> : null}
        </div>
        {links.length ? (
          <ul className="flex flex-col items-end gap-1 text-[0.9375rem]">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {hasBio ? <p className="mt-4 max-w-[44ch] text-fg-muted">{founder.bio}</p> : <ConfigSlot label="Short bio" className="mt-4" />}
    </article>
  );
}

export function About() {
  const [first, second] = siteConfig.founders;
  return (
    <section id="about" data-nav="about" aria-labelledby="about-title" className="section-y relative">
      <div className="shell">
        <div className="grid-shell gap-y-10">
          <div className="col-span-4 md:col-span-12">
            <SectionLabel index="07">About the studio</SectionLabel>
            <KineticText
              id="about-title"
              entrance="reveal"
              className="t-display mt-8"
              base={72}
              peak={116}
              lines={["Two partners.", { text: "Zero hand-offs.", className: "md:pl-[1.6em]" }]}
            />
          </div>
          <p className="t-lead col-span-4 text-fg-muted md:col-span-5 md:col-start-8" data-reveal="up">
            {aboutStory.intro}
          </p>
        </div>

        {/* Story — editorial two-column index */}
        <dl className="mt-16 grid gap-x-(--gutter) md:mt-24 md:grid-cols-12">
          {aboutStory.blocks.slice(1).map((b, i) => (
            <div
              key={b.title}
              className={cn(
                "grid gap-2 border-t border-line py-7 md:grid-cols-6 md:gap-(--gutter)",
                i % 2 === 0 ? "md:col-span-6" : "md:col-span-6",
              )}
              data-reveal="up"
              style={{ "--reveal-delay": `${(i % 2) * 70}ms` } as CSSProperties}
            >
              <dt className="t-label flex gap-3 md:col-span-2">
                <span className="tabular-nums text-fg-muted">0{i + 2}</span>
                {b.title}
              </dt>
              <dd className="text-fg-muted md:col-span-4">{b.body}</dd>
            </div>
          ))}
        </dl>

        {/* Founders — asymmetric, not a corporate team grid */}
        <div className="grid-shell mt-20 gap-y-16 md:mt-32">
          <div className="col-span-4 md:col-span-3">
            <p className="t-label text-fg-muted" data-reveal="fade">
              The studio
            </p>
            <p className="t-h3 mt-4" data-reveal="up">
              Two people. Every project gets both of us.
            </p>
          </div>
          {first ? <FounderCard founder={first} n={1} className="col-span-4 md:col-span-4 md:col-start-5" /> : null}
          {second ? <FounderCard founder={second} n={2} className="col-span-4 md:col-span-4 md:col-start-9 md:mt-40" /> : null}
        </div>
      </div>
    </section>
  );
}
