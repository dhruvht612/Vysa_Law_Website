// Client testimonials shown on the home page. Empty, so the section is hidden.
//
// Add one only when ALL of these are true:
//   * the words are the client's own, unedited except for length (mark cuts with …);
//   * the client gave written permission to publish them, and to use their name if a name is shown;
//   * Trupti Vyas has approved it against the Law Society of Ontario's rules on marketing (no promised
//     or implied outcomes, nothing misleading).
// Never invent, paraphrase or combine testimonials, and never add ratings or review counts.

export interface Testimonial {
  /** Optional short line from the client's own words, shown above the quote. */
  heading?: string
  quote: string
  /** Leave out to publish anonymously. Only with written permission. */
  name?: string
  /** A plain description such as "Home purchase" or "Wills and estates client". */
  context?: string
  /** Date the client's written consent was received, YYYY-MM-DD. Entries without it are not shown. */
  consentOn: string
}

export const testimonials: Testimonial[] = []
