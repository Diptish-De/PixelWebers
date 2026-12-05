"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const reduce = useReducedMotionSafe();
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li key={item.question} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="group flex w-full items-start gap-5 py-6 text-left md:gap-8 md:py-7"
              >
                <span className="t-label mt-[0.45em] w-6 shrink-0 tabular-nums text-fg-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-[clamp(1.2rem,1.9vw,1.65rem)] font-semibold leading-[1.2] tracking-[-0.02em] transition-[font-variation-settings] duration-700 ease-[var(--ease-out-expo)] [font-variation-settings:'wdth'_92] group-hover:[font-variation-settings:'wdth'_104]">
                  {item.question}
                </span>
                <span className="relative mt-1.5 grid size-9 shrink-0 place-items-center rounded-full" aria-hidden="true">
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span
                    className={cn(
                      "absolute h-3.5 w-px bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                      isOpen && "scale-y-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute inset-0 rounded-full transition-[box-shadow,background-color] duration-500",
                      isOpen ? "shadow-[inset_0_0_0_1px_var(--fg),-2px_0_0_0_var(--color-rgb-r),2px_0_0_0_var(--color-rgb-b)]" : "shadow-[inset_0_0_0_1px_var(--line)] group-hover:shadow-[inset_0_0_0_1px_var(--fg)]",
                    )}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="a"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-8 pl-11 pr-12 text-fg-muted md:pl-14">{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
