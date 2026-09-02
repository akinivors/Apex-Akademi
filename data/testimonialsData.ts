export type Testimonial = {
  name: string;
  course: string;
  quote: string;
};

// Intentionally empty: no fabricated quotes. Populate only with real,
// attributable feedback (Google reviews, student messages with
// permission, etc.) — TestimonialsSection renders nothing until then.
export const testimonialsData: Testimonial[] = [];
