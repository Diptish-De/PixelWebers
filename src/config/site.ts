/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PIXELWEBERS — CENTRAL BRAND CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every editable brand detail lives here. Values written as "[INSERT …]" are
 *  placeholders: the site detects them and
 *    • in development, shows a dashed "slot" so you can see what is missing;
 *    • in production, hides the item (or shows a neutral fallback) so nothing
 *      broken or fake is ever published.
 *
 *  Replace placeholders with real values before launch. Never invent details.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type SocialLink = {
  label: string;
  href: string;
};

export type Founder = {
  name: string;
  role: string;
  bio: string;
  /** Path under /public (e.g. "/team/founder-1.jpg") or null for the placeholder portrait. */
  photo: string | null;
  /** Alt text for the photo when "Portrait of <name>" would be inaccurate, e.g. an illustration. */
  photoAlt?: string;
  links: SocialLink[];
};

export type NavItem = {
  label: string;
  href: string;
  /** id of the home-page section this item points to (used for scroll-spy). */
  section: string;
  /** Route prefix that should also mark this item active, e.g. "/work". */
  route?: string;
};

export type Availability = {
  /** Short, honest status line, e.g. "Booking projects for February". */
  label: string;
};

export const siteConfig = {
  name: "PixelWebers",
  /** Lowercase wordmark text. It is closed by the red, green and blue subpixel "triad". */
  wordmark: "pixelwebers",
  tagline: "We make digital feel different.",
  brandLine: "Different by design.",
  description:
    "PixelWebers is an independent, two-partner digital creative studio. We build brands, websites and digital experiences for people and businesses ready to stand apart.",
  shortDescription:
    "Independent digital creative studio building brands, websites and digital experiences.",

  /** Bare domain without protocol, e.g. "pixelwebers.com". Used for canonical URLs, sitemap and OG tags. */
  domain: "www.pixelwebers.in",
  /** Public contact email. */
  email: "dediptish10@gmail.com",
  /** WhatsApp number in international format, digits only, e.g. "919812345678". */
  whatsapp: "[INSERT NUMBER]",

  location: {
    country: "India",
    /** IANA time zone used for the "local time" detail in the footer. */
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
  },

  /**
   * Availability indicator. Leave as `null` to hide it entirely.
   * Only set this when it is true, e.g. { label: "Booking projects for March" }.
   */
  availability: null as Availability | null,

  founders: [
    // Details from Diptish's own portfolio, diptish.tech.
    {
      name: "Diptish De",
      role: "Co-founder · Design & engineering",
      bio: "Designs and builds web apps, AI tools and digital products, from the first sketch to production code. Co-founder of EXIMARG, an AI platform for Indian exporters.",
      photo: "/team/diptish-de.png",
      photoAlt: "Illustrated portrait of Diptish De",
      links: [
        { label: "Portfolio", href: "https://www.diptish.tech/" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/diptish-de/" },
        { label: "GitHub", href: "https://github.com/Diptish-De" },
      ],
    },
    {
      name: "[INSERT NAME]",
      role: "[INSERT ROLE]",
      bio: "[INSERT BIO]",
      photo: null,
      links: [{ label: "LinkedIn", href: "[INSERT LINK]" }],
    },
  ] satisfies Founder[] as Founder[],

  socials: [
    { label: "Instagram", href: "[INSERT LINK]" },
    { label: "LinkedIn", href: "[INSERT LINK]" },
    { label: "Behance", href: "[INSERT LINK]" },
  ] satisfies SocialLink[] as SocialLink[],

  nav: [
    { label: "Work", href: "/#work", section: "work", route: "/work" },
    { label: "Services", href: "/#services", section: "services" },
    { label: "About", href: "/#about", section: "about" },
    { label: "Contact", href: "/#contact", section: "contact" },
  ] satisfies NavItem[] as NavItem[],

  cta: { label: "Start a project", href: "/#contact" },
} as const;

export type SiteConfig = typeof siteConfig;
