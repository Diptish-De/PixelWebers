import Link from "next/link";
import { Triad } from "@/components/brand/wordmark";
import { KineticText } from "@/components/motion/kinetic-text";
import { ButtonLink } from "@/components/ui/button-link";
import { ConfigSlot } from "@/components/ui/config-slot";
import { siteConfig } from "@/config/site";
import { servicePillars } from "@/data/services";
import { configuredSocials, contact, isDev, mailtoHref, whatsappDisplay, whatsappHref } from "@/lib/config";
import { BackToTop, LocalTime } from "./footer-bits";

/** Cached so the year is part of the static shell (Cache Components forbids raw `new Date()` here). */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="t-label mb-5 font-medium text-fg-muted">{title}</h2>
      <ul className="space-y-2.5 text-[0.9375rem]">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  const email = mailtoHref();
  const whatsapp = whatsappHref();

  return (
    <footer className="relative overflow-hidden" aria-labelledby="footer-title">
      <div className="shell">
        {/* Closing statement */}
        <div className="grid-shell border-t border-line pb-16 pt-20 md:pb-24 md:pt-28">
          <div className="col-span-4 md:col-span-7">
            <KineticText
              id="footer-title"
              entrance="reveal"
              className="t-h1"
              base={80}
              peak={122}
              lines={["Have something", { text: "worth building?", className: "chroma-soft" }]}
            />
          </div>
          <div className="col-span-4 mt-10 flex flex-col justify-end gap-8 md:col-span-4 md:col-start-9 md:mt-0">
            <p className="t-lead text-fg-muted" data-reveal="up">
              Tell us about it. You&apos;ll hear back from one of the two people who will actually build it.
            </p>
            <div data-reveal="up" style={{ ["--reveal-delay" as string]: "120ms" }}>
              <ButtonLink href={siteConfig.cta.href}>
                {siteConfig.cta.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Index */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line py-14 md:grid-cols-12 md:gap-x-(--gutter)">
          <div className="col-span-2 md:col-span-4">
            <p className="max-w-xs text-[0.9375rem] leading-relaxed text-fg-muted">
              {siteConfig.shortDescription} Based in {siteConfig.location.country}, working with
              clients wherever they are.
            </p>
          </div>
          <div className="md:col-span-2 md:col-start-5">
            <FooterColumn title="Navigate">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/work" className="link-underline text-fg">
                  All projects
                </Link>
              </li>
            </FooterColumn>
          </div>
          <div className="md:col-span-2">
            <FooterColumn title="Services">
              {servicePillars.map((p) => (
                <li key={p.id}>
                  <Link href="/#services" className="link-underline text-fg">
                    {p.title}
                  </Link>
                </li>
              ))}
            </FooterColumn>
          </div>
          <div className="md:col-span-2">
            <FooterColumn title="Contact">
              {email || isDev ? (
                <li>
                  {email ? (
                    <a href={email} className="link-underline break-all text-fg">
                      {contact.email}
                    </a>
                  ) : (
                    <ConfigSlot label="Email" />
                  )}
                </li>
              ) : null}
              {whatsapp || isDev ? (
                <li>
                  {whatsapp ? (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-underline text-fg">
                      WhatsApp {whatsappDisplay()}
                    </a>
                  ) : (
                    <ConfigSlot label="WhatsApp" />
                  )}
                </li>
              ) : null}
              <li>
                <Link href="/#contact" className="link-underline text-fg">
                  Enquiry form
                </Link>
              </li>
            </FooterColumn>
          </div>
          {/* Unconfigured socials render only in development (as a ConfigSlot marker). */}
          {configuredSocials.length || isDev ? (
          <div className="md:col-span-2">
            <FooterColumn title="Social">
              {configuredSocials.length ? (
                configuredSocials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-fg">
                      {s.label} ↗
                    </a>
                  </li>
                ))
              ) : (
                <li>
                  <ConfigSlot label="Social links" />
                </li>
              )}
            </FooterColumn>
          </div>
          ) : null}
        </div>
      </div>

      {/* Oversized wordmark: stretches under the cursor like the hero type */}
      <div className="shell select-none overflow-hidden" aria-hidden="true">
        <KineticText
          as="p"
          entrance="reveal"
          className="footer-mark font-display font-extrabold lowercase leading-[0.78] tracking-[-0.035em]"
          base={82}
          peak={125}
          radius={0.18}
          lines={["pixelwebers"]}
          after={<Triad className="ml-[0.06em] text-[0.82em]" />}
        />
      </div>

      <div className="shell">
        <div className="flex flex-col gap-6 border-t border-line py-8 text-[0.8125rem] text-fg-muted md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p className="t-label flex items-center gap-2">
            <Triad className="text-[0.85rem]" />
            {siteConfig.brandLine}
          </p>
          <p>
            {siteConfig.location.country} · <LocalTime />
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
