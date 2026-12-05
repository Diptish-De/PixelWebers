import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Cached so the icon is generated once at build time instead of per request. */
async function readMonogram() {
  "use cache";
  cacheLife("max");
  return readFile(join(process.cwd(), "src/app/icon.svg"), "utf8");
}

/** PNG version of the "pw" monogram for iOS home screens. */
export default async function AppleIcon() {
  const svg = await readMonogram();
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} width={180} height={180} alt="" />
    ),
    size,
  );
}
