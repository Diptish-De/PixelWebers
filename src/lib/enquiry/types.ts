export type EnquiryInput = {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget?: string;
  timeline?: string;
  message: string;
};

export type EnquiryField = keyof EnquiryInput;

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryResult =
  /** The provider confirmed delivery. Only real providers may return this. */
  | { status: "sent" }
  /** No delivery service is configured, so nothing was sent. */
  | { status: "not-configured" }
  | { status: "error"; message: string };

/**
 * A delivery channel for enquiries: an API route, form service, email API or CRM.
 * Implement this interface to connect a real backend; see ./providers.ts.
 */
export interface EnquiryProvider {
  readonly id: string;
  submit(input: EnquiryInput): Promise<EnquiryResult>;
}
