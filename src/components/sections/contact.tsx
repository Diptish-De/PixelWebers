import { KineticText } from "@/components/motion/kinetic-text";
import { ConfigSlot } from "@/components/ui/config-slot";
import { SectionLabel } from "@/components/ui/section-label";
import { configuredSocials, contact, isDev, mailtoHref, whatsappDisplay, whatsappHref } from "@/lib/config";
import { EnquiryForm } from "./enquiry-form";

/** A contact row. Unconfigured rows render only in development, where the ConfigSlot marker is useful. */
function Channel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-5">
      <p className="t-label text-fg-muted">{label}</p>
      <div className="mt-2 text-[1.0625rem] text-fg">{children}</div>
    </div>
  );
}

export function Contact() {
  const email = mailtoHref("New project enquiry");
  const whatsapp = whatsappHref("Hi PixelWebers, I'd like to talk about a project.");

  return (
    <section id="contact" data-nav="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden">
      <div className="shell">
        <SectionLabel index="10">Start a project</SectionLabel>
        <KineticText
          id="contact-title"
          entrance="reveal"
          className="t-display mt-8"
          base={66}
          peak={122}
          lines={[
            "Good ideas",
            { text: "start with a", className: "md:pl-[1.3em]" },
            { text: "conversation.", className: "chroma-soft md:pl-[0.5em]" },
          ]}
        />

        <div className="grid-shell mt-16 gap-y-14 md:mt-24">
          <aside className="col-span-4 md:col-span-4" aria-label="Other ways to reach us">
            <p className="t-lead text-fg" data-reveal="up">
              Have a project in mind? Tell us what you&apos;re building. Let&apos;s make something worth
              remembering.
            </p>
            <div className="mt-10" data-reveal="up">
              {email || isDev ? (
              <Channel label="Email">
                {email ? (
                  <a href={email} className="link-underline break-all">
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
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-underline">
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
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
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
              <div className="border-t border-line pt-5">
                <p className="flex items-start gap-3 text-[0.9375rem] text-fg-muted">
                  <span className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-rgb-g" aria-hidden="true" />
                  Every message is read and answered by one of the two founders.
                </p>
              </div>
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
