import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

const familyVar = {
  serif: { fontFamily: "var(--font-serif)", fontStyle: "italic" as const, fontWeight: 400 },
  display: { fontFamily: "var(--font-grotesk)", fontWeight: 600 },
  sans: { fontFamily: "var(--font-geist)", fontWeight: 500 },
};

/** Container-relative size, scaled by --k so the board stays legible when stacked on small screens. */
const k = (n: number) => `calc(var(--k) * ${n}cqw)`;

/** Identity board generated from a project's palette + typography data. Stacks below md. */
export function SystemBoard({ project }: { project: Project }) {
  const { colors, palette, typography } = project;
  const fam = familyVar[typography.displayFamily];
  return (
    <div className="art aspect-[4/5] [--k:2.6] md:aspect-[16/10] md:[--k:1]" style={{ background: colors.fg, color: colors.bg }}>
      <div className="absolute inset-0 grid grid-rows-[36%_64%] md:grid-cols-[58%_42%] md:grid-rows-1">
        {/* swatches: horizontal bands when stacked, vertical columns from md */}
        <div
          className="grid h-full grid-rows-[repeat(var(--n),1fr)] md:grid-cols-[repeat(var(--n),1fr)] md:grid-rows-1"
          style={{ "--n": palette.length } as CSSProperties}
        >
          {palette.map((sw) => {
            const light = isLight(sw.hex);
            return (
              <div
                key={sw.hex}
                className="relative flex items-center justify-between px-[calc(var(--k)*3cqw)] md:flex-col md:items-start md:justify-end md:p-[1.4cqw]"
                style={{
                  background: sw.hex,
                  color: light ? "#141414" : "#F7F4EE",
                }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontSize: k(1.15), fontWeight: 500 }}>{sw.name}</span>
                <span className="tabular-nums md:mt-[0.3cqw]" style={{ fontFamily: "var(--font-display)", fontSize: k(0.9), opacity: 0.7 }}>
                  {sw.hex}
                </span>
              </div>
            );
          })}
        </div>
        {/* type specimen */}
        <div className="flex flex-col justify-between" style={{ padding: k(3) }}>
          <div className="flex items-baseline justify-between" style={{ fontFamily: "var(--font-display)", fontSize: k(1), opacity: 0.7 }}>
            <span>{project.name}: identity</span>
            <span>{project.index}</span>
          </div>
          <div>
            <p style={{ ...fam, fontSize: k(13), lineHeight: 0.85, letterSpacing: "-0.04em" }}>Aa</p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: k(1.05), marginTop: k(1.2), opacity: 0.75 }}>
              Display · {typography.display}
            </p>
            <p style={{ ...fam, fontSize: k(3), lineHeight: 1, letterSpacing: "-0.03em", marginTop: k(1.8) }}>
              {typography.sample}
            </p>
          </div>
          <div style={{ borderTop: `1px solid currentColor`, paddingTop: k(1.4), opacity: 0.85 }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: k(1.05) }}>Body · {typography.body}</p>
            <p style={{ fontFamily: typography.body === "Instrument Serif" ? "var(--font-serif)" : "var(--font-geist)", fontSize: k(1.2), lineHeight: 1.45, marginTop: k(0.6), opacity: 0.8 }}>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz 0123456789
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}
