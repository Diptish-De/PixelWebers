/**
 * Studio content: philosophy, differentiators, process, working commitments and the about story.
 * All claims here describe how the studio works. Edit freely; never add invented numbers,
 * clients, awards or years of experience.
 */

export type Principle = {
  index: string;
  title: string;
  /** Word in the title set in the serif accent. Must appear in `title`. */
  accent: string;
  body: string;
};

export const principles: Principle[] = [
  {
    index: "01",
    title: "Different by design",
    accent: "design",
    body: "Standing apart is never an accident. We look for the idea only you can own, then build everything around it.",
  },
  {
    index: "02",
    title: "Creativity with purpose",
    accent: "purpose",
    body: "Every bold choice has to earn its place. If it doesn't help someone understand, feel or act, it goes.",
  },
  {
    index: "03",
    title: "Function meets form",
    accent: "form",
    body: "Beautiful and usable aren't a trade-off. We design how it works as carefully as how it looks.",
  },
  {
    index: "04",
    title: "Every detail matters",
    accent: "detail",
    body: "Spacing, load times, error messages, alt text. People feel the small things, even when they can't name them.",
  },
  {
    index: "05",
    title: "Build for the real world",
    accent: "real",
    body: "Real devices, patchy networks, busy people. We design for how your audience actually lives online.",
  },
];

export type Differentiator = {
  /** The common industry pattern, shown struck through. */
  usual: string;
  /** What PixelWebers does instead. */
  ours: string;
  body: string;
};

export const differentiators: Differentiator[] = [
  {
    usual: "Account managers relaying messages",
    ours: "Direct founder involvement",
    body: "The partners you meet on the first call are the people who design and build your project.",
  },
  {
    usual: "A template with your logo swapped in",
    ours: "Custom-first approach",
    body: "Every layout, interaction and line of copy starts from your brand, your audience and your goals.",
  },
  {
    usual: "Designers and developers in separate silos",
    ours: "Design-led development",
    body: "The same small team designs and engineers, so nothing gets lost between the mockup and the build.",
  },
  {
    usual: "Safe, forgettable ideas",
    ours: "Creative thinking",
    body: "We push for the idea people remember, and we'll explain why it works for your business.",
  },
  {
    usual: "Vague updates and surprise scope",
    ours: "Transparent communication",
    body: "Clear scope up front, honest progress along the way, and straight answers when something changes.",
  },
  {
    usual: "Heavy pages that load slowly",
    ours: "Performance-conscious engineering",
    body: "Fast, accessible, search-friendly builds. Speed is part of the design, not an afterthought.",
  },
  {
    usual: "Rushed details",
    ours: "Thoughtful execution",
    body: "Responsive states, empty states, error states, focus states. We sweat the parts most people skip.",
  },
  {
    usual: "Launch, invoice, disappear",
    ours: "Ongoing collaboration",
    body: "We stay on after launch to maintain, measure and keep improving what we've built together.",
  },
];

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

/** "What clients can expect" — shown instead of testimonials until genuine ones exist. */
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
  intro:
    "PixelWebers is an independent digital creative studio run by two partners. We're small on purpose: it keeps us close to the work and close to the people we make it for.",
  blocks: [
    {
      title: "Why we started",
      body: "Too much of the web looks the same: the same templates, the same stock photos, the same safe ideas. We started PixelWebers to make things that feel considered and specific to the people behind them.",
    },
    {
      title: "What we believe",
      body: "Good design is a business tool, not decoration. A distinctive brand and a well-built website help people understand you faster, trust you sooner and choose you over the alternatives.",
    },
    {
      title: "What we build",
      body: "Brand identities, websites, online stores and web products, designed and engineered by the same two people from the first sketch to the final deploy.",
    },
    {
      title: "How we work",
      body: "Directly and openly. You'll have both partners' attention, clear plans, regular progress and honest opinions, including when the answer is 'you don't need that'.",
    },
    {
      title: "Our standard",
      body: "We'd rather do fewer projects well than many projects quickly. Every detail is reviewed by both of us before it reaches you.",
    },
  ],
};
