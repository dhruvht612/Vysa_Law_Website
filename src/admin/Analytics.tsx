import { useMemo, useState } from 'react'
import { AdminShell } from './AdminShell'
import { StatStrip, Notice } from './ui'
import { analyticsOn } from '../lib/analytics'

// Sample numbers from a seeded generator so the layout can be judged. Real figures come from the analytics provider.
function series(days: number) {
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const out: { day: Date; visitors: number; views: number }[] = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5)
    const wk = d.getDay() === 0 || d.getDay() === 6 ? 0.7 : 1
    const trend = 1 + (days - i) / days * 0.25
    const v = Math.round((70 + rnd() * 40) * wk * trend)
    out.push({ day: d, visitors: v, views: Math.round(v * (2.1 + rnd() * 0.6)) })
  }
  return out
}
const ALL = series(90)

const pages: [string, number][] = [['Home', 31], ['Practice areas', 14], ['Real estate law', 11], ['Family law', 9], ['Consultation', 8], ['Contact', 7], ['Trupti Vyas', 6], ['Insights', 5], ['Wills and estates', 4], ['Immigration law', 3]]
const sources: [string, number][] = [['Search', 52], ['Direct', 24], ['Google Business Profile', 12], ['Other sites', 8], ['Social', 4]]
const devices: [string, number][] = [['Phone', 61], ['Desktop', 33], ['Tablet', 6]]

function Bars({ rows, id, title, unit = '%' }: { rows: [string, number][]; id: string; title: string; unit?: string }) {
  const max = Math.max(...rows.map((r) => r[1]))
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="display m-0 text-[1.5rem]">{title}</h2>
      <ul className="m-0 mt-3 list-none border-t border-ink/25 p-0">
        {rows.map(([n, v]) => (
          <li key={n} className="grid grid-cols-[9.5rem_1fr_3rem] items-center gap-3 border-b border-hair py-2.5 text-[0.9375rem]">
            <span>{n}</span>
            <span className="h-2 bg-stone" aria-hidden="true"><span className="block h-full bg-burgundy" style={{ width: `${(v / max) * 100}%` }} /></span>
            <span className="tnum text-right">{v}{unit}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Analytics() {
  const [range, setRange] = useState<7 | 30 | 90>(30)
  const data = useMemo(() => ALL.slice(-range), [range])
  const visitors = data.reduce((a, d) => a + d.visitors, 0)
  const views = data.reduce((a, d) => a + d.views, 0)
  const started = Math.round(visitors * 0.058)
  const sent = Math.round(started * 0.46)
  const W = 720, H = 220, P = 8
  const max = Math.max(...data.map((d) => d.visitors)) * 1.1
  const x = (i: number) => P + (i / (data.length - 1)) * (W - P * 2)
  const y = (v: number) => H - P - (v / max) * (H - P * 2 - 14)
  const line = data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(d.visitors).toFixed(1)}`).join(' ')
  const fmt = (d: Date) => d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })
  const funnel: [string, number][] = [['Visited the site', visitors], ['Opened a practice area', Math.round(visitors * 0.34)], ['Opened the consultation page', Math.round(visitors * 0.11)], ['Started the form', started], ['Finished the form', sent]]
  const fmax = funnel[0][1]

  return (
    <AdminShell title="Analytics" actions={
      <div role="group" aria-label="Date range" className="flex gap-2">
        {([7, 30, 90] as const).map((r) => (
          <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}
            className={`min-h-11 cursor-pointer border px-3 text-[0.9375rem] transition-colors duration-200 ${range === r ? 'border-ink bg-ink text-ivory' : 'border-hair bg-transparent text-ink hover:border-ink'}`}>{r} days</button>
        ))}
      </div>
    }>
      <Notice>{analyticsOn ? 'Visit counting is switched on for the live site, but this screen still shows sample numbers. Connect it to your analytics provider to show the real ones.' : 'These are sample numbers. Visit counting is off in this build. Set VITE_PLAUSIBLE_DOMAIN to start counting real visits without cookies.'}</Notice>

      <div className="mt-6">
        <StatStrip items={[
          { label: 'Visitors', value: visitors.toLocaleString('en-CA') },
          { label: 'Page views', value: views.toLocaleString('en-CA'), hint: `${(views / visitors).toFixed(1)} per visit` },
          { label: 'Started the form', value: started },
          { label: 'Finished the form', value: sent, hint: `${((sent / visitors) * 100).toFixed(1)}% of visitors` },
        ]} />
      </div>

      <section className="mt-12" aria-labelledby="trend-h">
        <h2 id="trend-h" className="display m-0 text-[1.5rem]">Visitors per day</h2>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Line chart of daily visitors over the last ${range} days, between ${Math.min(...data.map((d) => d.visitors))} and ${Math.max(...data.map((d) => d.visitors))} a day, trending upward.`} className="mt-3 block h-auto w-full overflow-visible">
          {[0.25, 0.5, 0.75, 1].map((f) => <line key={f} x1={P} x2={W - P} y1={y(max * f * 0.9)} y2={y(max * f * 0.9)} stroke="var(--color-hair)" strokeWidth="1" />)}
          <path d={`${line} L${x(data.length - 1)} ${H - P} L${x(0)} ${H - P} Z`} fill="var(--color-burgundy)" opacity="0.08" />
          <path d={line} fill="none" stroke="var(--color-burgundy)" strokeWidth="2" strokeLinejoin="round" />
          <text x={P} y={H + 14} fontSize="12" fill="var(--color-subtle)">{fmt(data[0].day)}</text>
          <text x={W - P} y={H + 14} fontSize="12" textAnchor="end" fill="var(--color-subtle)">{fmt(data[data.length - 1].day)}</text>
        </svg>
        <table className="sr-only"><caption>Visitors per day</caption><thead><tr><th scope="col">Day</th><th scope="col">Visitors</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.day.toISOString()}><td>{fmt(d.day)}</td><td>{d.visitors}</td></tr>)}</tbody></table>
      </section>

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <Bars id="pg-h" title="Most viewed pages" rows={pages} />
        <div className="grid gap-12 content-start">
          <Bars id="src-h" title="Where visitors come from" rows={sources} />
          <Bars id="dev-h" title="Devices" rows={devices} />
        </div>
      </div>

      <section className="mt-14" aria-labelledby="fun-h">
        <h2 id="fun-h" className="display m-0 text-[1.5rem]">From visit to enquiry</h2>
        <ol className="m-0 mt-3 list-none border-t border-ink/25 p-0">
          {funnel.map(([n, v]) => (
            <li key={n} className="grid grid-cols-[minmax(0,12rem)_1fr_4rem] items-center gap-3 border-b border-hair py-3 text-[0.9375rem] sm:grid-cols-[14rem_1fr_4rem]">
              <span>{n}</span>
              <span className="h-3 bg-stone" aria-hidden="true"><span className="block h-full bg-burgundy" style={{ width: `${(v / fmax) * 100}%` }} /></span>
              <span className="tnum text-right">{v.toLocaleString('en-CA')}</span>
            </li>
          ))}
        </ol>
      </section>
    </AdminShell>
  )
}
