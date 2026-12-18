import { useState } from 'react'
import { A } from '../lib/router'
import { areas } from '../data/areas'
import { today } from '../data/consultation'
import { Arrow } from '../components/ui'
import { AdminShell } from './AdminShell'
import { Detail, areaName } from './Enquiries'
import { awaitingTime, followUpDue, useAdmin } from './store'
import { StatStrip, StatusBadge, activityText, ago, urgencyLabel } from './ui'

export default function Overview() {
  const { enquiries, activity } = useAdmin()
  const [open, setOpen] = useState<string | null>(null)
  const now = today()
  const isOpen = enquiries.filter((e) => e.status !== 'closed')
  const week = enquiries.filter((e) => Date.now() - new Date(e.receivedAt).getTime() < 7 * 864e5).length
  const due = isOpen.filter((e) => followUpDue(e, now))
  const waiting = enquiries.filter(awaitingTime)
  const urgent = isOpen.filter((e) => e.urgency === 'deadline')
  const attention = [...new Set([...urgent, ...due, ...isOpen.filter((e) => e.status === 'new')])].slice(0, 6)
  const byArea = [...areas.map((a) => [a.name, a.id] as const), ['Not sure', 'not-sure'] as const]
    .map(([name, id]) => ({ name, n: enquiries.filter((e) => e.area === id).length })).sort((a, b) => b.n - a.n)
  const max = Math.max(1, ...byArea.map((b) => b.n))
  const recent = [...activity].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 8)
  const nameOf = (id: string) => enquiries.find((e) => e.id === id)?.name ?? 'Removed enquiry'
  const current = enquiries.find((e) => e.id === open)
  const who = (id: string, name: string) => <button type="button" onClick={() => setOpen(id)} className="link cursor-pointer bg-transparent p-0 text-left font-medium">{name}</button>

  return (
    <AdminShell title="Overview">
      <StatStrip items={[
        { label: 'New', value: enquiries.filter((e) => e.status === 'new').length, hint: 'not yet answered' },
        { label: 'Follow-ups due', value: due.length, hint: 'today or earlier' },
        { label: 'Waiting for a time', value: waiting.length, hint: 'consultation not yet set' },
        { label: 'All enquiries', value: enquiries.length, hint: `${week} received this week` },
      ]} />

      <div className="mt-12 grid gap-12 xl:grid-cols-[3fr_2fr]">
        <section aria-labelledby="att-h">
          <h2 id="att-h" className="display m-0 text-[1.75rem]">Needs attention</h2>
          <ul className="m-0 mt-4 list-none border-t border-ink/25 p-0">
            {attention.length === 0 && <li className="border-b border-hair py-4 text-subtle">Nothing waiting.</li>}
            {attention.map((e) => (
              <li key={e.id} className="grid gap-1 border-b border-hair py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <p className="m-0">{who(e.id, e.name)} <span className="text-subtle">· {areaName(e.area)}</span></p>
                  <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{e.summary}</p>
                </div>
                <div className="flex flex-wrap items-start gap-3 sm:flex-col sm:items-end">
                  <StatusBadge status={e.status} />
                  <span className="text-[0.875rem] text-subtle">{followUpDue(e, now) ? <span className="font-medium text-burgundy">Follow-up due</span> : urgencyLabel[e.urgency]} · {ago(e.receivedAt)}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2"><A to="/admin/enquiries" className="link inline-flex items-center gap-2">All enquiries <Arrow /></A><A to="/admin/appointments" className="link inline-flex items-center gap-2">Appointments <Arrow /></A></p>
        </section>

        <div className="grid content-start gap-12">
          <section aria-labelledby="act-h">
            <h2 id="act-h" className="display m-0 text-[1.75rem]">Recent activity</h2>
            <ol className="m-0 mt-4 list-none border-t border-ink/25 p-0">
              {recent.length === 0 && <li className="border-b border-hair py-4 text-subtle">No activity yet.</li>}
              {recent.map((a) => (
                <li key={a.id} className="border-b border-hair py-3 text-[0.9375rem]">
                  <p className="m-0">{who(a.enquiryId, nameOf(a.enquiryId))} <span className="text-subtle">· {ago(a.at)}</span></p>
                  <p className="m-0 mt-0.5 line-clamp-2 text-subtle">{activityText(a)}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="area-h">
            <h2 id="area-h" className="display m-0 text-[1.75rem]">By area of law</h2>
            <ul className="m-0 mt-4 list-none border-t border-ink/25 p-0">
              {byArea.map((b) => (
                <li key={b.name} className="grid grid-cols-[8.5rem_1fr_2rem] items-center gap-3 border-b border-hair py-3 text-[0.9375rem]">
                  <span>{b.name}</span>
                  <span className="h-2 bg-stone" aria-hidden="true"><span className="block h-full bg-burgundy transition-[width] duration-700" style={{ width: `${(b.n / max) * 100}%` }} /></span>
                  <span className="tnum text-right">{b.n}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      {current && <Detail e={current} onClose={() => setOpen(null)} />}
    </AdminShell>
  )
}
