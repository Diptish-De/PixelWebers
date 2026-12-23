/**
 * Studio content: the about story, process and working commitments.
 * All claims here describe how the studio works. Edit freely; never add invented numbers,
 * clients, awards or years of experience.
 */

export type ProcessStep = {
  index: string;
  title: string;
  summary: string;
  body: string;
  outputs: string[];
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    summary: "Understand the business, audience, goals, and requirements.",
    body: "It starts with a conversation about your business, your audience and what success looks like. We ask a lot of questions, look at what already exists, and agree what's in and out of scope.",
    outputs: ["Intro call", "Project questionnaire", "Written proposal"],
  },
  {
    index: "02",
    title: "Strategize",
    summary: "Define the direction, structure, and project roadmap.",
    body: "We turn what we've learned into a plan: the creative direction, the structure of the site or product, the content it needs and the order we'll build it in.",
    outputs: ["Creative direction", "Sitemap & content plan", "Project roadmap"],
  },
  {
    index: "03",
    title: "Design",
    summary: "Create the visual identity and user experience.",
    body: "We design the identity, key screens and interactions, then review them with you. Feedback rounds are built in and agreed up front.",
    outputs: ["Visual direction", "Key screens & components", "Review rounds"],
  },
  {
    index: "04",
    title: "Build",
    summary: "Develop the website or digital product.",
    body: "We build it properly: responsive, accessible and fast, with a private staging link so you can see real progress, not just status updates.",
    outputs: ["Responsive development", "CMS & integrations as needed", "Staging link"],
  },
  {
    index: "05",
    title: "Launch",
    summary: "Test, optimize, and prepare for deployment.",
    body: "We test across devices and browsers, tune performance and SEO basics, launch, and walk you through everything so you're never locked out of your own product.",
    outputs: ["Cross-device testing", "Performance & SEO checks", "Launch & handover"],
  },
];

export type Commitment = {
  index: string;
  title: string;
  body: string;
};

/** "Working with us": shown in the About section. Genuine testimonials, once added, appear beneath it. */
export const commitments: Commitment[] = [
  {
    index: "01",
    title: "You talk to the makers",
    body: "No account managers in between. Every message is read and answered by one of the two partners.",
  },
  {
    index: "02",
    title: "Scope before work",
    body: "A written proposal with deliverables, approach and cost, agreed before anything starts.",
  },
  {
    index: "03",
    title: "Progress you can see",
    body: "Regular check-ins and work-in-progress links, never a single big reveal at the end.",
  },
  {
    index: "04",
    title: "Honest advice",
    body: "If a smaller scope, a phased launch or an existing tool suits you better, we'll say so.",
  },
  {
    index: "05",
    title: "A proper handover",
    body: "Walkthroughs and documentation, so you can run what we build with confidence.",
  },
];

export const aboutStory = {
  /** Why the studio exists. "templates", "stock photos" and "safe ideas" are struck through on the page. */
  manifesto:
    "Too much of the web looks the same: the same templates, the same stock photos, the same safe ideas. We started PixelWebers to make things that feel considered and specific to the people behind them.",
  intro:
    "PixelWebers is an independent digital creative studio run by two partners. We're small on purpose: it keeps us close to the work and close to the people we make it for.",
};
