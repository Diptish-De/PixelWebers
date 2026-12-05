"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { SectionLabel } from "@/components/ui/section-label";
import { aboutStory } from "@/data/studio";
import { cn } from "@/lib/cn";

const story = aboutStory.blocks[0];
/** Words that carry the point get the wide cut of the typeface when they light up. */
const EMPHASIS = new Set(["considered", "specific"]);
const STRUCK = new Set(["templates,", "photos,", "ideas."]);

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const lit = useTransform(progress, range, [0.16, 1], { clamp: true });
  return (
    <motion.span className={cn("lit-word", className)} style={{ "--lit": lit } as unknown as CSSProperties}>
      {children}
    </motion.span>
  );
}

/**
 * Why the studio exists, lit word by word as it scrolls through the viewport.
 * The dim state applies only with JavaScript (html.js), so the text is always readable.
 */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.5"] });
  const words = story.body.split(" ");
  const n = words.length;

  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="section-y relative">
      <div className="shell">
        <div className="grid-shell gap-y-10">
          <div className="col-span-4 md:col-span-3">
            <SectionLabel index="01">{story.title}</SectionLabel>
            <h2 id="manifesto-title" className="sr-only">
              {story.title}
            </h2>
          </div>
          <div className="col-span-4 md:col-span-9">
            <p
              ref={ref}
              className="font-display text-[clamp(2rem,4.6vw,5.1rem)] font-semibold leading-[1.02] tracking-[-0.03em] [font-variation-settings:'wdth'_88]"
            >
              {words.map((w, i) => {
                const clean = w.toLowerCase().replace(/[^a-z]/g, "");
                return (
                  <span key={i}>
                    <Word
                      progress={scrollYProgress}
                      range={[i / n, Math.min(1, (i + 1.5) / n)]}
                      className={cn(
                        EMPHASIS.has(clean) && "lit-wide chroma-soft",
                        STRUCK.has(w) && "lit-strike",
                      )}
                    >
                      {w}
                    </Word>{" "}
                  </span>
                );
              })}
            </p>
            <div className="mt-14 grid gap-8 border-t border-line pt-8 md:grid-cols-9 md:gap-(--gutter)">
              <p className="t-label text-fg-muted md:col-span-3" data-reveal="fade">
                PixelWebers · Two partners · One standard
              </p>
              <p className="md:col-span-6" data-reveal="up">
                <a href="#about" className="t-label link-underline-static pb-1 text-fg">
                  More about the studio ↓
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
