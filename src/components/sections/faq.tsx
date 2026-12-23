import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { mailtoHref, whatsappHref } from "@/lib/config";

export function Faq() {
  const email = mailtoHref("A question for PixelWebers");
  const whatsapp = whatsappHref("Hi PixelWebers, I have a question.");

  return (
    <section id="faq" data-nav="contact" aria-labelledby="faq-title" className="section-y">
      <div className="shell grid-12 gap-y-10">
        <div className="col-span-4 md:col-span-4">
          <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            <h2 id="faq-title" className="t-h2">
              Ask us anything.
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
        <div className="col-span-4 space-y-2.5 md:col-span-7 md:col-start-6">
          {faqs.map((f, i) => (
            <details key={f.question} className="faq chat" open={i === 0}>
              <summary className="chat-q">
                {f.question}
                <Plus className="faq-icon size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </summary>
              <p className="chat-a">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
