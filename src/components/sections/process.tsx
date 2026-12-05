import type { CSSProperties } from "react";
import { KineticText } from "@/components/motion/kinetic-text";
import { SectionLabel } from "@/components/ui/section-label";
import { processSteps } from "@/data/studio";

const CHANNEL = ["var(--color-rgb-r)", "var(--color-rgb-g)", "var(--color-rgb-b)", "var(--color-rgb-r)", "var(--color-rgb-g)"];

/**
 * Five stages as cards that stack as you scroll: each one pins a little lower than the last,
 * so the process literally piles up. Pure CSS (position: sticky).
 */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y relative">
      <div className="shell">
        <div className="grid-shell items-end gap-y-10">
          <div className="col-span-4 md:col-span-12">
            <SectionLabel index="05">Our process</SectionLabel>
            <KineticText
              id="process-title"
              entrance="reveal"
              className="t-display mt-8"
              base={72}
              peak={116}
              lines={["What happens", { text: "after hello.", className: "md:pl-[1.4em]" }]}
            />
          </div>
          <p className="t-lead col-span-4 text-fg-muted md:col-span-5 md:col-start-8" data-reveal="up">
            Five clear stages, so you always know where your project is and what comes next. Timelines are agreed
            together in your proposal, never guessed up front.
          </p>
        </div>

        <ol className="mt-16 md:mt-24">
          {processSteps.map((step, i) => (
            <li
              key={step.index}
              className="process-card sticky pb-5"
              style={{ top: `calc(var(--nav-h) + 0.75rem + ${i} * 1.6rem)`, "--ch": CHANNEL[i] } as CSSProperties}
            >
              <article className="relative grid min-h-[min(34rem,68svh)] gap-10 overflow-hidden rounded-[6px] border border-line bg-night-2 p-6 shadow-[0_-24px_60px_-20px_rgb(0_0_0/0.85)] md:grid-cols-12 md:gap-(--gutter) md:p-10">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-[var(--ch)] opacity-80" />
                <div className="flex flex-col justify-between gap-10 md:col-span-6">
                  <div className="t-label flex items-center gap-3 text-fg-muted">
                    <span className="inline-block size-2 rounded-full bg-[var(--ch)]" aria-hidden="true" />
                    Stage {step.index} of {String(processSteps.length).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-display text-[clamp(3rem,8vw,8.5rem)] font-extrabold uppercase leading-[0.82] [font-variation-settings:'wdth'_74]">
                      {step.title}
                    </h3>
                    <p className="t-lead mt-5 max-w-[34ch] text-fg-muted">{step.summary}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-8 md:col-span-5 md:col-start-8">
                  <span
                    aria-hidden="true"
                    className="text-outline hidden self-end font-display text-[clamp(5rem,11vw,11rem)] font-extrabold leading-[0.8] text-fg/25 md:block [font-variation-settings:'wdth'_70]"
                  >
                    {step.index}
                  </span>
                  <div>
                    <p className="text-fg/85">{step.body}</p>
                    <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${step.title} outputs`}>
                      {step.outputs.map((o) => (
                        <li key={o} className="tag">
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
