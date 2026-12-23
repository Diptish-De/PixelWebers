import { Check } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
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
        ) : null}
      </div>
      {/* Until a founder's details are added in site.ts, their card stays blank apart from the role. */}
      {hasName ? (
        <h3 className="mt-4 text-[1.0625rem] font-medium">{founder.name}</h3>
      ) : (
        <span className="mt-4 block h-[1.7rem] w-3/5 border-b border-fg/30" aria-hidden="true" />
      )}
      <p className={`text-[0.9375rem] text-fg-muted ${hasName ? "" : "mt-1.5"}`}>{hasRole ? founder.role : "Co-founder"}</p>
      {hasBio ? <p className="mt-3 text-[0.9375rem] text-fg-muted">{founder.bio}</p> : null}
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
            <div className="mt-10 grid grid-cols-2 gap-(--gutter)">
              {siteConfig.founders.map((f, i) => (
                <FounderCard key={i} founder={f} n={i + 1} />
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
