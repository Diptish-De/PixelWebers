import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Triad } from "@/components/brand/wordmark";
import { KineticText } from "@/components/motion/kinetic-text";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden pt-(--nav-h)">
      <div aria-hidden="true" className="subpixel-field pointer-events-none absolute inset-0 -z-10" />
      <div className="shell flex flex-1 flex-col justify-center py-20">
        <p className="t-label enter-fade flex items-center gap-3 text-fg-muted" style={d(100)}>
          <Triad className="text-[0.95rem]" />
          Error 404 · Dead pixel
        </p>
        <KineticText
          as="h1"
          className="t-mega mt-8"
          base={66}
          peak={122}
          delay={80}
          lines={["Off the", { text: "grid.", className: "pl-[0.8em] chroma-soft" }]}
        />
        <p className="t-lead enter-fade mt-10 max-w-[40ch] text-fg/80" style={d(500)}>
          Being different is good, but this page doesn&apos;t exist. Let&apos;s get you back somewhere useful.
        </p>
        <div className="enter-fade mt-10 flex flex-wrap gap-3" style={d(600)}>
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/work" variant="ghost">
            See the work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
