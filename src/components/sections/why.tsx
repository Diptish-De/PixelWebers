import type { CSSProperties } from "react";
import { KineticText } from "@/components/motion/kinetic-text";
import { SectionLabel } from "@/components/ui/section-label";
import { differentiators } from "@/data/studio";

export function Why() {
  return (
    <section aria-labelledby="why-title" className="section-y relative">
      <div className="shell">
        <div className="grid-shell items-end gap-y-10">
          <div className="col-span-4 md:col-span-12">
            <SectionLabel index="06">Why PixelWebers</SectionLabel>
            <KineticText
              id="why-title"
              entrance="reveal"
              className="t-display mt-8"
              base={72}
              peak={116}
              lines={["Why a studio", { text: "of two?", className: "md:pl-[1.2em]" }]}
            />
          </div>
          <p className="t-lead col-span-4 text-fg-muted md:col-span-5 md:col-start-8" data-reveal="up">
            Because the people on your first call are the people who design and build your project. Here&apos;s what
            that changes.
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          <div className="t-label grid-shell hidden border-b border-line pb-4 text-fg-muted md:grid">
            <span className="md:col-span-1">No.</span>
            <span className="md:col-span-4">The usual</span>
            <span className="md:col-span-4 md:col-start-6">How we work instead</span>
          </div>
          <ol>
            {differentiators.map((d, i) => (
              <li
                key={d.ours}
                className="why-row group grid-shell relative items-baseline gap-y-3 border-b border-line py-7 md:py-9"
                data-reveal="up"
                style={{ "--reveal-delay": `${(i % 4) * 50}ms` } as CSSProperties}
              >
                <span className="t-label col-span-1 tabular-nums text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <p className="col-span-3 md:col-span-4">
                  <span className="sr-only">Instead of: </span>
                  <span className="strike">{d.usual}</span>
                </p>
                <h3 className="t-h3 col-span-4 flex items-baseline gap-3 transition-[font-variation-settings] duration-700 ease-[var(--ease-out-expo)] md:col-span-4 md:col-start-6 md:group-hover:[font-variation-settings:'wdth'_112]">
                  <span
                    className="inline-block size-[0.34em] shrink-0 rounded-full bg-fg/25 transition-colors duration-500 group-hover:bg-rgb-g"
                    aria-hidden="true"
                  />
                  {d.ours}
                </h3>
                <p className="col-span-4 text-fg-muted md:col-span-3 md:col-start-10">{d.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
