export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  /** Slug of the related project in src/data/projects.ts, if any. */
  project?: string;
};

/**
 * Genuine client testimonials only, added with the client's permission.
 * While this list is empty, the site shows the "What you can expect" commitments instead.
 */
export const testimonials: Testimonial[] = [];
