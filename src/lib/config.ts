import { siteConfig, type SocialLink } from "@/config/site";

const PLACEHOLDER = /^\s*\[INSERT [^\]]+\]\s*$/i;

/** True when a config value has been filled in (not empty, not an "[INSERT …]" placeholder). */
export function isConfigured(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim() !== "" && !PLACEHOLDER.test(value);
}

export const isDev = process.env.NODE_ENV !== "production";

/**
 * Absolute site URL. Prefers NEXT_PUBLIC_SITE_URL, then the configured domain, then (on Vercel) the
 * deployment's own address, then localhost. The Vercel fallback keeps shared links working before a
 * domain is set: link previews in WhatsApp, email or LinkedIn need an absolute, public image URL.
 */
export function getSiteUrl(): URL {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv && isConfigured(fromEnv)) return new URL(fromEnv);
  if (isConfigured(siteConfig.domain)) {
    const domain = siteConfig.domain.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return new URL(`https://${domain}`);
  }
  // Vercel system variables: host names without the protocol.
  const vercelHost =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : (process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL);
  if (vercelHost) return new URL(`https://${vercelHost}`);
  return new URL("http://localhost:3000");
}

/** Whether the production domain is known. Until it is, the site asks search engines not to index it. */
export const isDomainConfigured =
  isConfigured(process.env.NEXT_PUBLIC_SITE_URL) || isConfigured(siteConfig.domain);

export const contact = {
  email: isConfigured(siteConfig.email) ? siteConfig.email : null,
  whatsappDigits: isConfigured(siteConfig.whatsapp)
    ? siteConfig.whatsapp.replace(/\D/g, "")
    : null,
};

export function whatsappHref(message?: string): string | null {
  if (!contact.whatsappDigits) return null;
  const base = `https://wa.me/${contact.whatsappDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoHref(subject?: string, body?: string): string | null {
  if (!contact.email) return null;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${contact.email}${query ? `?${query}` : ""}`;
}

/** Display form of the configured WhatsApp number, e.g. "+919812345678". */
export function whatsappDisplay(): string | null {
  return contact.whatsappDigits ? `+${contact.whatsappDigits}` : null;
}

export function configuredLinks(links: readonly SocialLink[]): SocialLink[] {
  return links.filter((l) => isConfigured(l.href));
}

export const configuredSocials = configuredLinks(siteConfig.socials);
