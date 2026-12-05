import Link from "next/link";
import { KineticText } from "@/components/motion/kinetic-text";
import { SectionLabel } from "@/components/ui/section-label";
import { faqs } from "@/data/faqs";
import { mailtoHref, whatsappHref } from "@/lib/config";
import { FaqAccordion } from "./faq-accordion";

export function Faq() {
  const email = mailtoHref("A question for PixelWebers");
  const whatsapp = whatsappHref("Hi PixelWebers, I have a question.");

  return (
    <section id="faq" data-nav="contact" aria-labelledby="faq-title" className="section-y relative border-t border-line">
      <div className="shell grid-shell gap-y-14">
        <div className="col-span-4 md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            <SectionLabel index="09">FAQ</SectionLabel>
            <KineticText
              id="faq-title"
              entrance="reveal"
              className="t-h1 mt-8"
              base={80}
              peak={120}
              lines={["Questions,", "answered."]}
            />
            <p className="mt-8 max-w-[34ch] text-fg-muted" data-reveal="up">
              Something we haven&apos;t covered? Ask us directly. You&apos;ll get a straight answer.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2" data-reveal="up">
              {email ? (
                <a href={email} className="t-label link-underline-static pb-0.5">
                  Email us
                </a>
              ) : null}
              {whatsapp ? (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="t-label link-underline-static pb-0.5">
                  WhatsApp
                </a>
              ) : null}
              <Link href="/#contact" className="t-label link-underline-static pb-0.5">
                Use the enquiry form
              </Link>
            </div>
          </div>
        </div>
        <div className="col-span-4 md:col-span-7 md:col-start-6">
          <FaqAccordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
