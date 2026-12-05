import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Cursor } from "@/components/motion/cursor";
import { Preloader } from "@/components/motion/preloader";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { revealBootScript } from "@/components/motion/reveal-script";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { siteConfig } from "@/config/site";
import { configuredSocials, contact, getSiteUrl, isDomainConfigured } from "@/lib/config";
import "./globals.css";

/** Display face. The width axis (62–125) drives the kinetic type. */
const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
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
  themeColor: "#050506",
  colorScheme: "dark",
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
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
      </head>
      <body className="theme-dark">
        <Preloader />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <div className="grain" aria-hidden="true" />
        <Cursor />
        <SmoothScroll />
        <RevealObserver />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
