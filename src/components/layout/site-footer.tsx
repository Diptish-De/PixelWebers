import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { siteConfig } from "@/config/site";
import { configuredSocials, contact, mailtoHref } from "@/lib/config";
import { BackToTop, LocalTime } from "./footer-bits";

/** Cached so the year is part of the static shell (Cache Components forbids raw `new Date()` here). */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const email = mailtoHref();

  return (
    <footer className="theme-dark">
      <div className="shell">
        <div className="grid gap-10 border-t border-line py-12 md:grid-cols-12 md:gap-(--gutter) md:py-16">
          <div className="md:col-span-5">
            <Link href="/" aria-label="PixelWebers, home" className="inline-block text-[1.6rem]">
              <Wordmark />
            </Link>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] text-fg-muted">
              {siteConfig.shortDescription} Based in {siteConfig.location.country}, working with clients
              anywhere.
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <ul className="space-y-1.5 text-[0.9375rem]">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/work" className="link">
                  All projects
                </Link>
              </li>
            </ul>
          </nav>
          <div className="md:col-span-3">
            <ul className="space-y-1.5 text-[0.9375rem]">
              {email ? (
                <li>
                  <a href={email} className="link break-all">
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {configuredSocials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                    {s.label} ↗
                  </a>
                </li>
              ))}
              <li className="text-fg-muted">
                {siteConfig.location.country} · <LocalTime />
              </li>
            </ul>
          </div>
          <div className="md:col-span-1 md:justify-self-end">
            <BackToTop />
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-line py-6 text-[0.8125rem] text-fg-muted sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.brandLine}</p>
        </div>
        <div className="footer-mark" aria-hidden="true">
          <Wordmark />
        </div>
      </div>
    </footer>
  );
}
