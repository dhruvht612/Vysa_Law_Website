import { useSyncExternalStore } from 'react'
import { articles as seedArticles } from '../data/articles'
import { firm } from '../data/firm'

export type Status = 'new' | 'contacted' | 'booked' | 'closed'
export const statusLabel: Record<Status, string> = { new: 'New', contacted: 'Contacted', booked: 'Consultation booked', closed: 'Closed' }
export const statuses = Object.keys(statusLabel) as Status[]

export interface Enquiry {
  id: string
  receivedAt: string
  name: string
  area: string
  urgency: 'deadline' | 'month' | 'none'
  summary: string
  language: 'English' | 'Gujarati' | 'Hindi'
  phone: string
  email: string
  contactMethod: 'phone' | 'email'
  status: Status
  notes: string
}
export interface ArticleRow { slug: string; area: string; title: string; summary: string; body: string; published: boolean }
export interface Settings { phone: string; email: string; weekdays: string; weekend: string; notifyEmail: string }
interface State { enquiries: Enquiry[]; articles: ArticleRow[]; settings: Settings }

const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()
// Clearly invented sample records so the panel can be seen working. Replace with real data from a server.
const rows: [number, string, Enquiry["urgency"], string, Enquiry["language"], Status, string][] = [
  [3, 'real-estate-law', 'deadline', 'Closing is in ten days and the lender has asked for new documents.', 'English', 'new', ''],
  [9, 'family-law', 'month', 'Separated last month and need to understand parenting and support.', 'Gujarati', 'new', ''],
  [20, 'civil-litigation', 'deadline', 'Received a Statement of Claim and the response date is close.', 'English', 'new', ''],
  [30, 'wills-and-estates', 'none', 'Would like a will and powers of attorney for a couple.', 'Hindi', 'contacted', 'Left a voicemail. Try again after 5.'],
  [52, 'immigration-law', 'month', 'Sponsorship application for a spouse; refused once before.', 'English', 'contacted', ''],
  [70, 'business-law', 'none', 'Two partners starting a company and want a shareholder agreement.', 'English', 'booked', 'Booked for Thursday morning.'],
  [96, 'not-sure', 'none', 'A neighbour dispute about a fence that may involve the property deed.', 'English', 'new', ''],
  [130, 'real-estate-law', 'month', 'Selling a condo and buying a house, trying to time both.', 'Gujarati', 'booked', ''],
  [200, 'family-law', 'none', 'Questions about a separation agreement drafted by the other side.', 'English', 'closed', 'Asked for a quote only.'],
  [320, 'civil-litigation', 'month', 'Unpaid invoice from a small business client.', 'English', 'closed', 'Resolved directly with the client.'],
]
const seedEnquiries = (): Enquiry[] => rows.map(([h, area, urgency, summary, language, status, notes], i) => ({
  id: `s${i + 1}`,
  receivedAt: hoursAgo(h),
  name: `Sample client ${i + 1}`,
  area, urgency, summary, language, status, notes,
  phone: i % 3 === 1 ? '' : `416-555-01${String(i).padStart(2, '0')}`,
  email: i % 3 === 0 ? '' : `sample${i + 1}@example.com`,
  contactMethod: i % 3 === 1 ? 'email' : 'phone',
}))

const KEY = 'vyas-admin-demo-v1'
const initial = (): State => ({
  enquiries: seedEnquiries(),
  articles: seedArticles.map((a) => ({ slug: a.slug, area: a.area, title: a.title, summary: a.summary, body: a.body.join('\n\n'), published: true })),
  settings: { phone: firm.phone, email: firm.email, weekdays: firm.hours.weekdays, weekend: firm.hours.weekend, notifyEmail: firm.email },
})

let state: State = initial()
try {
  const raw = localStorage.getItem(KEY)
  if (raw) { const s = JSON.parse(raw) as State; if (s?.enquiries && s?.articles && s?.settings) state = s }
} catch { /* storage unavailable: the demo still works in memory */ }

const listeners = new Set<() => void>()
function commit(next: State) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }
export const useAdmin = () => useSyncExternalStore(subscribe, () => state)

export const actions = {
  setStatus(ids: string[], status: Status) { commit({ ...state, enquiries: state.enquiries.map((e) => ids.includes(e.id) ? { ...e, status } : e) }) },
  setNotes(id: string, notes: string) { commit({ ...state, enquiries: state.enquiries.map((e) => e.id === id ? { ...e, notes } : e) }) },
  saveArticle(slug: string, patch: Partial<ArticleRow>) { commit({ ...state, articles: state.articles.map((a) => a.slug === slug ? { ...a, ...patch } : a) }) },
  saveSettings(s: Settings) { commit({ ...state, settings: s }) },
  reset() { try { localStorage.removeItem(KEY) } catch { /* ignore */ } commit(initial()) },
}

let entered = false
const gateListeners = new Set<() => void>()
export const useEntered = () => useSyncExternalStore((l) => { gateListeners.add(l); return () => { gateListeners.delete(l) } }, () => entered)
export const setEntered = (v: boolean) => { entered = v; gateListeners.forEach((l) => l()) }
