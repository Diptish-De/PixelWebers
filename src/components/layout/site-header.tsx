"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/wordmark";
import { RollLabel } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { ActiveNavList, NavList } from "./nav-links";
import { MobileMenu } from "./mobile-menu";

/**
 * Fixed header drawn in pure white with `mix-blend-mode: difference`, so it inverts against
 * whatever it crosses: bone on the dark field, ink on the light section. Hides while scrolling
 * down, returns on the way up. Kept static during page transitions (view-transition-name).
 */
export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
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
        if (Math.abs(y - lastY) > 8) {
          setHidden(y > 640 && y > lastY);
          lastY = y;
        }
      });
    };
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
        className="t-label sr-only rounded-full bg-bone px-4 py-3 text-void focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]"
      >
        Skip to content
      </a>
      {/* The blend mode sits on the header itself: it is the stacking context that composites with the page. */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-white mix-blend-difference transition-transform duration-700 ease-[var(--ease-out-expo)]",
          hidden && !menuOpen && "-translate-y-full",
        )}
        style={{ viewTransitionName: "site-header" }}
      >
        <div className="shell flex h-(--nav-h) items-center justify-between gap-6">
          <Link
            href="/"
            className="-m-2 p-2 text-[1.45rem]"
            aria-label="PixelWebers, home"
            onClick={() => setMenuOpen(false)}
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <Suspense fallback={<NavList active={null} />}>
              <ActiveNavList />
            </Suspense>
          </nav>

          <div className="flex items-center gap-2">
            {siteConfig.availability ? (
              <p className="t-label mr-3 hidden items-center gap-2 lg:flex">
                <span className="live-dot inline-block size-1.5 rounded-full bg-white" aria-hidden="true" />
                {siteConfig.availability.label}
              </p>
            ) : null}
            <Link
              href={siteConfig.cta.href}
              className="btn btn-sm hidden bg-white text-black sm:inline-flex"
            >
              <RollLabel>{siteConfig.cta.label}</RollLabel>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="group -mr-2 flex h-11 items-center gap-3 px-2 font-display text-[0.9375rem] font-semibold md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="relative block h-4 overflow-hidden leading-4">
                <span
                  className={cn(
                    "block transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    menuOpen && "-translate-y-4",
                  )}
                >
                  <span className="block h-4">Menu</span>
                  <span className="block h-4">Close</span>
                </span>
              </span>
              <span className="relative block size-5" aria-hidden="true">
                <span
                  className={cn(
                    "absolute left-0 top-[6px] h-[1.5px] w-5 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    menuOpen && "translate-y-[3.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[13px] h-[1.5px] w-5 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    menuOpen ? "-translate-y-[3.5px] -rotate-45" : "origin-right scale-x-[0.6]",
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
