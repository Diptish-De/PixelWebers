"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Tracks which home-page area is in view. Sections opt in with `data-nav="<section>"`. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    if (!els.length) return;
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target, e.isIntersecting);
        const current = els.find((el) => visible.get(el));
        setActive(current ? current.dataset.nav || null : null);
      },
      { rootMargin: "-45% 0px -54% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

export function NavList({ active }: { active: string | null }) {
  return (
    <ul className="flex items-center gap-1">
      {siteConfig.nav.map((item) => {
        const isActive = active === item.section;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-2 px-3 py-2 text-[0.9375rem] font-medium transition-colors duration-300",
                isActive ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block size-1.5 rounded-full bg-current transition-transform duration-300",
                  isActive ? "scale-100" : "scale-0",
                )}
              />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Nav list with route + scroll-spy active state. Must be rendered inside <Suspense>. */
export function ActiveNavList() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const scrollActive = useActiveSection(onHome);
  const routeActive = siteConfig.nav.find((n) => n.route && pathname.startsWith(n.route))?.section ?? null;
  return <NavList active={onHome ? scrollActive : routeActive} />;
}
