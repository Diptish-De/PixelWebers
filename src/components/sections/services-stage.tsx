"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Vessel, cq } from "@/components/work/art/primitives";
import { servicePillars } from "@/data/services";
import { StartProjectButton } from "./start-project-button";

const LAST = servicePillars.length - 1;
const clamp = (n: number, max = 1) => Math.max(0, Math.min(max, n));

const PRODUCTS = [
  { kind: "vase", name: "Ridge Vase", price: "₹2,400", color: "#7e8c6a", bg: "#e3d5c1" },
  { kind: "mug", name: "Morning Mug", price: "₹950", color: "#2a2522", bg: "#ebcfc2" },
  { kind: "bowl", name: "Low Bowl", price: "₹1,350", color: "#d9a48f", bg: "#e9e1d4" },
] as const;

const plate = (n: number) => ({ "--n": n }) as CSSProperties;

/** One concept brand as four plates in space. `--q` (0 to 3) says how many have landed. */
function Stack() {
  return (
    <div className="svc-scene" aria-hidden="true">
      <div className="svc-turn">
        <div className="svc-plate svc-p-brand" style={plate(0)}>
          <Vessel kind="vase" color="#46532f" className="h-[46%]" />
          <span style={{ fontFamily: "var(--font-geist)", fontWeight: 700, fontSize: cq(17), letterSpacing: "-0.06em", lineHeight: 1 }}>halden</span>
        </div>
        <div className="svc-plate svc-p-site" style={plate(1)}>
          <Image src="/work/halden/cover.jpg" alt="" fill sizes="(min-width: 768px) 60vw, 110vw" />
        </div>
        <div className="svc-plate svc-p-shop" style={plate(2)}>
          {PRODUCTS.map((p) => (
            <div key={p.name} className="svc-card">
              <div className="grid flex-1 place-items-center" style={{ background: p.bg }}>
                <Vessel kind={p.kind} color={p.color} className="h-[17cqw]" />
              </div>
              <div style={{ padding: cq(1.6), fontSize: cq(2), lineHeight: 1.3 }}>
                <p className="font-medium">{p.name}</p>
                <p>{p.price}</p>
                <p className="svc-buy">Add to bag</p>
              </div>
            </div>
          ))}
        </div>
        <div className="svc-plate svc-p-care" style={plate(3)}>
          {servicePillars[LAST].services.slice(0, 4).map((s) => (
            <p key={s} className="svc-pill">
              <span>
                <Check strokeWidth={3.5} />
              </span>
              {s}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * The four services as a pinned, full-screen scene: each stretch of scrolling drops the next layer
 * onto the brand and turns the room its colour. The track's height sets how long it lasts.
 */
export function ServicesStage() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const run = el.offsetHeight - window.innerHeight;
      const raw = clamp(clamp(-el.getBoundingClientRect().top / run) * (LAST + 0.7) - 0.35, LAST);
      // Each layer moves in the middle of its stretch and rests at either end.
      const n = Math.floor(raw);
      const t = clamp((raw - n - 0.15) / 0.7);
      el.style.setProperty("--q", (n + t * t * (3 - 2 * t)).toFixed(4));
      setActive(Math.round(raw));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    const tilt = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    el.addEventListener("pointermove", tilt);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      el.removeEventListener("pointermove", tilt);
    };
  }, []);

  function goTo(i: number) {
    const el = track.current;
    if (!el) return;
    const run = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + run * ((i + 0.35) / (LAST + 0.7)) });
  }

  return (
    <div ref={track} className="svc-track">
      <div className="svc-pin" data-tone={servicePillars[active].id}>
        <Stack />

        <div className="shell svc-copy">
          {servicePillars.map((p, i) => (
            <div key={p.id} className="svc-body" data-open={i === active || undefined}>
              <h3 className="t-h1">{p.title}</h3>
              <p className="t-lead mt-4 max-w-[34ch] md:mt-6">{p.description}</p>
              <ul className="mt-5 hidden max-w-[30rem] flex-wrap gap-2 sm:flex">
                {p.services.map((s) => (
                  <li key={s} className="svc-tag">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-5 md:mt-8">
                <StartProjectButton enquiryType={p.enquiryType}>
                  Start a {p.title.split(" ")[0].toLowerCase()} project
                </StartProjectButton>
              </div>
            </div>
          ))}
        </div>

        <div className="shell svc-steps">
          {servicePillars.map((p, i) => (
            <button key={p.id} type="button" onClick={() => goTo(i)} aria-current={i === active ? "step" : undefined} aria-label={p.title}>
              <i style={{ "--n": i } as CSSProperties} />
              <span className="t-label hidden md:block">{p.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
