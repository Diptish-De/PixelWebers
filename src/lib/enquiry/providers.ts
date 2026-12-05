import type { EnquiryInput, EnquiryProvider, EnquiryResult } from "./types";

/**
 * Default provider: nothing is configured, so nothing is sent.
 * It never pretends to succeed. The UI explains this and offers email / WhatsApp instead.
 */
export const notConfiguredProvider: EnquiryProvider = {
  id: "not-configured",
  async submit(): Promise<EnquiryResult> {
    return { status: "not-configured" };
  },
};

/**
 * POSTs the enquiry as JSON to an HTTP endpoint: your own API route, a form service
 * (Formspree, Basin, Getform …) or a CRM webhook. Any 2xx response counts as delivered.
 */
export function createEndpointProvider(endpoint: string): EnquiryProvider {
  return {
    id: "endpoint",
    async submit(input: EnquiryInput): Promise<EnquiryResult> {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...input, source: "pixelwebers-website" }),
        });
        if (res.ok) return { status: "sent" };
        return {
          status: "error",
          message: `The enquiry service responded with an error (${res.status}).`,
        };
      } catch {
        return { status: "error", message: "We couldn't reach the enquiry service. Check your connection." };
      }
    },
  };
}

/**
 * Picks the provider from the environment.
 *   NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://…   → endpoint provider
 *   (unset)                                   → not-configured provider
 */
export function getEnquiryProvider(): EnquiryProvider {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
  if (endpoint && /^https?:\/\//.test(endpoint)) return createEndpointProvider(endpoint);
  if (endpoint && endpoint.startsWith("/")) return createEndpointProvider(endpoint);
  return notConfiguredProvider;
}
