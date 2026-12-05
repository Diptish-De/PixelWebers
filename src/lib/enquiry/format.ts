import { budgetRanges, labelFor, projectTypes, timelines } from "@/data/enquiry-options";
import type { EnquiryInput } from "./types";

/** Plain-text version of an enquiry, used for the email / WhatsApp hand-off. */
export function formatEnquiry(input: EnquiryInput): string {
  const lines = [
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    input.company?.trim() ? `Company / brand: ${input.company.trim()}` : null,
    `Project type: ${labelFor(projectTypes, input.projectType) ?? input.projectType}`,
    input.budget ? `Budget: ${labelFor(budgetRanges, input.budget) ?? input.budget}` : null,
    input.timeline ? `Timeline: ${labelFor(timelines, input.timeline) ?? input.timeline}` : null,
    "",
    input.message.trim(),
  ];
  return lines.filter((l) => l !== null).join("\n");
}

export function enquirySubject(input: EnquiryInput): string {
  const type = labelFor(projectTypes, input.projectType) ?? "New project";
  return `${type} enquiry from ${input.name.trim()}`;
}
