import { Triad } from "@/components/brand/wordmark";
import { KineticText } from "@/components/motion/kinetic-text";
import { SectionLabel } from "@/components/ui/section-label";
import { siteConfig } from "@/config/site";
import { principles } from "@/data/studio";

/** Sets the principle's accent word in the wide cut of the typeface. */
function Accented({ title, accent }: { title: string; accent: string }) {
  const i = title.toLowerCase().indexOf(accent.toLowerCase());
  if (i < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <span className="t-wide">{title.slice(i, i + accent.length)}</span>
      {title.slice(i + accent.length)}
    </>
  );
}

/** The one light section: bone paper, a running ticker of beliefs, then the five principles. */
export function Philosophy() {
  const ticker = principles.map((p) => p.title);
  return (
    <section aria-labelledby="philosophy-title" className="theme-light relative overflow-hidden">
      {/* Ticker */}
      <div className="border-b border-line py-5 md:py-6" aria-hidden="true">
        <div className="flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee flex shrink-0 items-center" style={{ ["--marquee-speed" as string]: "48s" }}>
              {ticker.map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-[0.5em] pr-[0.5em] font-display text-[clamp(2.2rem,5vw,4.8rem)] font-extrabold uppercase leading-none [font-variation-settings:'wdth'_76]"
                >
                  {t}
                  <Triad className="text-[0.55em]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="shell section-y">
        <div className="grid-shell gap-y-10">
          <div className="col-span-4 md:col-span-4">
            <SectionLabel index="04">Studio philosophy</SectionLabel>
          </div>
          <div className="col-span-4 md:col-span-8">
            <KineticText
              id="philosophy-title"
              entrance="reveal"
              className="t-h1"
              base={80}
              peak={120}
              lines={["Five beliefs that", "shape everything", "we make."]}
            />
          </div>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[6px] border border-line bg-[var(--line)] md:mt-24 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <li
              key={p.index}
              className="group flex min-h-[13rem] flex-col justify-between gap-8 bg-bone p-6 transition-colors duration-500 hover:bg-bone-2 md:min-h-[19rem] md:gap-10 md:p-8"
              data-reveal="up"
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }}
            >
              <span className="t-label flex items-center justify-between text-fg-muted">
                <span className="tabular-nums">{p.index}</span>
                <Triad className="text-[0.9rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </span>
              <div>
                <h3 className="t-h3 text-[clamp(1.6rem,2.4vw,2.4rem)]">
                  <Accented title={p.title} accent={p.accent} />
                </h3>
                <p className="mt-4 max-w-[40ch] text-fg-muted">{p.body}</p>
              </div>
            </li>
          ))}
          {/* Sixth cell closes the grid with the brand line */}
          <li className="flex min-h-[13rem] flex-col justify-between gap-8 bg-void p-6 text-bone md:min-h-[19rem] md:gap-10 md:p-8">
            <span className="t-label text-smoke">Our line</span>
            <p className="font-display text-[clamp(2rem,3.4vw,3.4rem)] font-extrabold uppercase leading-[0.88] [font-variation-settings:'wdth'_78]">
              {siteConfig.brandLine.replace(/\.$/, "")}
              <Triad className="ml-[0.1em] text-[0.7em]" />
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
