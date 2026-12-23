import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#F4F2ED";
const INK = "#141413";
const STONE = "#66645E";
const TERRACOTTA = "#C0623A";
const RGB = ["#FF3B30", "#2EE59D", "#3D6BFF"];

/** Cached so the image is generated once at build time instead of per request. */
async function loadFonts() {
  "use cache";
  cacheLife("max");
  const dir = join(process.cwd(), "src/assets/fonts");
  const files = ["ArchivoBlack-Regular.ttf", "InstrumentSans-Medium.ttf", "InstrumentSerif-Italic.ttf"];
  const buffers = await Promise.all(files.map((f) => readFile(join(dir, f))));
  // ArrayBuffers serialise cleanly through the cache.
  return buffers.map((b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer);
}

function Triad({ h, w, gap }: { h: number; w: number; gap: number }) {
  return (
    <div style={{ display: "flex", gap, height: h }}>
      {RGB.map((c) => (
        <div key={c} style={{ width: w, height: h, background: c }} />
      ))}
    </div>
  );
}

/** The site's hero, still: "different." set in Aurelle's serif, with one swatch per project below. */
export default async function OpengraphImage() {
  const [brand, sans, serif] = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: "56px 72px 52px",
          fontFamily: "Instrument Sans",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", fontFamily: "Archivo Black", fontSize: 36, letterSpacing: -1.4 }}>
            pixelwebers
            <div style={{ display: "flex", marginLeft: 5 }}>
              <Triad h={24} w={5} gap={4} />
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: STONE }}>Independent digital studio · {siteConfig.location.country}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 0.98, letterSpacing: -6 }}>
          <div style={{ display: "flex" }}>We make digital</div>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            feel
            <div
              style={{
                display: "flex",
                marginLeft: 30,
                fontFamily: "Instrument Serif",
                fontStyle: "italic",
                fontSize: 140,
                letterSpacing: -4,
                color: TERRACOTTA,
              }}
            >
              different.
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid rgba(20,20,19,0.14)`,
            paddingTop: 22,
            fontSize: 22,
            color: STONE,
          }}
        >
          <div style={{ display: "flex" }}>Brand · Websites · Digital products</div>
          <div style={{ display: "flex", gap: 8 }}>
            {projects.map((p) => (
              <div key={p.slug} style={{ width: 22, height: 22, borderRadius: 3, background: p.colors.bg }} />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo Black", data: brand, weight: 400, style: "normal" },
        { name: "Instrument Sans", data: sans, weight: 500, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
