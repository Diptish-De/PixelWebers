import type { CSSProperties } from "react";
import { servicePillars, type ServicePillar } from "@/data/services";
import { processSteps } from "@/data/studio";
import { StartProjectButton } from "./start-project-button";

/** Each discipline owns one channel of light; support is the ink that holds them together. */
const CHANNEL: Record<ServicePillar["id"], string> = {
  brand: "var(--color-rgb-r)",
  digital: "var(--color-rgb-g)",
  commerce: "var(--color-rgb-b)",
  growth: "var(--color-ink)",
};

export function Services() {
  return (
    <section id="services" data-nav="services" aria-labelledby="services-title" className="section-y bg-paper-2">
      <div className="shell">
        <div className="grid-12 gap-y-6">
          <h2 id="services-title" className="t-h2 col-span-4 md:col-span-6" data-reveal="up">
            What we do
          </h2>
          <p className="t-lead col-span-4 text-fg-muted md:col-span-5 md:col-start-8" data-reveal="up">
            Full service, without the full-size agency. Brand, web, commerce and support, designed and built by the same
            two people from first sketch to final deploy.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-(--gutter) gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {servicePillars.map((p, i) => (
            <li
              key={p.id}
              className="flex flex-col border-t-2 pt-6"
              style={{ borderColor: CHANNEL[p.id], "--reveal-delay": `${i * 70}ms` } as CSSProperties}
              data-reveal="up"
            >
              <p className="t-label tabular-nums text-fg-muted">{p.index}</p>
              <h3 className="t-h3 mt-3">{p.title}</h3>
              <p className="mt-3 text-[0.9375rem] text-fg-muted">{p.description}</p>
              <ul className="mt-6 space-y-1.5 text-[0.9375rem]">
                {p.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <StartProjectButton enquiryType={p.enquiryType}>
                  Start a {p.title.split(" ")[0].toLowerCase()} project
                </StartProjectButton>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-20 md:mt-28">
          <h3 className="t-label text-fg-muted">How a project runs</h3>
          <ol className="mt-5 grid border-t border-line sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((s, i) => (
              <li
                key={s.index}
                className="border-b border-line py-5 sm:pr-6 lg:border-b-0"
                data-reveal="up"
                style={{ "--reveal-delay": `${i * 60}ms` } as CSSProperties}
              >
                <p className="flex items-baseline gap-3">
                  <span className="t-label tabular-nums text-fg-muted">{s.index}</span>
                  <span className="text-[1.0625rem] font-medium">{s.title}</span>
                </p>
                <p className="mt-2 text-[0.9375rem] text-fg-muted">{s.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
