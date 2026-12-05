import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const VOID = "#050506";
const BONE = "#ECE9E2";
const SMOKE = "#8E8B95";
const RGB = ["#FF3B30", "#2EE59D", "#3D6BFF"];

/** Cached so the image is generated once at build time instead of per request. */
async function loadFonts() {
  "use cache";
  cacheLife("max");
  const dir = join(process.cwd(), "src/assets/fonts");
  const files = ["ArchivoBlack-Regular.ttf", "GeistMono-Medium.ttf"];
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

/** A strip of subpixels, echoing the live hero field. Fades in from the left. */
function SubpixelStrip() {
  const cols = 20;
  const fade = 8;
  return (
    <div style={{ display: "flex", gap: 6, opacity: 0.9 }}>
      {Array.from({ length: cols }, (_, i) => {
        const v = Math.sin(i * 0.45) * 0.5 + 0.5;
        return (
          <div key={i} style={{ display: "flex", gap: 2 }}>
            {RGB.map((c, k) => (
              <div
                key={c}
                style={{
                  width: 4,
                  height: 22,
                  background: c,
                  opacity: 0.15 + 0.85 * Math.max(0, Math.sin(v * 3 + k * 2.1 + i * 0.2)) * Math.min(1, i / fade),
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

/** Red and blue copies offset behind the word: Satori draws only one text-shadow, so layer instead. */
function ChromaWord({ children }: { children: string }) {
  return (
    <div style={{ display: "flex", position: "relative" }}>
      <div style={{ display: "flex", position: "absolute", left: -4, top: 0, color: RGB[0] }}>{children}</div>
      <div style={{ display: "flex", position: "absolute", left: 4, top: 0, color: RGB[2] }}>{children}</div>
      <div style={{ display: "flex", position: "relative" }}>{children}</div>
    </div>
  );
}

export default async function OpengraphImage() {
  const [display, mono] = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: VOID,
          color: BONE,
          padding: "60px 72px",
          fontFamily: "Archivo Black",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 40, letterSpacing: -1.5 }}>
            pixelwebers
            <div style={{ display: "flex", marginLeft: 6 }}>
              <Triad h={26} w={6} gap={4} />
            </div>
          </div>
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 18, color: SMOKE, letterSpacing: 1.5 }}>
            INDEPENDENT DIGITAL STUDIO
          </div>
        </div>

        {/* Three set lines, like the site's hero; "digital" indented. */}
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 0.92, letterSpacing: -2.5, textTransform: "uppercase" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex" }}>We make</div>
            <SubpixelStrip />
          </div>
          <div style={{ display: "flex", marginLeft: 124 }}>digital</div>
          <div style={{ display: "flex" }}>
            feel
            <div style={{ display: "flex", marginLeft: 28 }}>
              <ChromaWord>different.</ChromaWord>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "Geist Mono",
            fontSize: 18,
            color: SMOKE,
            letterSpacing: 1.5,
            borderTop: "1px solid rgba(236,233,226,0.14)",
            paddingTop: 22,
          }}
        >
          <div style={{ display: "flex" }}>BRAND · WEBSITES · DIGITAL PRODUCTS</div>
          <div style={{ display: "flex" }}>{siteConfig.brandLine.toUpperCase()}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo Black", data: display, weight: 400, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
