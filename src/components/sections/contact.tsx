import { ConfigSlot } from "@/components/ui/config-slot";
import { configuredSocials, contact, isDev, mailtoHref, whatsappDisplay, whatsappHref } from "@/lib/config";
import { EnquiryLights } from "./enquiry-lights";
import { EnquiryForm } from "./enquiry-form";

/** A contact row. Unconfigured rows render only in development, where the ConfigSlot marker is useful. */
function Channel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-4">
      <p className="t-label text-fg-muted">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/** The page's one dark section: the close, and the form. The footer continues it. */
export function Contact() {
  const email = mailtoHref("New project enquiry");
  const whatsapp = whatsappHref("Hi PixelWebers, I'd like to talk about a project.");

  return (
    <section id="contact" data-nav="contact" aria-labelledby="contact-title" className="theme-dark section-y">
      <div className="shell">
        <h2 id="contact-title" className="t-hero max-w-[12ch]" data-reveal="up">
          Have something worth building?
        </h2>

        <div className="grid-12 mt-14 gap-y-14 md:mt-20">
          <aside className="col-span-4 md:col-span-4" aria-label="Other ways to reach us">
            <div className="md:sticky md:top-[calc(var(--nav-h)+2rem)]">
            <p className="t-lead" data-reveal="up">
              Tell us what you&apos;re making. You&apos;ll hear back from one of the two people who will actually build
              it.
            </p>
            <div className="mt-10" data-reveal="up">
              {email || isDev ? (
                <Channel label="Email">
                  {email ? (
                    <a href={email} className="link-static break-all text-[1.125rem]">
                      {contact.email}
                    </a>
                  ) : (
                    <ConfigSlot label="Email" />
                  )}
                </Channel>
              ) : null}
              {whatsapp || isDev ? (
                <Channel label="WhatsApp">
                  {whatsapp ? (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-static text-[1.125rem]">
                      {whatsappDisplay()}
                    </a>
                  ) : (
                    <ConfigSlot label="WhatsApp" />
                  )}
                </Channel>
              ) : null}
              {configuredSocials.length || isDev ? (
                <Channel label="Social">
                  {configuredSocials.length ? (
                    <ul className="flex flex-wrap gap-x-5 gap-y-1">
                      {configuredSocials.map((s) => (
                        <li key={s.label}>
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-static">
                            {s.label} ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ConfigSlot label="Social links" />
                  )}
                </Channel>
              ) : null}
            </div>
            <EnquiryLights />
            </div>
          </aside>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
