import { A } from '../lib/router'
import { areas } from '../data/areas'
import { Arrow } from '../components/ui'
import { AdminShell } from './AdminShell'
import { useAdmin } from './store'
import { StatStrip, StatusBadge, ago, urgencyLabel } from './ui'

export default function Overview() {
  const { enquiries } = useAdmin()
  const open = enquiries.filter((e) => e.status !== 'closed')
  const week = enquiries.filter((e) => Date.now() - new Date(e.receivedAt).getTime() < 7 * 864e5).length
  const stale = enquiries.filter((e) => e.status === 'new' && Date.now() - new Date(e.receivedAt).getTime() > 24 * 36e5).length
  const urgent = open.filter((e) => e.urgency === 'deadline')
  const byArea = [...areas.map((a) => [a.name, a.id] as const), ['Not sure', 'not-sure'] as const]
    .map(([name, id]) => ({ name, n: enquiries.filter((e) => e.area === id).length })).sort((a, b) => b.n - a.n)
  const max = Math.max(1, ...byArea.map((b) => b.n))
  const attention = [...urgent, ...open.filter((e) => e.status === 'new' && e.urgency !== 'deadline')].slice(0, 5)

  return (
    <AdminShell title="Overview">
      <StatStrip items={[
        { label: 'New', value: enquiries.filter((e) => e.status === 'new').length, hint: 'not yet answered' },
        { label: 'Waiting over a day', value: stale, hint: 'new and older than 24 h' },
        { label: 'Received this week', value: week },
        { label: 'Date within two weeks', value: urgent.length, hint: 'still open' },
      ]} />

      <div className="mt-12 grid gap-12 xl:grid-cols-[3fr_2fr]">
        <section aria-labelledby="att-h">
          <h2 id="att-h" className="display m-0 text-[1.75rem]">Needs attention</h2>
          <ul className="m-0 mt-4 list-none border-t border-ink/25 p-0">
            {attention.length === 0 && <li className="border-b border-hair py-4 text-subtle">Nothing waiting.</li>}
            {attention.map((e) => (
              <li key={e.id} className="grid gap-1 border-b border-hair py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <p className="m-0 font-medium">{e.name} <span className="font-normal text-subtle">· {areas.find((a) => a.id === e.area)?.name ?? 'Not sure'}</span></p>
                  <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{e.summary}</p>
                </div>
                <div className="flex items-start gap-3 sm:flex-col sm:items-end">
                  <StatusBadge status={e.status} />
                  <span className="text-[0.875rem] text-subtle">{urgencyLabel[e.urgency]} · {ago(e.receivedAt)}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5"><A to="/admin/enquiries" className="link">All enquiries <Arrow /></A></p>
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
    </AdminShell>
  )
}
