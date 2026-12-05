"use client";

import { useId, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { scrollToId } from "@/components/motion/smooth-scroll";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";
import { ButtonInner } from "@/components/ui/button-link";
import type { ServicePillar } from "@/data/services";
import { cn } from "@/lib/cn";
import { ServiceGlyph } from "./service-glyph";

export const PRESELECT_EVENT = "pw:preselect-project-type";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Each discipline owns one channel of light. */
const ACCENT: Record<ServicePillar["id"], string> = {
  brand: "var(--color-rgb-r)",
  digital: "var(--color-rgb-g)",
  commerce: "var(--color-rgb-b)",
  growth: "var(--color-bone)",
};

export function ServicesAccordion({ pillars }: { pillars: ServicePillar[] }) {
  const [open, setOpen] = useState<string>(pillars[0]?.id ?? "");
  const reduce = useReducedMotionSafe();
  const baseId = useId();

  const startProject = (p: ServicePillar) => {
    window.dispatchEvent(new CustomEvent(PRESELECT_EVENT, { detail: p.enquiryType }));
    scrollToId("contact", { focus: false });
    window.setTimeout(() => document.getElementById("enquiry-name")?.focus({ preventScroll: true }), reduce ? 0 : 1200);
  };

  return (
    <ul className="border-t border-line">
      {pillars.map((p) => {
        const isOpen = p.id === open;
        const panelId = `${baseId}-${p.id}-panel`;
        const buttonId = `${baseId}-${p.id}-button`;
        return (
          <li
            key={p.id}
            className="service-row border-b border-line"
            data-open={isOpen || undefined}
            style={{ "--accent": ACCENT[p.id] } as CSSProperties}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? "" : p.id)}
                className="group relative flex w-full items-center gap-4 overflow-hidden py-6 text-left md:gap-10 md:py-8"
              >
                <span className="service-scan" aria-hidden="true" />
                <span className="t-label relative w-10 shrink-0 tabular-nums text-fg-muted transition-colors duration-500 group-hover:text-[var(--accent)] group-data-[open]:text-[var(--accent)]">
                  {p.index}
                </span>
                <span className="service-title relative flex-1 font-display text-[clamp(2.1rem,6.2vw,6.6rem)] font-extrabold uppercase leading-[0.86]">
                  {p.title}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative grid size-12 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color] duration-500 ease-[var(--ease-out-expo)]",
                    isOpen ? "border-fg bg-fg text-bg" : "border-line text-fg group-hover:border-fg",
                  )}
                >
                  <Plus
                    className={cn("size-5 transition-transform duration-500 ease-[var(--ease-out-expo)]", isOpen && "rotate-45")}
                    strokeWidth={1.5}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-10 pb-12 md:grid-cols-12 md:gap-(--gutter) md:pl-[calc(2.5rem+2.5rem)]">
                    <div className="md:col-span-5">
                      <p className="t-lead">{p.description}</p>
                      <p className="mt-5 text-fg-muted">
                        <span className="text-fg">Ideal for:</span> {p.idealFor}
                      </p>
                      <button type="button" onClick={() => startProject(p)} className="btn btn-solid mt-8">
                        <ButtonInner icon={<ArrowRight strokeWidth={1.75} />}>
                          Start a {p.title.split(" ")[0].toLowerCase()} project
                        </ButtonInner>
                      </button>
                    </div>
                    <ul className="content-start md:col-span-4">
                      {p.services.map((s, i) => (
                        <li key={s} className="flex items-center gap-4 border-t border-line py-3">
                          <span className="t-label w-6 tabular-nums text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="hidden md:col-span-3 md:block">
                      <div className="relative aspect-square w-full rounded-[3px] border border-line p-6 text-fg">
                        <span className="t-label absolute left-3 top-3 text-fg-muted">Fig. {p.index}</span>
                        <ServiceGlyph id={p.id} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
