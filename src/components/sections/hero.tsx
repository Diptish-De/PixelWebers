import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { DifferentWord, type WordVariant } from "./different-word";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Each project lends the headline its own typeface and colour, then the studio takes a turn. */
const HERO_COLOR: Record<string, string> = {
  aurelle: "#c0623a",
  ledgerline: "#2c3cf0",
  halden: "#68764f",
  oddhours: "#ec4a2b",
};

const variants: WordVariant[] = [
  ...projects.map((p) => ({
    key: p.art,
    name: p.name,
    note: p.category.toLowerCase(),
    color: HERO_COLOR[p.art] ?? p.colors.accent,
  })),
  { key: "pixelwebers", name: siteConfig.name, note: "and that's us", color: null },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="shell pb-[clamp(4rem,9vw,7.5rem)] pt-[calc(var(--nav-h)+clamp(4.5rem,15vh,11rem))]">
        <h1 id="hero-title" className="t-hero enter" style={d(60)}>
          <span className="block">We make digital</span>{" "}
          <span className="block">
            feel <DifferentWord variants={variants} />
          </span>
        </h1>

        <div className="grid-12 mt-[clamp(5rem,9vw,8rem)] items-end gap-y-8">
          <p className="t-lead enter col-span-4 max-w-[38ch] md:col-span-12 lg:col-span-6" style={d(220)}>
            An independent, two-person studio in {siteConfig.location.country}. We design and build brands,
            websites and digital products for people ready to stand apart.
          </p>
          <div
            className="enter col-span-4 flex flex-wrap gap-3 md:col-span-12 lg:col-span-5 lg:col-start-8 lg:justify-end"
            style={d(320)}
          >
            <ButtonLink href="/#work" variant="ghost" icon="down">
              See the work
            </ButtonLink>
            <ButtonLink href={siteConfig.cta.href}>{siteConfig.cta.label}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
