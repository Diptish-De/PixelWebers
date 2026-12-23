"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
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
        window.scrollTo({ top: 0 });
        // Return keyboard focus to the top of the document.
        document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true });
      }}
      className="group grid size-11 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--fg)]"
      aria-label="Back to top"
    >
      <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
