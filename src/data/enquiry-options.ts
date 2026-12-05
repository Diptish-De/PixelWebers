export type Option = { value: string; label: string };

export const projectTypes: Option[] = [
  { value: "brand-identity", label: "Brand Identity" },
  { value: "website-design", label: "Website Design" },
  { value: "website-development", label: "Website Development" },
  { value: "e-commerce", label: "E-commerce" },
  { value: "web-application", label: "Web Application" },
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "website-redesign", label: "Website Redesign" },
  { value: "other", label: "Other" },
];

/**
 * Indicative budget ranges in INR. These help shape a proposal; they are not service prices.
 * Edit freely. Keep an "undecided" option.
 */
export const budgetRanges: Option[] = [
  { value: "under-50k", label: "Under ₹50k" },
  { value: "50k-1.5l", label: "₹50k – ₹1.5L" },
  { value: "1.5l-3l", label: "₹1.5L – ₹3L" },
  { value: "3l-6l", label: "₹3L – ₹6L" },
  { value: "6l-plus", label: "₹6L+" },
  { value: "undecided", label: "Not decided yet" },
];

export const timelines: Option[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-month", label: "Within a month" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "3-months-plus", label: "3+ months" },
  { value: "flexible", label: "Flexible" },
];

export function labelFor(options: Option[], value: string | undefined): string | undefined {
  return options.find((o) => o.value === value)?.label;
}
