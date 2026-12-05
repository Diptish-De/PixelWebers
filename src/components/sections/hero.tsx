import type { CSSProperties } from "react";
import { Triad } from "@/components/brand/wordmark";
import { KineticText } from "@/components/motion/kinetic-text";
import { Magnetic } from "@/components/motion/magnetic";
import { HeroScene } from "@/components/three/hero-scene";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate min-h-svh overflow-hidden">
      {/* Fig. 01: a live field of red, green and blue subpixels. */}
      <HeroScene className="absolute inset-0 -z-20" />
      {/* Legibility: darken the corners the type sits in, never the centre of the field. */}
      <div aria-hidden="true" className="hero-veil pointer-events-none absolute inset-0 -z-10" />

      <div className="shell flex min-h-svh flex-col pb-5 pt-[calc(var(--nav-h)+1.25rem)] md:pb-7">
        <div className="t-label grid grid-cols-2 gap-4 text-bone/70 md:grid-cols-12 md:gap-(--gutter)">
          <p className="enter-fade col-span-2 md:col-span-4" style={d(250)}>
            (01) Independent digital studio
          </p>
          <p className="enter-fade hidden md:col-span-4 md:block" style={d(320)}>
            Brand · Websites · Products
          </p>
          <p className="enter-fade hidden text-right md:col-span-4 md:block" style={d(390)}>
            {siteConfig.availability ? (
              <span className="inline-flex items-center gap-2 text-bone">
                <span className="live-dot inline-block size-1.5 rounded-full bg-rgb-g" aria-hidden="true" />
                {siteConfig.availability.label}
              </span>
            ) : (
              <>Based in {siteConfig.location.country} · Working anywhere</>
            )}
          </p>
        </div>

        <div className="relative mt-auto pt-16">
          <KineticText
            as="h1"
            id="hero-title"
            className="hero-title font-display font-extrabold uppercase leading-[0.8] text-bone"
            base={66}
            peak={122}
            delay={120}
            lines={[
              { text: "We make" },
              { text: "digital", className: "pl-[0.9em] md:pl-[1.6em]" },
              { text: "feel" },
              { text: "different.", className: "pl-[0.3em] md:pl-[1.1em] chroma-soft" },
            ]}
            after={<Triad className="ml-[0.08em] align-baseline text-[0.8em]" />}
          />

          {/* Beside the headline only once "digital" leaves room (xl); a single row under it on laptops. */}
          <div className="mt-9 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between xl:absolute xl:bottom-[calc(var(--hero-size)*0.95)] xl:right-0 xl:mt-0 xl:w-[min(28rem,30vw)] xl:flex-col xl:items-start xl:justify-start">
            <p className="enter-fade t-lead max-w-[36ch] text-bone/85 [text-shadow:0_1px_20px_rgb(5_5_6/0.9)]" style={d(900)}>
              We build brands, websites and digital experiences for people and businesses ready to stand apart.
            </p>
            <div className="enter-fade flex flex-wrap gap-3" style={d(1020)}>
              <Magnetic>
                <ButtonLink href={siteConfig.cta.href}>{siteConfig.cta.label}</ButtonLink>
              </Magnetic>
              <ButtonLink href="/#work" variant="ghost" icon="down" className="backdrop-blur-md">
                See the work
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="enter-fade mt-8 grid grid-cols-2 items-center gap-6 border-t border-line pt-4 md:mt-10 md:grid-cols-3" style={d(1150)}>
          <a href="#manifesto" className="t-label group flex items-center gap-3 text-bone/70 transition-colors hover:text-bone">
            <span className="relative block h-5 w-px overflow-hidden bg-bone/20" aria-hidden="true">
              <span className="scroll-cue absolute inset-x-0 top-0 h-1/3 bg-rgb-g" />
            </span>
            Scroll
          </a>
          <p className="t-label hidden text-center text-bone/55 md:block">
            Fig. 01 · Live subpixels
            <span className="hidden xl:pointer-fine:inline"> · Move your cursor</span>
          </p>
          <p className="t-label text-right text-bone/55">Two partners · One studio</p>
        </div>
      </div>
    </section>
  );
}
