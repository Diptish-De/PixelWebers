import type { MetadataRoute } from "next";
import { getSiteUrl, isDomainConfigured } from "@/lib/config";

/**
 * Until the production domain is set in src/config/site.ts (or NEXT_PUBLIC_SITE_URL),
 * crawlers are asked to stay away so preview deployments are never indexed.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isDomainConfigured) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const base = getSiteUrl();
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", base).toString(),
    host: base.host,
  };
}
