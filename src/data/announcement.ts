// The site-wide notice strip above the header. null hides it.
// Use it only for something real and current: holiday hours, an office closure, a change in how to reach the firm.
// Give each new notice a new id, so visitors who dismissed the last one still see it. It hides itself after `until`.
//
// Example (not live):
// export const announcement: Announcement | null = {
//   id: 'holiday-2026',
//   text: 'The office is closed from December 24 to January 1. Messages are answered from January 2.',
//   link: { to: '/contact', label: 'How to reach us' },
//   until: '2027-01-01',
// }

export interface Announcement {
  id: string
  text: string
  /** Internal path and its link text. */
  link?: { to: string; label: string }
  /** Last day to show it, YYYY-MM-DD, in the visitor's time zone. */
  until?: string
  /** Default true. Set false for a notice every visitor must keep seeing (for example a closure today). */
  dismissible?: boolean
}

export const announcement: Announcement | null = null
