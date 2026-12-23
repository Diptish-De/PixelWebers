import { Check } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ConfigSlot } from "@/components/ui/config-slot";
import { siteConfig, type Founder } from "@/config/site";
import { Sameness } from "./sameness";
import { aboutStory, commitments } from "@/data/studio";
import { testimonials } from "@/data/testimonials";
import { configuredLinks, isConfigured } from "@/lib/config";

/**
 * The manifesto, with the web's usual sameness struck through. Matches whole phrases of
 * `aboutStory.manifesto`, so editing that copy keeps working (unmatched phrases are just plain).
 */
const STRUCK = ["templates", "stock photos", "safe ideas"];

function Manifesto({ text }: { text: string }) {
  const pattern = new RegExp(`(${STRUCK.join("|")})`, "g");
  return (
    <>
      {text.split(pattern).map((part, i) =>
        STRUCK.includes(part) ? (
          <s key={i} className="strike">
            {part}
          </s>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function FounderCard({ founder, n }: { founder: Founder; n: number }) {
  const hasName = isConfigured(founder.name);
  const hasRole = isConfigured(founder.role);
  const hasBio = isConfigured(founder.bio);
  const links = configuredLinks(founder.links);
  const label = `0${n}`;

  return (
    <article data-reveal="up" style={{ "--reveal-delay": `${(n - 1) * 80}ms` } as CSSProperties}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-paper-2">
        {founder.photo ? (
          <Image
            src={founder.photo}
            alt={founder.photoAlt ?? (hasName ? `Portrait of ${founder.name}` : `Portrait of co-founder ${n}`)}
            fill
            sizes="(min-width: 768px) 22vw, 50vw"
            className="object-cover"
          />
        ) : (
          // A plain, clearly-not-a-photo placeholder until a portrait is added.
          <div className="absolute inset-0 flex flex-col justify-between p-4 text-fg-muted">
            <span className="t-label">Partner {label}</span>
            <span className="text-[clamp(3rem,7vw,6rem)] font-medium leading-none tracking-[-0.05em] text-fg/15" aria-hidden="true">
              {label}
            </span>
            <ConfigSlot label="Portrait" />
          </div>
        )}
      </div>
      <h3 className="mt-4 text-[1.0625rem] font-medium">{hasName ? founder.name : `Co-founder ${label}`}</h3>
      {hasRole ? <p className="text-[0.9375rem] text-fg-muted">{founder.role}</p> : null}
      {!hasName ? <ConfigSlot label="Name & role" className="mt-2" /> : null}
      {hasBio ? (
        <p className="mt-3 text-[0.9375rem] text-fg-muted">{founder.bio}</p>
      ) : (
        <ConfigSlot label="Short bio" className="mt-2" />
      )}
      {links.length ? (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem]">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-static">
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function Studio() {
  const founders = siteConfig.founders.filter((f) => isConfigured(f.name));

  return (
    <section id="about" data-nav="about" aria-labelledby="about-title" className="section-y">
      <div className="shell">
        <div className="grid-12 gap-y-6">
          <div className="col-span-4 md:col-span-3">
            <h2 id="about-title" className="t-label text-fg-muted">
              About the studio
            </h2>
          </div>
          <p className="t-h2 col-span-4 md:col-span-9" data-reveal="up">
            <Manifesto text={aboutStory.manifesto} />
          </p>
        </div>
      </div>

      <Sameness />

      <div className="shell">

        <div className="grid-12 mt-20 gap-y-14 md:mt-28">
          <div className="col-span-4 md:col-span-6 lg:col-span-5">
            <p className="t-lead" data-reveal="up">
              {aboutStory.intro}
            </p>
            <div className={founders.length > 1 ? "mt-10 grid grid-cols-2 gap-(--gutter)" : "founder-solo mt-10"}>
              {/* A blank card would undo the trust this section builds, so a founder appears once named. */}
              {founders.map((f, i) => (
                <FounderCard key={f.name} founder={f} n={i + 1} />
              ))}
            </div>
          </div>

          <div className="col-span-4 md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
            <div className="deal">
              <h3 className="t-h2">Our side of the deal</h3>
              <ol className="mt-8 md:mt-10">
                {commitments.map((c, i) => (
                  <li
                    key={c.index}
                    className="deal-row"
                    data-reveal="fade"
                    style={{ "--reveal-delay": `${i * 140}ms` } as CSSProperties}
                  >
                    <span className="deal-box" aria-hidden="true">
                      <Check strokeWidth={3} />
                    </span>
                    <div>
                      <p className="t-h3">{c.title}</p>
                      <p className="mt-1.5 max-w-[46ch] text-fg-muted">{c.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Genuine client testimonials only. Renders nothing until src/data/testimonials.ts has entries. */}
            {testimonials.length ? (
              <ul className="mt-12 space-y-10">
                {testimonials.map((t) => (
                  <li key={`${t.name}-${t.quote.slice(0, 12)}`}>
                    <figure>
                      <blockquote className="t-h3">
                        <p>&ldquo;{t.quote}&rdquo;</p>
                      </blockquote>
                      <figcaption className="mt-4 text-[0.9375rem] text-fg-muted">
                        <span className="text-fg">{t.name}</span>, {t.role}
                        {t.company ? `, ${t.company}` : null}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
