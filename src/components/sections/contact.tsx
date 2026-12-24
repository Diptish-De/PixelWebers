import { configuredSocials, contact, mailtoHref, whatsappHref } from "@/lib/config";
import { siteConfig } from "@/config/site";
import { EnquiryForm } from "./enquiry-form";
import { EnquiryLights } from "./enquiry-lights";

/** The close: a postcard to the studio. The letter is the enquiry form; the stamp is the wordmark's
 * bars, lit as the letter is written. */
export function Contact() {
  const email = mailtoHref("New project enquiry");
  const whatsapp = whatsappHref("Hi PixelWebers, I'd like to talk about a project.");

  return (
    <section id="contact" data-nav="contact" aria-labelledby="contact-title" className="theme-dark py-[clamp(3.5rem,6vw,5.5rem)]">
      <div className="shell">
        <div className="grid-12 items-end gap-y-4">
          <h2 id="contact-title" className="t-h2 col-span-4 md:col-span-7" data-reveal="up">
            Have something worth building? <span className="text-fg-muted">Drop us a line.</span>
          </h2>
          <p className="col-span-4 text-fg-muted md:col-span-4 md:col-start-9" data-reveal="up">
            You&apos;ll hear back from one of the two people who will actually build it.
          </p>
        </div>

        <div className="postcard" data-reveal="up">
          <div className="postcard-letter">
            <EnquiryForm />
          </div>
          <aside className="postcard-side" aria-label="Other ways to reach us">
            <div className="stamp">
              <EnquiryLights />
            </div>
            <div className="postcard-lines">
              <p>To: {siteConfig.name}</p>
              <p>{siteConfig.location.country}</p>
              {email ? (
                <p>
                  <a href={email} className="break-all">
                    {contact.email}
                  </a>
                </p>
              ) : null}
              {whatsapp ? (
                <p>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                    WhatsApp ↗
                  </a>
                </p>
              ) : null}
              {configuredSocials.map((s) => (
                <p key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} ↗
                  </a>
                </p>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
