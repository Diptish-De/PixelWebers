"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useState } from "react";
import { Vessel, cq } from "@/components/work/art/primitives";
import { servicePillars, type ServicePillar } from "@/data/services";
import { StartProjectButton } from "./start-project-button";

/** Each discipline owns one channel of light; support is the ink that holds them together. */
const CHANNEL: Record<ServicePillar["id"], string> = {
  brand: "var(--color-rgb-r)",
  digital: "var(--color-rgb-g)",
  commerce: "var(--color-rgb-b)",
  growth: "var(--color-ink)",
};

const SWATCHES = ["#2a2522", "#7e8c6a", "#ebcfc2", "#e3d5c1", "#f6f0e8"];

/** The same (concept) ceramics brand, gaining a layer with every service. */
function Stage({ level }: { level: number }) {
  const on = (n: number) => (level >= n ? "" : undefined);
  return (
    <div className="art svc-stage" aria-hidden="true">
      {/* 1. Identity */}
      <div className="svc-brand" data-back={on(1)}>
        <Vessel kind="vase" color="#46532f" className="svc-mark" />
        <p style={{ fontFamily: "var(--font-geist)", fontWeight: 700, fontSize: cq(17), letterSpacing: "-0.06em", lineHeight: 1 }}>
          halden
        </p>
        <div className="flex" style={{ gap: cq(1.2), marginTop: cq(5) }}>
          {SWATCHES.map((c) => (
            <i key={c} className="block rounded-full" style={{ width: cq(6), height: cq(6), background: c }} />
          ))}
        </div>
      </div>
      {/* 2. Website */}
      <div className="svc-layer svc-site" data-on={on(1)}>
        <Image src="/work/halden/cover.jpg" alt="" fill sizes="(min-width: 1024px) 60vw, 110vw" className="svc-site-img" />
      </div>
      {/* 3. Shop */}
      <div className="svc-layer svc-shop" data-on={on(2)}>
        <div className="grid place-items-center" style={{ background: "#e3d5c1", height: cq(27) }}>
          <Vessel kind="vase" color="#7e8c6a" className="h-[82%]" />
        </div>
        <div style={{ padding: cq(2.4), fontFamily: "var(--font-geist)" }}>
          <p className="flex justify-between" style={{ fontSize: cq(2.4), fontWeight: 500 }}>
            <span>Ridge Vase</span>
            <span>₹2,400</span>
          </p>
          <p className="svc-buy" style={{ fontSize: cq(2.2), padding: cq(1.7), marginTop: cq(2.4) }}>
            Add to bag
          </p>
        </div>
      </div>
      {/* 4. Care */}
      <div className="svc-layer svc-care" data-on={on(3)}>
        {servicePillars[3].services.slice(0, 4).map((s, i) => (
          <p key={s} className="flex items-center" style={{ gap: cq(1.6), fontSize: cq(2.3), transitionDelay: `${i * 80}ms` }}>
            <span className="grid shrink-0 place-items-center rounded-full" style={{ width: cq(3.6), height: cq(3.6), background: "var(--color-rgb-g)", color: "#141413" }}>
              <Check style={{ width: "64%" }} strokeWidth={3} />
            </span>
            {s}
          </p>
        ))}
      </div>
    </div>
  );
}

export function ServicesStage() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid-12 mt-12 items-start gap-y-10 md:mt-20">
      <div className="col-span-4 md:col-span-12 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:order-2 lg:col-span-6 lg:col-start-7">
        <Stage level={active} />
        <p className="t-label mt-3 text-fg-muted">Shown on Halden, one of our concept projects</p>
      </div>

      <ul className="col-span-4 border-b border-line md:col-span-12 lg:order-1 lg:col-span-5">
        {servicePillars.map((p, i) => {
          const open = i === active;
          return (
            <li key={p.id} className="border-t border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`service-${p.id}`}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-center gap-4 py-5 text-left"
                >
                  <span className="svc-key" data-on={i <= active || undefined} style={{ background: CHANNEL[p.id] }} aria-hidden="true" />
                  <span className={`t-h2 transition-colors duration-300 ${open ? "" : "text-fg-muted group-hover:text-fg"}`}>{p.title}</span>
                </button>
              </h3>
              <div id={`service-${p.id}`} className="svc-body" data-open={open || undefined}>
                <div className="min-h-0 overflow-hidden">
                  <div className="pb-8 pl-[1.6rem]">
                    <p className="max-w-[46ch]">{p.description}</p>
                    <p className="mt-3 max-w-[46ch] text-[0.9375rem] text-fg-muted">
                      <span className="text-fg">Good for:</span> {p.idealFor}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.services.map((s) => (
                        <li key={s} className="tag">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <StartProjectButton enquiryType={p.enquiryType}>
                        Start a {p.title.split(" ")[0].toLowerCase()} project
                      </StartProjectButton>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
