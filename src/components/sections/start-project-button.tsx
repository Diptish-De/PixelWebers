"use client";

import { ArrowRight } from "lucide-react";
import { scrollToId } from "@/lib/scroll";

export const PRESELECT_EVENT = "pw:preselect-project-type";

/** Pre-selects a project type in the enquiry form, then takes the visitor there. */
export function StartProjectButton({ enquiryType, children }: { enquiryType: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(PRESELECT_EVENT, { detail: enquiryType }));
        scrollToId("contact");
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.setTimeout(
          () => document.getElementById("enquiry-name")?.focus({ preventScroll: true }),
          smooth ? 900 : 0,
        );
      }}
      className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium"
    >
      <span className="link-static">{children}</span>
      <ArrowRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
}
