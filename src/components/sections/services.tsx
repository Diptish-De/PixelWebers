import { ServicesStage } from "./services-stage";

export function Services() {
  return (
    <section id="services" data-nav="services" aria-labelledby="services-title">
      <div className="shell grid-12 items-end gap-y-4 py-[clamp(4rem,7vw,6.5rem)]">
        <h2 id="services-title" className="t-h1 col-span-4 md:col-span-7" data-reveal="up">
          One brand, built layer by layer.
        </h2>
        <p className="t-lead col-span-4 text-fg-muted md:col-span-5" data-reveal="up">
          Full service, without the full-size agency. Brand, web, commerce and support, designed and built by the same
          two people from first sketch to final deploy.
        </p>
      </div>
      <ServicesStage />
    </section>
  );
}
