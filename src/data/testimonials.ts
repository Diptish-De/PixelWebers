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
 * While this list is empty, nothing renders; entries appear under "Working with us" in the About section.
 */
export const testimonials: Testimonial[] = [];
