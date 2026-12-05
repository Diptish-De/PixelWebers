import type { CSSProperties } from "react";
import { KineticText } from "@/components/motion/kinetic-text";
import { SectionLabel } from "@/components/ui/section-label";
import { commitments } from "@/data/studio";
import { testimonials, type Testimonial } from "@/data/testimonials";

/** Ready for genuine testimonials. Renders nothing until src/data/testimonials.ts has entries. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <ul className="mt-20 grid gap-(--gutter) md:grid-cols-2">
      {items.map((t) => (
        <li key={`${t.name}-${t.quote.slice(0, 12)}`} className="border-t border-line pt-8">
          <figure>
            <blockquote className="t-h3 text-fg">
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-6 text-fg-muted">
              <span className="text-fg">{t.name}</span>, {t.role}
              {t.company ? `, ${t.company}` : null}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Expectations() {
  return (
    <section id="expectations" data-nav="about" aria-labelledby="expectations-title" className="section-y relative">
      <div className="shell">
        <div className="grid-shell items-end gap-y-10">
          <div className="col-span-4 md:col-span-12">
            <SectionLabel index="08">What to expect</SectionLabel>
            <KineticText
              id="expectations-title"
              entrance="reveal"
              className="t-display mt-8"
              base={72}
              peak={116}
              lines={["No borrowed", { text: "praise.", className: "md:pl-[1.8em] chroma-soft" }]}
            />
          </div>
          <p className="t-lead col-span-4 text-fg-muted md:col-span-5 md:col-start-8" data-reveal="up">
            No invented logos, no anonymous five-star quotes. Instead, here&apos;s exactly what you can hold
            us to when we work together.
          </p>
        </div>

        <ol className="mt-16 grid gap-x-(--gutter) sm:grid-cols-2 md:mt-24 lg:grid-cols-5">
          {commitments.map((c, i) => (
            <li
              key={c.index}
              className="group relative flex flex-col gap-10 border-t border-line pb-10 pt-6 transition-[border-color] duration-500 hover:border-fg lg:min-h-[22rem]"
              data-reveal="up"
              style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
            >
              <span className="flex items-center justify-between">
                <span className="t-label tabular-nums text-fg-muted">{c.index}</span>
                <span className="inline-block size-2 rounded-full bg-line transition-colors duration-500 group-hover:bg-rgb-b" aria-hidden="true" />
              </span>
              <div className="mt-auto">
                <h3 className="t-h3 text-fg transition-[font-variation-settings] duration-700 ease-[var(--ease-out-expo)] group-hover:[font-variation-settings:'wdth'_86]">{c.title}</h3>
                <p className="mt-4 text-[0.9375rem] text-fg-muted">{c.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <Testimonials items={testimonials} />
      </div>
    </section>
  );
}
