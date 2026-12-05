import { KineticText } from "@/components/motion/kinetic-text";
import { SectionLabel } from "@/components/ui/section-label";
import { servicePillars } from "@/data/services";
import { ServicesAccordion } from "./services-accordion";

export function Services() {
  return (
    <section id="services" data-nav="services" aria-labelledby="services-title" className="section-y relative">
      <div className="shell">
        <div className="grid-shell items-end gap-y-10">
          <div className="col-span-4 md:col-span-12">
            <SectionLabel index="03">Services</SectionLabel>
            <KineticText
              id="services-title"
              entrance="reveal"
              className="t-display mt-8"
              base={72}
              peak={116}
              lines={["Four disciplines.", { text: "One studio.", className: "md:pl-[1.4em]" }]}
            />
          </div>
          <p className="t-lead col-span-4 text-fg-muted md:col-span-5 md:col-start-8" data-reveal="up">
            Full service, without the full-size agency. Brand, web, commerce and support, designed and built by the
            same two people from first sketch to final deploy.
          </p>
        </div>
        <div className="mt-16 md:mt-24">
          <ServicesAccordion pillars={servicePillars} />
        </div>
      </div>
    </section>
  );
}
