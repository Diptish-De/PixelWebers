import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Triad } from "@/components/brand/wordmark";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pb-20 pt-[calc(var(--nav-h)+4rem)]">
      <p className="t-label enter flex items-center gap-2 text-fg-muted" style={d(40)}>
        <Triad />
        Error 404 · Dead pixel
      </p>
      <h1 className="t-hero enter mt-6" style={d(100)}>
        Off the <span className="font-serif italic tracking-[-0.03em]">grid.</span>
      </h1>
      <p className="t-lead enter mt-8 max-w-[40ch] text-fg-muted" style={d(200)}>
        Being different is good, but this page doesn&apos;t exist. Let&apos;s get you back somewhere useful.
      </p>
      <div className="enter mt-10 flex flex-wrap gap-3" style={d(280)}>
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="ghost">
          See the work
        </ButtonLink>
      </div>
    </section>
  );
}
