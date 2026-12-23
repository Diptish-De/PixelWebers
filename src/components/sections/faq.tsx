import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { mailtoHref } from "@/lib/config";
import { FaqChat } from "./faq-chat";

export function Faq() {
  return (
    <section id="faq" data-nav="contact" aria-labelledby="faq-title" className="section-y">
      <div className="shell">
        <div className="grid-12 items-end gap-y-4">
          <h2 id="faq-title" className="t-h1 col-span-4 md:col-span-7" data-reveal="up">
            Ask us anything.
          </h2>
          <p className="t-lead col-span-4 text-fg-muted md:col-span-5" data-reveal="up">
            Pick a question or type your own. You&apos;ll get a straight answer.
          </p>
        </div>

        <FaqChat faqs={faqs} canEmail={Boolean(mailtoHref())} />

        {/* The same answers as plain text: for skimming, search engines and visitors without JavaScript. */}
        <details className="faq mt-5">
          <summary className="t-label inline-flex min-h-10 cursor-pointer items-center gap-2">
            <Plus className="faq-icon size-4" strokeWidth={2} aria-hidden="true" />
            Prefer to read? See every answer
          </summary>
          <dl className="grid gap-x-(--gutter) gap-y-8 pb-4 pt-6 md:grid-cols-2 lg:grid-cols-3">
            {faqs.map((f) => (
              <div key={f.question}>
                <dt className="font-medium">{f.question}</dt>
                <dd className="mt-2 text-[0.9375rem] text-fg-muted">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
