import { useState, type ReactNode } from 'react'
import { meetingLabel, timeLabel } from '../data/consultation'
import { AdminShell } from './AdminShell'
import { BOOKING, Detail, areaName } from './Enquiries'
import { awaitingTime, useAdmin, type Enquiry } from './store'
import { Notice, StatusBadge, fmtDay, fmtWhen, urgencyLabel } from './ui'

/** Requests without a time, earliest preferred day first, then those with no preference (oldest enquiry first). */
const byPreference = (a: Enquiry, b: Enquiry) =>
  (a.preferredDate || '9999').localeCompare(b.preferredDate || '9999') || a.receivedAt.localeCompare(b.receivedAt)

export default function Appointments() {
  const { enquiries } = useAdmin()
  const [open, setOpen] = useState<string | null>(null)
  const now = Date.now()
  const waiting = enquiries.filter(awaitingTime).sort(byPreference)
  const timed = enquiries.filter((e) => e.appointmentAt).sort((a, b) => a.appointmentAt.localeCompare(b.appointmentAt))
  const upcoming = timed.filter((e) => new Date(e.appointmentAt).getTime() >= now && e.status !== 'closed')
  const past = timed.filter((e) => new Date(e.appointmentAt).getTime() < now).reverse().slice(0, 10)
  const current = enquiries.find((e) => e.id === open)
  const name = (e: Enquiry) => <button type="button" onClick={() => setOpen(e.id)} className="link cursor-pointer bg-transparent p-0 text-left font-medium">{e.name}</button>

  return (
    <AdminShell title="Appointments" actions={BOOKING
      ? <a href={BOOKING} className="btn btn-ghost !min-h-11 !px-4" target="_blank" rel="noopener noreferrer">Open the booking page<span className="sr-only"> (new tab)</span></a>
      : undefined}>
      {!BOOKING && <div className="mb-8"><Notice>No online booking page is connected. Set VITE_BOOKING_URL to the firm’s Cal.com, Calendly or Microsoft Bookings page to link it here and on the consultation form.</Notice></div>}

      <Section id="ap-wait" title="Waiting for a time" count={waiting.length} empty="Every open request has a time, or nobody has asked yet."
        intro="Open enquiries with no consultation time set. Agree a time with the client, then enter it on the enquiry.">
        {waiting.map((e) => (
          <Row key={e.id} e={e} name={name(e)}
            when={<>{e.preferredDate ? fmtDay(e.preferredDate) : 'Any day'}{e.preferredTime !== 'any' && `, ${timeLabel[e.preferredTime].toLowerCase()}`}</>}
            sub={`${meetingLabel[e.meeting]} · ${urgencyLabel[e.urgency]}`} />
        ))}
      </Section>

      <Section id="ap-next" title="Upcoming" count={upcoming.length} empty="No consultations are scheduled.">
        {upcoming.map((e) => <Row key={e.id} e={e} name={name(e)} when={fmtWhen(e.appointmentAt)} sub={meetingLabel[e.meeting]} />)}
      </Section>

      <Section id="ap-past" title="Recent past" count={past.length} empty="No past consultations yet.">
        {past.map((e) => <Row key={e.id} e={e} name={name(e)} when={fmtWhen(e.appointmentAt)} sub={meetingLabel[e.meeting]} />)}
      </Section>

      {current && <Detail e={current} onClose={() => setOpen(null)} />}
    </AdminShell>
  )
}

function Section({ id, title, count, intro, empty, children }: { id: string; title: string; count: number; intro?: string; empty: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mb-12">
      <h2 id={id} className="display m-0 text-[1.75rem]">{title} <span className="tnum text-[1.25rem] text-subtle">{count}</span></h2>
      {intro && <p className="m-0 mt-2 max-w-[60ch] text-[0.9375rem] text-subtle">{intro}</p>}
      <ul className="m-0 mt-4 list-none border-t border-ink/25 p-0">
        {count === 0 ? <li className="border-b border-hair py-4 text-subtle">{empty}</li> : children}
      </ul>
    </section>
  )
}

function Row({ e, name, when, sub }: { e: Enquiry; name: ReactNode; when: ReactNode; sub: string }) {
  return (
    <li className="grid gap-1 border-b border-hair py-4 sm:grid-cols-[13rem_1fr_auto] sm:items-start sm:gap-6">
      <p className="m-0 font-medium tnum">{when}</p>
      <div>
        <p className="m-0">{name} <span className="text-subtle">· {areaName(e.area)} · {e.language}</span></p>
        <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{sub}</p>
      </div>
      <StatusBadge status={e.status} />
    </li>
  )
}
