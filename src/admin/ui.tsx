import type { ReactNode } from 'react'
import { statusLabel, type Status } from './store'

const tone: Record<Status, string> = {
  new: 'bg-burgundy text-ivory border-burgundy',
  contacted: 'bg-transparent text-ink border-ink',
  booked: 'bg-ink text-ivory border-ink',
  closed: 'bg-transparent text-subtle border-hair',
}
export function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-block whitespace-nowrap border px-2 py-0.5 text-[0.8125rem] leading-5 ${tone[status]}`}>{statusLabel[status]}</span>
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
      <h1 className="display m-0 text-[clamp(2rem,3.4vw,2.75rem)]">{title}</h1>
      {children}
    </div>
  )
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
export const ago = (iso: string) => {
  const h = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 3_600_000))
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`
}

export const urgencyLabel = { deadline: 'Date within two weeks', month: 'Within a month', none: 'No fixed date' } as const
