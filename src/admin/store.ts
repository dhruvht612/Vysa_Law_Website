import { useSyncExternalStore } from 'react'
import { articles as seedArticles } from '../data/articles'
import { firm } from '../data/firm'
import type { Meeting, PreferredTime } from '../data/consultation'

export type Status = 'new' | 'contacted' | 'scheduled' | 'in_progress' | 'closed'
export const statusLabel: Record<Status, string> = { new: 'New', contacted: 'Contacted', scheduled: 'Consultation scheduled', in_progress: 'In progress', closed: 'Closed' }
export const statuses = Object.keys(statusLabel) as Status[]

export interface Enquiry {
  id: string
  receivedAt: string            // ISO timestamp
  name: string
  area: string
  urgency: 'deadline' | 'month' | 'none'
  summary: string
  deadline: string              // the date the client mentioned, in their words
  language: 'English' | 'Gujarati' | 'Hindi'
  meeting: Meeting
  preferredDate: string         // YYYY-MM-DD or ''
  preferredTime: PreferredTime
  phone: string
  email: string
  contactMethod: 'phone' | 'email'
  status: Status
  followUp: string              // YYYY-MM-DD or ''
  appointmentAt: string         // local YYYY-MM-DDTHH:mm (as a datetime-local input gives it) or ''
}
/** One line of an enquiry's history. detail holds the note text, the new status id, or the new date ('' when cleared). */
export interface Activity { id: string; enquiryId: string; at: string; kind: 'received' | 'status' | 'note' | 'follow_up' | 'appointment'; detail: string }
export interface ArticleRow { slug: string; area: string; title: string; summary: string; body: string; published: boolean }
export interface Settings { phone: string; email: string; weekdays: string; weekend: string; notifyEmail: string }
interface State { enquiries: Enquiry[]; activity: Activity[]; articles: ArticleRow[]; settings: Settings }

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()
const day = (offset: number) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('en-CA') }
const at = (offset: number, hour: number) => `${day(offset)}T${String(hour).padStart(2, '0')}:00`

// Clearly invented sample records so the panel can be seen working. Replace with real data from a server.
type Seed = [hours: number, area: string, urgency: Enquiry['urgency'], summary: string, language: Enquiry['language'], status: Status,
  extra: Partial<Pick<Enquiry, 'meeting' | 'preferredDate' | 'preferredTime' | 'deadline' | 'followUp' | 'appointmentAt'>>, note: string]
const seeds: Seed[] = [
  [3, 'real-estate-law', 'deadline', 'Closing is in ten days and the lender has asked for new documents.', 'English', 'new', { meeting: 'phone', preferredDate: day(1), preferredTime: 'morning', deadline: 'Closing in ten days' }, ''],
  [9, 'family-law', 'month', 'Separated last month and need to understand parenting and support.', 'Gujarati', 'new', { meeting: 'office', preferredTime: 'afternoon' }, ''],
  [20, 'civil-litigation', 'deadline', 'Received a Statement of Claim and the response date is close.', 'English', 'new', { deadline: 'Response due in 20 days' }, ''],
  [30, 'wills-and-estates', 'none', 'Would like a will and powers of attorney for a couple.', 'Hindi', 'contacted', { meeting: 'office', followUp: day(0) }, 'Left a voicemail. Try again after 5.'],
  [52, 'immigration-law', 'month', 'Sponsorship application for a spouse; refused once before.', 'English', 'contacted', { meeting: 'video', preferredDate: day(3), followUp: day(2) }, ''],
  [70, 'business-law', 'none', 'Two partners starting a company and want a shareholder agreement.', 'English', 'scheduled', { meeting: 'office', appointmentAt: at(2, 10) }, 'Booked for a morning meeting.'],
  [96, 'not-sure', 'none', 'A neighbour dispute about a fence that may involve the property deed.', 'English', 'new', {}, ''],
  [130, 'real-estate-law', 'month', 'Selling a condo and buying a house, trying to time both.', 'Gujarati', 'in_progress', { meeting: 'phone', appointmentAt: at(-3, 14) }, 'Consultation held. Waiting for the listing agreement.'],
  [200, 'family-law', 'none', 'Questions about a separation agreement drafted by the other side.', 'English', 'closed', {}, 'Asked for a quote only.'],
  [320, 'civil-litigation', 'month', 'Unpaid invoice from a small business client.', 'English', 'closed', {}, 'Resolved directly with the client.'],
]

function seed(): Pick<State, 'enquiries' | 'activity'> {
  const activity: Activity[] = []
  const enquiries = seeds.map(([h, area, urgency, summary, language, status, extra, note], i): Enquiry => {
    const e: Enquiry = {
      id: `s${i + 1}`, receivedAt: hoursAgo(h), name: `Sample client ${i + 1}`, area, urgency, summary, language, status,
      deadline: '', meeting: 'any', preferredDate: '', preferredTime: 'any', followUp: '', appointmentAt: '',
      phone: i % 3 === 1 ? '' : `416-555-01${String(i).padStart(2, '0')}`,
      email: i % 3 === 0 ? '' : `sample${i + 1}@example.com`,
      contactMethod: i % 3 === 1 ? 'email' : 'phone',
      ...extra,
    }
    const log = (hoursLater: number, kind: Activity['kind'], detail: string) =>
      activity.push({ id: `${e.id}-${activity.length}`, enquiryId: e.id, at: hoursAgo(Math.max(0.5, h - hoursLater)), kind, detail })
    log(0, 'received', '')
    if (status !== 'new') log(2, 'status', status === 'closed' || status === 'in_progress' ? 'contacted' : status)
    if (e.appointmentAt) log(2.5, 'appointment', e.appointmentAt)
    if (status === 'closed' || status === 'in_progress') log(3, 'status', status)
    if (note) log(3.5, 'note', note)
    if (e.followUp) log(4, 'follow_up', e.followUp)
    return e
  })
  return { enquiries, activity }
}

const KEY = 'vyas-admin-demo-v2'
const initial = (): State => ({
  ...seed(),
  articles: seedArticles.map((a) => ({ slug: a.slug, area: a.area, title: a.title, summary: a.summary, body: a.body.join('\n\n'), published: true })),
  settings: { phone: firm.phone, email: firm.email, weekdays: firm.hours.weekdays, weekend: firm.hours.weekend, notifyEmail: firm.email },
})

let state: State = initial()
try {
  localStorage.removeItem('vyas-admin-demo-v1') // the earlier demo's sample data, in the old shape
  const raw = localStorage.getItem(KEY)
  if (raw) { const s = JSON.parse(raw) as State; if (s?.enquiries && s?.activity && s?.articles && s?.settings) state = s }
} catch { /* storage unavailable: the demo still works in memory */ }

const listeners = new Set<() => void>()
function commit(next: State) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }
export const useAdmin = () => useSyncExternalStore(subscribe, () => state)

const entry = (enquiryId: string, kind: Activity['kind'], detail: string): Activity => ({ id: newId(), enquiryId, at: new Date().toISOString(), kind, detail })
/** Applies a change to some enquiries and records one history line for each one that actually changed. */
function change(ids: string[], kind: Activity['kind'], field: 'status' | 'followUp' | 'appointmentAt', value: string) {
  const hit = state.enquiries.filter((e) => ids.includes(e.id) && e[field] !== value)
  if (hit.length === 0) return
  const hitIds = new Set(hit.map((e) => e.id))
  commit({
    ...state,
    enquiries: state.enquiries.map((e) => hitIds.has(e.id) ? { ...e, [field]: value } : e),
    activity: [...state.activity, ...hit.map((e) => entry(e.id, kind, value))],
  })
}

export const actions = {
  setStatus(ids: string[], status: Status) { change(ids, 'status', 'status', status) },
  setFollowUp(id: string, date: string) { change([id], 'follow_up', 'followUp', date) },
  /** Setting a time on a new or contacted enquiry also marks it scheduled. */
  setAppointment(id: string, when: string) {
    change([id], 'appointment', 'appointmentAt', when)
    const e = state.enquiries.find((x) => x.id === id)
    if (when && e && (e.status === 'new' || e.status === 'contacted')) change([id], 'status', 'status', 'scheduled')
  },
  addNote(id: string, text: string) {
    const t = text.trim().slice(0, 2000)
    if (t) commit({ ...state, activity: [...state.activity, entry(id, 'note', t)] })
  },
  saveArticle(slug: string, patch: Partial<ArticleRow>) { commit({ ...state, articles: state.articles.map((a) => a.slug === slug ? { ...a, ...patch } : a) }) },
  saveSettings(s: Settings) { commit({ ...state, settings: s }) },
  reset() { try { localStorage.removeItem(KEY) } catch { /* ignore */ } commit(initial()) },
}

/** Open, has a follow-up date, and that date is today or earlier. */
export const followUpDue = (e: Enquiry, today: string) => e.status !== 'closed' && !!e.followUp && e.followUp <= today
/** Asked to meet, still open, and no time has been set yet. */
export const awaitingTime = (e: Enquiry) => (e.status === 'new' || e.status === 'contacted') && !e.appointmentAt

let entered = false
const gateListeners = new Set<() => void>()
export const useEntered = () => useSyncExternalStore((l) => { gateListeners.add(l); return () => { gateListeners.delete(l) } }, () => entered)
export const setEntered = (v: boolean) => { entered = v; gateListeners.forEach((l) => l()) }
