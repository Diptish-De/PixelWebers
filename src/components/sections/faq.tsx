import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { mailtoHref, whatsappHref } from "@/lib/config";

export function Faq() {
  const email = mailtoHref("A question for PixelWebers");
  const whatsapp = whatsappHref("Hi PixelWebers, I have a question.");

  return (
    <section id="faq" data-nav="contact" aria-labelledby="faq-title" className="section-y border-t border-line">
      <div className="shell grid-12 gap-y-10">
        <div className="col-span-4 md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            <h2 id="faq-title" className="t-h2">
              Questions
            </h2>
            <p className="mt-5 max-w-[32ch] text-fg-muted">
              Something we haven&apos;t covered?{" "}
              {email ? (
                <a href={email} className="link-static text-fg">
                  Email us
                </a>
              ) : (
                <a href="#contact" className="link-static text-fg">
                  Ask us
                </a>
              )}
              {whatsapp ? (
                <>
                  {" "}
                  or{" "}
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-static text-fg">
                    message us on WhatsApp
                  </a>
                </>
              ) : null}
              . You&apos;ll get a straight answer.
            </p>
          </div>
        </div>
        <div className="col-span-4 border-t border-line md:col-span-7 md:col-start-6">
          {faqs.map((f) => (
            <details key={f.question} className="faq group border-b border-line">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[1.125rem] font-medium leading-snug md:text-[1.25rem]">
                {f.question}
                <Plus className="faq-icon mt-1 size-5 shrink-0 text-fg-muted" strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <p className="max-w-[62ch] pb-6 text-fg-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
