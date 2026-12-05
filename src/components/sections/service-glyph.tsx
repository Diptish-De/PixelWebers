"use client";

import { motion, type Transition } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";
import type { ServicePillar } from "@/data/services";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Line-drawn emblem for each service pillar. Redraws when the pillar becomes active.
 * `initial` is identical on server and client (no hydration drift); reduced motion only zeroes durations.
 */
export function ServiceGlyph({ id }: { id: ServicePillar["id"] }) {
  const reduce = useReducedMotionSafe();
  const t = (transition: Transition): Transition => (reduce ? { duration: 0 } : transition);

  /** Stroke draw-in. `o` is the resting opacity, animated rather than set as an attribute so it isn't overridden. */
  const draw = (delay = 0, o = 1) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: o },
    transition: t({ duration: 1.1, delay, ease: EASE }),
  });
  /** Fade only: for dashed strokes, where pathLength would overwrite the dash pattern. */
  const fade = (delay = 0, o = 1) => ({
    initial: { opacity: 0 },
    animate: { opacity: o },
    transition: t({ duration: 0.8, delay, ease: EASE }),
  });
  const pop = (delay: number, damping: number) => ({
    initial: { scale: 0 },
    animate: { scale: 1 },
    transition: t({ delay, type: "spring", stiffness: 300, damping }),
  });
  const stroke = { stroke: "currentColor", strokeWidth: 1.25, fill: "none", vectorEffect: "non-scaling-stroke" as const };

  return (
    <svg viewBox="0 0 200 200" className="size-full" aria-hidden="true">
      {id === "brand" ? (
        <g>
          <motion.rect x="30" y="30" width="140" height="140" {...stroke} {...draw()} />
          <motion.circle cx="100" cy="100" r="70" {...stroke} {...draw(0.1)} />
          <motion.path d="M30 30 L170 170 M170 30 L30 170 M100 30 V170 M30 100 H170" {...stroke} {...draw(0.2, 0.4)} />
          <motion.path d="M62 128 V76 h22 a16 16 0 0 1 0 32 H62" {...stroke} strokeWidth={2} {...draw(0.35)} />
          <motion.rect x="118" y="118" width="14" height="14" className="glyph-accent" style={{ transformOrigin: "125px 125px" }} {...pop(0.9, 18)} />
        </g>
      ) : null}
      {id === "digital" ? (
        <g>
          <motion.rect x="22" y="40" width="156" height="120" {...stroke} {...draw()} />
          <motion.path d="M22 58 H178" {...stroke} {...draw(0.1)} />
          <motion.path d="M36 76 H112 M36 88 H96" {...stroke} strokeWidth={2} {...draw(0.25)} />
          <motion.rect x="36" y="102" width="56" height="44" {...stroke} {...draw(0.35)} />
          <motion.rect x="104" y="76" width="60" height="70" {...stroke} {...draw(0.45)} />
          <motion.rect x="30" y="47" width="5" height="5" className="glyph-accent" {...fade(0.8)} />
          <motion.path
            d="M140 128 l12 12 l-4 -14 l14 -2z"
            className="glyph-accent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t({ delay: 1, duration: 0.6, ease: EASE })}
          />
        </g>
      ) : null}
      {id === "commerce" ? (
        <g>
          <motion.path d="M50 70 H150 L142 170 H58 Z" {...stroke} {...draw()} />
          <motion.path d="M76 70 V58 a24 24 0 0 1 48 0 V70" {...stroke} {...draw(0.15)} />
          <motion.path d="M70 104 H130 M70 120 H112" {...stroke} {...draw(0.3, 0.5)} />
          <motion.g
            initial={{ rotate: -30, opacity: 0 }}
            animate={{ rotate: -12, opacity: 1 }}
            transition={t({ delay: 0.7, type: "spring", stiffness: 160, damping: 14 })}
            style={{ transformOrigin: "150px 60px" }}
          >
            <path d="M130 40 h38 v26 h-38 l-10 -13z" className="glyph-accent" />
            <circle cx="132" cy="53" r="3" fill="#111" />
          </motion.g>
        </g>
      ) : null}
      {id === "growth" ? (
        <g>
          <motion.path d="M24 170 H176 M24 30 V170" {...stroke} {...draw(0, 0.4)} />
          <motion.path d="M24 150 H58 V128 H92 V112 H126 V82 H160 V52" {...stroke} strokeWidth={2} {...draw(0.2)} />
          <motion.path d="M24 160 C70 150 110 120 160 60" {...stroke} strokeDasharray="3 5" {...fade(0.4, 0.6)} />
          <motion.rect x="153" y="45" width="14" height="14" className="glyph-accent" style={{ transformOrigin: "160px 52px" }} {...pop(1.1, 16)} />
        </g>
      ) : null}
    </svg>
  );
}
