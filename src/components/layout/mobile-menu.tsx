"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { ArrowRight } from "lucide-react";
import { Triad } from "@/components/brand/wordmark";
import { siteConfig } from "@/config/site";
import { configuredSocials, mailtoHref, whatsappHref } from "@/lib/config";
import { lockScroll, scrollToId } from "@/lib/scroll";

type Props = {
  open: boolean;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

/** Full-screen mobile menu under the header. Traps focus, closes on Escape, locks page scroll. */
export function MobileMenu({ open, onClose, toggleRef }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);

    const focusables = () => {
      const inPanel = panelRef.current
        ? Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
        : [];
      return toggleRef.current ? [toggleRef.current, ...inPanel] : inPanel;
    };

    const t = window.setTimeout(() => focusables()[1]?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 48rem)").matches) onClose();
    };

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(t);
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose, toggleRef]);

  /** Same-page anchors: close first (releasing the scroll lock), then scroll. */
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const hash = href.split("#")[1];
    if (window.location.pathname === "/" && hash) {
      e.preventDefault();
      onClose();
      window.setTimeout(() => {
        if (scrollToId(hash)) history.replaceState(null, "", `/#${hash}`);
      }, 30);
    } else {
      onClose();
    }
  };

  if (!open) return null;

  const email = mailtoHref();
  const whatsapp = whatsappHref();

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-40 overflow-y-auto bg-paper md:hidden"
    >
      <div ref={panelRef} className="shell flex min-h-full flex-col pb-10 pt-[calc(var(--nav-h)+2rem)]">
        <nav aria-label="Mobile">
          <ul>
            {siteConfig.nav.map((item, i) => (
              <li key={item.href} className="enter border-b border-line" style={{ "--d": `${i * 50}ms` } as React.CSSProperties}>
                <Link
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className="flex items-baseline justify-between py-4 text-[2.5rem] font-medium leading-none tracking-[-0.04em]"
                >
                  {item.label}
                  <span className="t-label tabular-nums text-fg-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={siteConfig.cta.href}
          onClick={(e) => handleNav(e, siteConfig.cta.href)}
          className="btn btn-solid mt-8 w-full justify-between"
        >
          {siteConfig.cta.label}
          <ArrowRight strokeWidth={1.75} aria-hidden="true" />
        </Link>

        <div className="mt-auto grid grid-cols-2 gap-6 pt-12 text-[0.9375rem]">
          <div>
            <p className="t-label mb-2 text-fg-muted">Say hello</p>
            <ul className="space-y-1">
              {email ? (
                <li>
                  <a href={email} className="link">
                    Email
                  </a>
                </li>
              ) : null}
              {whatsapp ? (
                <li>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link">
                    WhatsApp
                  </a>
                </li>
              ) : null}
              <li>
                <Link href="/#contact" onClick={(e) => handleNav(e, "/#contact")} className="link">
                  Enquiry form
                </Link>
              </li>
            </ul>
          </div>
          {configuredSocials.length ? (
            <div>
              <p className="t-label mb-2 text-fg-muted">Follow</p>
              <ul className="space-y-1">
                {configuredSocials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div>
              <p className="t-label mb-2 text-fg-muted">Studio</p>
              <p>{siteConfig.location.country}</p>
            </div>
          )}
        </div>
        <p className="t-label mt-10 flex items-center gap-2 text-fg-muted">
          <Triad />
          {siteConfig.brandLine}
        </p>
      </div>
    </div>
  );
}
