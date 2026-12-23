import { ServicesStage } from "./services-stage";

export function Services() {
  return (
    <section id="services" data-nav="services" aria-labelledby="services-title" className="section-y">
      <div className="shell">
        <div className="grid-12 gap-y-6">
          <h2 id="services-title" className="t-h1 col-span-4 md:col-span-7" data-reveal="up">
            One brand, built layer by layer.
          </h2>
          <p className="t-lead col-span-4 self-end text-fg-muted md:col-span-5 md:col-start-8" data-reveal="up">
            Full service, without the full-size agency. Brand, web, commerce and support, designed and built by the same
            two people from first sketch to final deploy.
          </p>
        </div>
        <ServicesStage />
      </div>
    </section>
  );
}
