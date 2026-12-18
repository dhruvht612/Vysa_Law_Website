import type { ReactNode } from 'react'
import { statusLabel, type Activity, type Status } from './store'

const tone: Record<Status, string> = {
  new: 'bg-burgundy text-ivory border-burgundy',
  contacted: 'bg-transparent text-ink border-ink',
  scheduled: 'bg-ink text-ivory border-ink',
  in_progress: 'bg-stone text-ink border-ink',
  closed: 'bg-transparent text-subtle border-hair',
}
export function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-block whitespace-nowrap border px-2 py-0.5 text-[0.8125rem] leading-5 ${tone[status]}`}>{statusLabel[status]}</span>
}

/** One ruled row of figures, not a grid of boxes. */
export function StatStrip({ items }: { items: { label: string; value: number | string; hint?: string }[] }) {
  return (
    <dl className="m-0 grid grid-cols-2 border-y border-ink/25 lg:grid-cols-4">
      {items.map((s, i) => (
        <div key={s.label} className={`px-1 py-5 sm:px-6 ${i % 2 === 1 ? 'border-l border-hair' : ''} ${i > 0 ? 'lg:border-l lg:border-hair' : ''} ${i >= 2 ? 'border-t border-hair lg:border-t-0' : ''}`}>
          <dt className="text-[0.9375rem] text-subtle">{s.label}</dt>
          <dd className="m-0 mt-1 font-serif text-[clamp(2.5rem,4vw,3.5rem)] leading-none tnum">{s.value}</dd>
          {s.hint && <dd className="m-0 mt-2 text-[0.875rem] text-subtle">{s.hint}</dd>}
        </div>
      ))}
    </dl>
  )
}

export function Notice({ children }: { children: ReactNode }) {
  return <p role="note" className="m-0 border border-hair bg-stone px-4 py-3 text-[0.9375rem] text-ink">{children}</p>
}

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString('en-CA', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
/** "YYYY-MM-DD" -> "Thu, Dec 18", read as a local date (not UTC midnight). */
export const fmtDay = (ymd: string) =>
  new Date(`${ymd}T12:00`).toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' })
/** Local "YYYY-MM-DDTHH:mm" -> "Thu, Dec 18, 10:00 a.m." */
export const fmtWhen = (local: string) =>
  new Date(local).toLocaleString('en-CA', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
export const ago = (iso: string) => {
  const h = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 3_600_000))
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`
}

export const urgencyLabel = { deadline: 'Date within two weeks', month: 'Within a month', none: 'No fixed date' } as const

export function activityText(a: Activity) {
  switch (a.kind) {
    case 'received': return 'Enquiry received through the website'
    case 'status': return `Status changed to ${statusLabel[a.detail as Status] ?? a.detail}`
    case 'note': return a.detail
    case 'follow_up': return a.detail ? `Follow-up set for ${fmtDay(a.detail)}` : 'Follow-up date cleared'
    case 'appointment': return a.detail ? `Consultation set for ${fmtWhen(a.detail)}` : 'Consultation time cleared'
  }
}
