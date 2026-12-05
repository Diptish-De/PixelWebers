"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";
import { Triad } from "@/components/brand/wordmark";
import { lockScroll, scrollToId } from "@/components/motion/smooth-scroll";
import { ButtonInner } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { configuredSocials, contact, mailtoHref, whatsappHref } from "@/lib/config";

const COLS = 6;
const ROWS = 11;
const MAX_D = ROWS - 1 + COLS - 1;
const EASE = [0.16, 1, 0.3, 1] as const;

/** Diagonal distance from the top-right corner, where the toggle lives. */
const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
  const row = Math.floor(i / COLS);
  const col = i % COLS;
  return row + (COLS - 1 - col);
});

const cellVariants: Variants = {
  closed: (d: number) => ({
    scale: 0,
    transition: { duration: 0.32, delay: (MAX_D - d) * 0.014, ease: EASE },
  }),
  open: (d: number) => ({
    scale: 1.04,
    transition: { duration: 0.42, delay: d * 0.022, ease: EASE },
  }),
};

type Props = {
  open: boolean;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

/**
 * Full-screen mobile menu. Opens with a pixel-mosaic wipe from the toggle's corner,
 * then the links rise in. Traps focus, closes on Escape, locks page scroll.
 */
export function MobileMenu({ open, onClose, toggleRef }: Props) {
  const reduce = useReducedMotionSafe();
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

    const t = window.setTimeout(() => focusables()[1]?.focus(), 350);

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
        if (scrollToId(hash, { focus: false })) history.replaceState(null, "", `/#${hash}`);
      }, 60);
    } else {
      onClose();
    }
  };

  const email = mailtoHref();
  const whatsapp = whatsappHref();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-lenis-prevent
          className="theme-dark fixed inset-0 z-40 overflow-y-auto bg-transparent md:hidden"
          initial={reduce ? { opacity: 0 } : undefined}
          animate={reduce ? { opacity: 1 } : undefined}
          exit={reduce ? { opacity: 0 } : { transition: { duration: 0.5 } }}
        >
          {/* Pixel mosaic */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS}, 1fr)`,
            }}
          >
            {cells.map((d, i) =>
              reduce ? (
                <span key={i} className="bg-night" />
              ) : (
                <motion.span
                  key={i}
                  className="bg-night"
                  custom={d}
                  variants={cellVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                />
              ),
            )}
          </div>

          <motion.div
            ref={panelRef}
            className="shell relative flex min-h-full flex-col pb-10 pt-[calc(var(--nav-h)+2.5rem)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: reduce ? 0 : 0.28, duration: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <nav aria-label="Mobile">
              <ul className="border-t border-line">
                {siteConfig.nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-line">
                    <motion.div
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: 0, transition: { delay: reduce ? 0 : 0.32 + i * 0.06, duration: 0.7, ease: EASE } }}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNav(e, item.href)}
                        className="flex items-baseline justify-between py-4 font-display text-[clamp(2.8rem,14vw,4.8rem)] font-extrabold uppercase leading-[0.86] text-bone [font-variation-settings:'wdth'_72] active:text-rgb-g"
                      >
                        {item.label}
                        <span className="t-label tabular-nums text-fg-muted">0{i + 1}</span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-8"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 0.6, duration: 0.6, ease: EASE } }}
            >
              <Link
                href={siteConfig.cta.href}
                onClick={(e) => handleNav(e, siteConfig.cta.href)}
                className="btn btn-solid w-full justify-between"
              >
                <ButtonInner>{siteConfig.cta.label}</ButtonInner>
              </Link>
            </motion.div>

            <div className="mt-auto grid grid-cols-2 gap-6 pt-12 text-[0.9375rem]">
              <div>
                <p className="t-label mb-3 text-fg-muted">Say hello</p>
                <ul className="space-y-1.5">
                  {email ? (
                    <li>
                      <a href={email} className="link-underline text-bone">
                        Email
                      </a>
                    </li>
                  ) : null}
                  {whatsapp ? (
                    <li>
                      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-underline text-bone">
                        WhatsApp
                      </a>
                    </li>
                  ) : null}
                  {!contact.email && !contact.whatsappDigits ? (
                    <li>
                      <Link
                        href="/#contact"
                        onClick={(e) => handleNav(e, "/#contact")}
                        className="link-underline text-bone"
                      >
                        Enquiry form
                      </Link>
                    </li>
                  ) : null}
                </ul>
              </div>
              {configuredSocials.length ? (
                <div>
                  <p className="t-label mb-3 text-fg-muted">Follow</p>
                  <ul className="space-y-1.5">
                    {configuredSocials.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-bone">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  <p className="t-label mb-3 text-fg-muted">Studio</p>
                  <p className="text-bone">{siteConfig.location.country}</p>
                </div>
              )}
            </div>
            <p className="t-label mt-10 flex items-center gap-2 text-fg-muted">
              <Triad className="text-[0.9rem]" />
              {siteConfig.brandLine}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
