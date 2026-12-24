"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/wordmark";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { ActiveNavList, NavList } from "./nav-links";
import { MobileMenu } from "./mobile-menu";

/**
 * Fixed header on paper. Gains a hairline once the page scrolls, steps out of the way while
 * scrolling down and returns on the way up. Kept static during page transitions.
 */
export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // True until the home hero has scrolled away; the header wears the hero's colours meanwhile.
  const [overHero, setOverHero] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        setScrolled(y > 8);
        const hero = document.getElementById("top");
        setOverHero(!hero || hero.getBoundingClientRect().bottom > 68);
        if (Math.abs(y - lastY) > 8) {
          setHidden(y > 480 && y > lastY);
          lastY = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <a
        href="#main"
        className="t-label sr-only rounded-full bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <header
        data-over-hero={(overHero && !menuOpen) || undefined}
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)]",
          scrolled && "bg-bg/85 backdrop-blur-md shadow-[0_1px_0_0_var(--line)]",
          hidden && !menuOpen && "-translate-y-full",
        )}
        style={{ viewTransitionName: "site-header" }}
      >
        <div className="shell flex h-(--nav-h) items-center justify-between gap-6">
          <Link
            href="/"
            className="site-logo -mx-2.5 px-2.5 py-2 text-[1.35rem]"
            aria-label="PixelWebers, home"
            onClick={() => setMenuOpen(false)}
          >
            <Wordmark />
          </Link>

          <div className="flex items-center gap-6">
            <nav aria-label="Primary" className="hidden md:block">
              <Suspense fallback={<NavList active={null} />}>
                <ActiveNavList />
              </Suspense>
            </nav>
            <Link href={siteConfig.cta.href} className="btn btn-solid btn-sm hidden sm:inline-flex">
              {siteConfig.cta.label}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="-mr-2 flex h-11 items-center gap-2.5 px-2 text-[0.9375rem] font-medium md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? "Close" : "Menu"}
              <span className="relative block size-4" aria-hidden="true">
                <span
                  className={cn(
                    "absolute left-0 top-[5px] h-[1.5px] w-4 bg-current transition-transform duration-300",
                    menuOpen && "translate-y-[2.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[10px] h-[1.5px] w-4 bg-current transition-transform duration-300",
                    menuOpen && "-translate-y-[2.5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} toggleRef={toggleRef} />
    </>
  );
}
