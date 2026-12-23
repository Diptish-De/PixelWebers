export type Faq = {
  question: string;
  answer: string;
  /** Word beginnings that lead a typed question here ("pric" matches price and pricing). Lowercase. */
  keywords: string[];
};

export const faqs: Faq[] = [
  {
    question: "What services does PixelWebers provide?",
    answer:
      "Four areas: brand & identity, digital experiences (website design and development, landing pages, UI/UX), commerce & products (e-commerce, web apps, SaaS interfaces), and growth & support (maintenance, performance, updates). Many projects combine a few, for example a new identity and the website that carries it.",
    keywords: ["servic", "offer", "provid", "brand", "logo", "identit", "shop", "ecommerce", "app"],
  },
  {
    question: "How do we start a project?",
    answer:
      "Send us a message through the form, by email or on WhatsApp with a little about what you're building. We'll set up a short call to understand your goals, then send a written proposal covering scope, approach and cost. Work begins once you're happy with it.",
    keywords: ["start", "begin", "hire", "process", "proposal", "call"],
  },
  {
    question: "How much does a custom website cost?",
    answer:
      "It depends on scope: the number of pages, custom features, content, integrations, and whether branding is involved. We don't publish fixed prices because no two projects are the same. After our first conversation you'll get a clear quote, and we're happy to suggest ways to phase the work to fit a budget.",
    keywords: ["cost", "pric", "budget", "charg", "quot", "much", "rate", "rates", "expensive", "cheap", "money", "pay", "fee"],
  },
  {
    question: "How long does development take?",
    answer:
      "It depends on the scope and on how quickly content and feedback move. A focused landing page is much quicker than a full e-commerce build. We agree a realistic schedule in the proposal before any work begins, and keep you updated against it.",
    keywords: ["long", "timeline", "fast", "quick", "deadline", "week", "day", "days", "month", "soon", "when"],
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. We'll review what's working and what isn't (design, structure, content and performance) and decide with you whether a refresh or a full rebuild makes more sense.",
    keywords: ["redesign", "existing", "refresh", "rebuild", "old", "current", "revamp"],
  },
  {
    question: "Will my website be mobile-friendly?",
    answer:
      "Always. Every layout is designed and tested for phones, tablets and desktops. For most audiences, mobile is where the first impression happens, so we treat it as a first-class design, not a squeezed-down desktop.",
    keywords: ["mobile", "phone", "responsiv", "tablet", "iphone", "android"],
  },
  {
    question: "Can I request revisions?",
    answer:
      "Yes. Feedback is built into every stage, and the number of revision rounds is set out clearly in your proposal so there are no surprises on either side.",
    keywords: ["revis", "chang", "feedback", "edit", "iterat"],
  },
  {
    question: "Do you provide maintenance?",
    answer:
      "Yes. Through Growth & Support we can handle updates, fixes, performance improvements and ongoing changes after launch, either as needed or as a regular arrangement. We'll agree what suits you.",
    keywords: ["maint", "support", "updat", "after", "hosting", "fix", "bug"],
  },
  {
    question: "Can you work with international clients?",
    answer:
      "Yes. We're based in India and work remotely, so we can collaborate with clients anywhere. We'll agree on communication channels and meeting times that work across both time zones.",
    keywords: ["international", "countr", "remot", "timezone", "abroad", "overseas", "location", "located", "based", "usa", "uk", "where"],
  },
];
