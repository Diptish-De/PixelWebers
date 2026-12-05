/**
 * Portfolio data. Add a project by appending an object to `projects`.
 *
 * Visuals: concept projects use art-directed, code-rendered compositions (`art`).
 * For real client work, add `images` (files in /public) and they will be rendered with
 * next/image instead, with no component changes needed.
 *
 * Status "concept" is always labelled on the site. Never mark fictional work as "client".
 */

export type ProjectStatus = "concept" | "client";
export type ArtKey = "aurelle" | "ledgerline" | "halden" | "oddhours";
export type ArtVariant = "cover" | "mobile" | "system";

/** A real image in /public. Covers replace the coded cover art; gallery images are added to the showcase. */
export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  /** Short card description. */
  summary: string;
  services: string[];
  tags: string[];
  status: ProjectStatus;
  /** Used for the case-study header and hover accents. */
  colors: { bg: string; fg: string; accent: string };
  palette: { name: string; hex: string }[];
  typography: { display: string; body: string; displayFamily: "serif" | "display" | "sans"; sample: string };
  art: ArtKey;
  /** Which composition appears on the home-page card. */
  cardVariant: Extract<ArtVariant, "cover" | "mobile">;
  /**
   * Real imagery in /public. When present it is used instead of the coded art (and enables the
   * WebGL hover effect). For concept projects these files are renders of the coded art itself.
   */
  images?: { cover?: ProjectImage; mobile?: ProjectImage; gallery?: ProjectImage[] };
  /** Accessible description of the visuals. */
  visualAlt: Record<ArtVariant, string>;
  overview: string;
  challenge: string;
  approach: string;
  decisions: { title: string; body: string }[];
  development: string;
  showcase: { variant: ArtVariant; caption: string }[];
};

/**
 * Concept projects ship JPEG renders of their coded art (public/work/<slug>/), so they can be
 * served through next/image. Alt text comes from `visualAlt` via ProjectMedia.
 */
function renderedArt(slug: string, mobileHeight: number): Project["images"] {
  return {
    cover: { src: `/work/${slug}/cover.jpg`, alt: "", width: 2125, height: 1462 },
    mobile: { src: `/work/${slug}/mobile.jpg`, alt: "", width: 1221, height: mobileHeight },
  };
}

export const projects: Project[] = [
  {
    slug: "aurelle",
    index: "01",
    name: "Aurelle",
    category: "Luxury hospitality website",
    summary:
      "A slow, sensory booking experience for a fictional boutique hillside retreat, designed to feel like the stay itself.",
    services: ["Brand identity", "Web design", "Development"],
    tags: ["Next.js", "Headless CMS", "Booking engine API"],
    status: "concept",
    colors: { bg: "#3E4128", fg: "#EFE3D0", accent: "#C0623A" },
    palette: [
      { name: "Terracotta", hex: "#C0623A" },
      { name: "Sand", hex: "#EFE3D0" },
      { name: "Olive", hex: "#3E4128" },
      { name: "Dusk", hex: "#E9A27A" },
      { name: "Charcoal", hex: "#22231A" },
    ],
    typography: {
      display: "Instrument Serif",
      body: "Geist",
      displayFamily: "serif",
      sample: "Where the hills slow you down.",
    },
    art: "aurelle",
    cardVariant: "cover",
    images: renderedArt("aurelle", 1528),
    visualAlt: {
      cover:
        "Concept homepage for Aurelle: a terracotta arch framing a sunset over layered hills, an italic serif headline and a minimal booking bar.",
      mobile:
        "Three mobile screens for Aurelle: the homepage arch, a suite detail page and a booking calendar with selected dates.",
      system: "Aurelle design system: terracotta, sand and olive colour swatches with a serif type specimen.",
    },
    overview:
      "Aurelle is a fictional twelve-suite retreat in the hills. We imagined its digital home from scratch: identity, website and booking flow, as an exploration of how a small hospitality brand can feel genuinely premium online.",
    challenge:
      "Luxury hotel websites often look interchangeable: a slideshow, a 'Book now' button and a wall of amenities. How might a small retreat communicate calm and craft online, and still make booking effortless?",
    approach:
      "We treated the site like a slow walk through the property. Generous whitespace, an editorial serif and an arch motif borrowed from the architecture. Booking is always one tap away, but it never shouts.",
    decisions: [
      {
        title: "The arch as a system",
        body: "One shape frames imagery, buttons and section transitions, giving the brand a signature that works from a favicon to a full-bleed hero.",
      },
      {
        title: "An earthy, warm palette",
        body: "Terracotta, sand and olive replace the usual luxury black-and-gold, so the brand feels rooted in its landscape.",
      },
      {
        title: "Booking without friction",
        body: "A slim, persistent booking bar keeps dates and guests within reach on every page without interrupting the story.",
      },
      {
        title: "Motion that breathes",
        body: "Slow fades and gentle parallax set the pace of a stay. Nothing snaps, nothing bounces.",
      },
    ],
    development:
      "Planned as a statically generated Next.js site with a headless CMS for suites and journal stories, optimised responsive imagery, and a booking-engine integration behind a lightweight custom interface.",
    showcase: [
      { variant: "cover", caption: "Homepage: the arch frames the first impression." },
      { variant: "mobile", caption: "Mobile: home, suite detail and booking flow." },
      { variant: "system", caption: "Identity system: palette and typography." },
    ],
  },
  {
    slug: "ledgerline",
    index: "02",
    name: "Ledgerline",
    category: "SaaS technology platform",
    summary:
      "A product site and dashboard UI for a fictional finance tool, making cash flow feel calm, clear and human.",
    services: ["Product design", "UI/UX", "Web development"],
    tags: ["Next.js", "TypeScript", "Design system", "Data visualisation"],
    status: "concept",
    colors: { bg: "#2C3CF0", fg: "#FFFFFF", accent: "#9DF0C8" },
    palette: [
      { name: "Cobalt", hex: "#2C3CF0" },
      { name: "Midnight", hex: "#0E1330" },
      { name: "Mint", hex: "#9DF0C8" },
      { name: "Mist", hex: "#EEF0FA" },
      { name: "White", hex: "#FFFFFF" },
    ],
    typography: {
      display: "Space Grotesk",
      body: "Geist",
      displayFamily: "display",
      sample: "Cash flow, finally calm.",
    },
    art: "ledgerline",
    cardVariant: "mobile",
    images: renderedArt("ledgerline", 1528),
    visualAlt: {
      cover:
        "Concept website for Ledgerline: a bold headline beside a dashboard card with a cash-flow chart and recent transactions.",
      mobile:
        "Three mobile screens for Ledgerline: account overview with balance, a transaction list and a payment approval sheet.",
      system: "Ledgerline design system: cobalt, midnight and mint swatches with a geometric sans-serif type specimen.",
    },
    overview:
      "Ledgerline is a fictional finance-operations tool for small teams. The concept covers the marketing site and the core product interface, designed as one system.",
    challenge:
      "Finance software tends to feel either intimidating or generic. The concept had to explain a complex product in seconds and earn the trust of people who aren't accountants.",
    approach:
      "Lead with clarity. One idea per section, real product interface instead of abstract illustrations, and a confident cobalt-and-midnight palette that feels precise without feeling cold.",
    decisions: [
      {
        title: "Product-first storytelling",
        body: "Every claim on the marketing site is shown in the actual interface, so visitors understand the product before they sign up.",
      },
      {
        title: "Readable data",
        body: "Tabular numerals, restrained chart colours and plain-language labels make numbers scannable at a glance.",
      },
      {
        title: "One component system",
        body: "Marketing pages and the app share tokens and components, keeping the brand consistent and the build efficient.",
      },
      {
        title: "Accessible by default",
        body: "Contrast-checked colours, keyboard-friendly patterns and clear focus states throughout.",
      },
    ],
    development:
      "Marketing site in Next.js with MDX content. The dashboard is prototyped as a typed React component library, ready to be connected to a real API.",
    showcase: [
      { variant: "cover", caption: "Marketing homepage with live product UI." },
      { variant: "mobile", caption: "Mobile app: overview, transactions, approvals." },
      { variant: "system", caption: "Design tokens shared by site and product." },
    ],
  },
  {
    slug: "halden",
    index: "03",
    name: "Halden",
    category: "Contemporary e-commerce brand",
    summary:
      "An online store for a fictional ceramics studio, where browsing feels like a walk through the workshop.",
    services: ["E-commerce design", "Art direction", "Development"],
    tags: ["Next.js", "Headless commerce", "Storefront API"],
    status: "concept",
    colors: { bg: "#D9A48F", fg: "#2A2522", accent: "#7E8C6A" },
    palette: [
      { name: "Clay", hex: "#D9A48F" },
      { name: "Bone", hex: "#F6F0E8" },
      { name: "Sage", hex: "#7E8C6A" },
      { name: "Oat", hex: "#E3D5C1" },
      { name: "Kiln", hex: "#2A2522" },
    ],
    typography: {
      display: "Geist",
      body: "Geist",
      displayFamily: "sans",
      sample: "Made slowly, used daily.",
    },
    art: "halden",
    cardVariant: "mobile",
    images: renderedArt("halden", 1528),
    visualAlt: {
      cover:
        "Concept online store for Halden: a soft clay-coloured homepage with the headline 'Made slowly, used daily' and a grid of ceramic vases, mugs and bowls.",
      mobile:
        "Three mobile screens for Halden: a product listing, a product page for a ceramic vase and a shopping bag.",
      system: "Halden design system: clay, bone and sage swatches with a clean sans-serif type specimen.",
    },
    overview:
      "Halden is a fictional small-batch ceramics studio. We designed an online store that sells effectively while keeping the warmth and character of handmade work.",
    challenge:
      "Handmade products lose their character in standard e-commerce templates. The store needed to convert, but also tell the story of material, process and the hands behind each piece.",
    approach:
      "Large, tactile product imagery, an off-grid layout and a soft clay palette. Product pages pair practical details like size, glaze and care with the story of how each piece is made.",
    decisions: [
      {
        title: "Story-led product pages",
        body: "Each product carries a short making note, so the craft is visible right where buying decisions happen.",
      },
      {
        title: "Quick add from the grid",
        body: "Shoppers can add items without leaving the collection, which keeps browsing relaxed and fast.",
      },
      {
        title: "A palette from the kiln",
        body: "Clay, bone and sage tones let the ceramics stay the hero of every page.",
      },
      {
        title: "A checkout that stays out of the way",
        body: "Minimal steps and clear costs, with guest checkout by default.",
      },
    ],
    development:
      "Planned on a headless commerce stack, for example a Storefront API with a custom Next.js frontend, for full design control, fast pages and simple inventory management.",
    showcase: [
      { variant: "cover", caption: "Storefront homepage and featured collection." },
      { variant: "mobile", caption: "Mobile shopping: browse, product, bag." },
      { variant: "system", caption: "A palette drawn from clay and glaze." },
    ],
  },
  {
    slug: "odd-hours",
    index: "04",
    name: "Odd Hours",
    category: "Creative personal brand portfolio",
    summary:
      "A loud, playful portfolio for a fictional illustrator, built so the work and the personality come first.",
    services: ["Personal branding", "Web design", "Development"],
    tags: ["Next.js", "MDX", "Motion design"],
    status: "concept",
    colors: { bg: "#FF5A3C", fg: "#141414", accent: "#F4EDE1" },
    palette: [
      { name: "Signal", hex: "#FF5A3C" },
      { name: "Night", hex: "#141414" },
      { name: "Paper", hex: "#F4EDE1" },
      { name: "Ink blue", hex: "#3346D3" },
      { name: "Sun", hex: "#FFC23D" },
    ],
    typography: {
      display: "Space Grotesk",
      body: "Instrument Serif",
      displayFamily: "display",
      sample: "Drawn after midnight.",
    },
    art: "oddhours",
    cardVariant: "cover",
    images: renderedArt("odd-hours", 1526),
    visualAlt: {
      cover:
        "Concept portfolio for Odd Hours: an oversized 'ODD HOURS' headline on signal orange, playful illustrated thumbnails and an index of projects.",
      mobile:
        "Three mobile screens for Odd Hours: the work index, an illustration project page and an about page.",
      system: "Odd Hours design system: signal orange, night and paper swatches with a bold grotesk type specimen.",
    },
    overview:
      "Odd Hours is the fictional personal brand of an independent illustrator. The concept is a portfolio that feels as distinctive as the work it holds.",
    challenge:
      "Creative portfolios often get buried under their own effects. The concept needed real personality without ever making the work harder to see or to find.",
    approach:
      "Oversized type, one loud colour and an index that lets visitors scan everything at once. The personality lives in the details: hover states, playful copy, a custom cursor.",
    decisions: [
      {
        title: "Index-first navigation",
        body: "All projects in one scannable list with hover previews, so visitors get to the work in a single click.",
      },
      {
        title: "One loud colour",
        body: "Signal orange carries the brand. Everything else stays neutral, so the artwork is never competing.",
      },
      {
        title: "Type as illustration",
        body: "The name is set huge and cropped, as much a drawing as a headline.",
      },
      {
        title: "Easy to update",
        body: "New projects are a single Markdown file, so the portfolio stays current without a developer.",
      },
    ],
    development:
      "A lightweight Next.js site with content in MDX, optimised images for large artwork and carefully budgeted motion for fast loads.",
    showcase: [
      { variant: "cover", caption: "Homepage: the name as a graphic." },
      { variant: "mobile", caption: "Mobile: index, project and about." },
      { variant: "system", caption: "One loud colour, one bold typeface." },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
