import type { CSSProperties } from "react";
import { Triad } from "@/components/brand/wordmark";
import { loaderScript } from "@/components/motion/loader-script";

const TILES = 84; // 12 × 7 in landscape, 7 × 12 on a phone held upright
const STEP_MS = 34; // diagonal stagger of the exit
/** Lit tiles glow softly; every seventh burns at full strength. */
const RGB_SOFT = ["rgb(255 59 48 / 0.3)", "rgb(46 229 157 / 0.24)", "rgb(61 107 255 / 0.34)"];
const RGB_FULL = ["#ff3b30", "#2ee59d", "#3d6bff"];

/** A fixed shuffle (seeded), so the lighting order looks random but the markup never changes. */
function lightingOrder() {
  const order = Array.from({ length: TILES }, (_, i) => i);
  let s = 0x9e3779b9;
  for (let i = order.length - 1; i > 0; i--) {
    s = (Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0;
    const j = s % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  const rank = new Array<number>(TILES);
  order.forEach((tile, r) => (rank[tile] = r));
  return rank;
}

const tiles = (() => {
  const rank = lightingOrder();
  return Array.from({ length: TILES }, (_, i) => {
    const r = rank[i];
    return {
      "--t": Math.round((r * 96) / (TILES - 1)), // lights up once the count passes this
      "--c": (r % 7 === 3 ? RGB_FULL : RGB_SOFT)[r % 3],
      "--dd": `${(Math.floor(i / 12) + (i % 12)) * STEP_MS}ms`,
      "--dm": `${(Math.floor(i / 7) + (i % 7)) * STEP_MS}ms`,
    } as CSSProperties;
  });
})();

/**
 * The loader. It covers the page while the hero gets ready: a counter runs to 100 as fonts, the
 * page and the 3D hero load, tiles light up red, green and blue, then fall away diagonally.
 *
 * It is plain HTML plus an inline script (loader-script.ts), not a React component that runs on
 * the client, so it starts counting on the first paint instead of after hydration. The head
 * script decides whether it shows; the inline script drives `--p` (0–100), and CSS turns that
 * into the count and the lit tiles. It plays once per browser session: reloads and later visits
 * in the same session skip it.
 */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true" suppressHydrationWarning>
      <div className="preloader-grid absolute inset-0 grid gap-px">
        {tiles.map((style, i) => (
          <span key={i} className="preloader-tile" style={style} />
        ))}
      </div>

      <div className="preloader-ui shell relative flex h-full flex-col justify-between py-6 md:py-8">
        <div className="t-label flex items-center justify-between gap-4 text-bone/70">
          <span className="flex items-center gap-2">
            <Triad className="text-[0.9rem]" /> PixelWebers
          </span>
          <span>Warming up the pixels</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p className="t-label max-w-[22ch] text-bone/70">Every pixel is red, green and blue light.</p>
          <span className="preloader-count font-display text-[clamp(6rem,22vw,20rem)] font-extrabold leading-[0.78] tabular-nums tracking-[-0.02em] text-bone [font-variation-settings:'wdth'_70]" />
        </div>
      </div>

      <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
    </div>
  );
}
