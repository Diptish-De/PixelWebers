export type ServicePillar = {
  id: "brand" | "digital" | "commerce" | "growth";
  index: string;
  title: string;
  /** One-line positioning statement. */
  description: string;
  services: string[];
  idealFor: string;
  /** Project-type value pre-selected in the contact form when a visitor asks about this pillar. */
  enquiryType: string;
};

export const servicePillars: ServicePillar[] = [
  {
    id: "brand",
    index: "01",
    title: "Brand & Identity",
    description:
      "We help businesses develop distinctive identities that communicate who they are and what they stand for.",
    services: [
      "Brand strategy",
      "Visual identity",
      "Logo design",
      "Brand guidelines",
      "Digital brand systems",
    ],
    idealFor: "New ventures, rebrands, and personal brands that need a clear, ownable look and voice.",
    enquiryType: "brand-identity",
  },
  {
    id: "digital",
    index: "02",
    title: "Digital Experiences",
    description:
      "We design and build digital experiences that combine thoughtful design with functional engineering.",
    services: [
      "Custom website design",
      "Website development",
      "Landing pages",
      "UI/UX design",
      "Business websites",
      "Portfolio websites",
      "Website redesign",
    ],
    idealFor: "Businesses and individuals whose website should do more than exist: explain, persuade and convert.",
    enquiryType: "website-design",
  },
  {
    id: "commerce",
    index: "03",
    title: "Commerce & Products",
    description:
      "We transform ideas into functional digital products and commerce experiences.",
    services: [
      "E-commerce websites",
      "Web applications",
      "SaaS interfaces",
      "Digital products",
      "Custom web solutions",
    ],
    idealFor: "Brands selling online, and founders turning an idea into a working product.",
    enquiryType: "e-commerce",
  },
  {
    id: "growth",
    index: "04",
    title: "Growth & Support",
    description:
      "We help businesses maintain, improve, and grow their digital presence.",
    services: [
      "Website maintenance",
      "Performance optimization",
      "Technical support",
      "Website updates",
      "Ongoing improvements",
    ],
    idealFor: "Teams who want a dependable partner after launch, without hiring in-house.",
    enquiryType: "other",
  },
];
