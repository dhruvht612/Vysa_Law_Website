// Wording for the consultation form's choices, shared by the form and the staff area.
export const meetingLabel = { any: 'No preference', office: 'In person at the Brampton office', phone: 'By phone', video: 'By video call' } as const
export const timeLabel = { any: 'Any time', morning: 'Morning', afternoon: 'Afternoon' } as const
export type Meeting = keyof typeof meetingLabel
export type PreferredTime = keyof typeof timeLabel

/** Today as YYYY-MM-DD in the visitor's time zone. */
export const today = () => new Date().toLocaleDateString('en-CA')
