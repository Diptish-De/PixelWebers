"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { getLenis } from "@/components/motion/smooth-scroll";
import { siteConfig } from "@/config/site";

/** Studio local time, a small human detail for clients in other time zones. Client-only. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: siteConfig.location.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"} {siteConfig.location.timeZoneLabel}
    </span>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.6 });
        else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        // Return keyboard focus to the top of the document.
        window.setTimeout(() => document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true }), reduce ? 0 : 1600);
      }}
      className="group t-label inline-flex items-center gap-3 text-fg"
    >
      Back to top
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-fg text-bg">
        <ArrowUp
          className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-10 group-focus-visible:-translate-y-10"
          strokeWidth={2}
          aria-hidden="true"
        />
        <ArrowUp
          className="absolute left-3 top-3 size-4 translate-y-10 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
          strokeWidth={2}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
