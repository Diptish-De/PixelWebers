import type { EnquiryErrors, EnquiryInput } from "./types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 4000;

/** Shared validation: runs in the browser now, and can run unchanged on a future API route. */
export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};

  const name = input.name.trim();
  if (!name) errors.name = "Please tell us your name.";
  else if (name.length < 2) errors.name = "That name looks a little short.";

  const email = input.email.trim();
  if (!email) errors.email = "We need an email address to reply to you.";
  else if (!EMAIL.test(email)) errors.email = "Please check the email address, e.g. name@company.com.";

  if (!input.projectType) errors.projectType = "Choose the option closest to your project.";

  const message = input.message.trim();
  if (!message) errors.message = "Tell us a little about what you're building.";
  else if (message.length < MESSAGE_MIN)
    errors.message = `A few more details would help: at least ${MESSAGE_MIN} characters.`;
  else if (message.length > MESSAGE_MAX)
    errors.message = `Please keep it under ${MESSAGE_MAX} characters. We can go deeper on a call.`;

  return errors;
}
