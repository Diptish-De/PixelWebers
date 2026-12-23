import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Instrument_Sans, Instrument_Serif, Silkscreen, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { revealBootScript } from "@/components/motion/reveal-script";
import { siteConfig } from "@/config/site";
import { configuredSocials, contact, getSiteUrl, isDomainConfigured } from "@/lib/config";
import "./globals.css";

/** Text face: headings and body. */
const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--nf-instrument-sans",
  display: "swap",
});

/** Accent face, and Aurelle's voice in the hero word. */
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--nf-instrument-serif",
  display: "swap",
});

/** The wordmark's face (width axis), and Odd Hours' voice in the hero word. */
const brand = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--nf-archivo",
  display: "swap",
});

/*
 * Project typefaces for the hero word and the identity boards. Not preloaded: the hero keeps
 * every version of the word in the page (hidden), so they still arrive before they are shown.
 */
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "600",
  variable: "--nf-space-grotesk",
  display: "swap",
  preload: false,
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--nf-geist",
  display: "swap",
  preload: false,
});

const pixel = Silkscreen({
  subsets: ["latin"],
  weight: "400",
  variable: "--nf-silkscreen",
  display: "swap",
  preload: false,
});

const title = `${siteConfig.name} | ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "digital creative agency",
    "web design studio",
    "brand identity",
    "website development",
    "UI/UX design",
    "e-commerce websites",
    "India",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
  },
  // Until the real domain is configured, keep preview deployments out of search results.
  robots: isDomainConfigured ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f2ed",
  colorScheme: "light",
};

function OrganizationJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    address: { "@type": "PostalAddress", addressCountry: "IN" },
  };
  if (isDomainConfigured) data.url = getSiteUrl().toString();
  if (contact.email) data.email = contact.email;
  if (configuredSocials.length) data.sameAs = configuredSocials.map((s) => s.href);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${brand.variable} ${grotesk.variable} ${geist.variable} ${pixel.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
      </head>
      <body>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
