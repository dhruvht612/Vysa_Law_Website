import { useEffect, useMemo, useRef, useState } from 'react'
import { Copy, Mail, Phone, Search, X } from 'lucide-react'
import { areas } from '../data/areas'
import { AdminShell } from './AdminShell'
import { actions, statusLabel, statuses, useAdmin, type Enquiry, type Status } from './store'
import { StatusBadge, fmtDate, urgencyLabel } from './ui'

const areaName = (id: string) => areas.find((a) => a.id === id)?.name ?? 'Not sure'

function Detail({ e, onClose }: { e: Enquiry; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState('')
  useEffect(() => {
    ref.current?.focus()
    const onKey = (ev: KeyboardEvent) => { if (ev.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [e.id, onClose])
  const text = `${e.name}\n${areaName(e.area)} · ${urgencyLabel[e.urgency]}\n${e.summary}\nPhone: ${e.phone || 'none'}\nEmail: ${e.email || 'none'}`
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/50" onMouseDown={(ev) => { if (ev.target === ev.currentTarget) onClose() }}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="enq-h" className="h-full w-full max-w-[32rem] overflow-y-auto bg-ivory p-6 outline-none sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="enq-h" className="display m-0 text-[2rem]">{e.name}</h2>
            <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{areaName(e.area)} · received {fmtDate(e.receivedAt)}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 flex-none cursor-pointer place-content-center border border-ink bg-transparent"><X size={18} strokeWidth={1.5} aria-hidden="true" /></button>
        </div>

        <dl className="m-0 mt-6 border-t border-ink/25">
          {([['Timing', urgencyLabel[e.urgency]], ['Language', e.language], ['Prefers', e.contactMethod]] as const).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-hair py-3 text-[0.9375rem]"><dt className="text-subtle">{k}</dt><dd className="m-0">{v}</dd></div>
          ))}
        </dl>

        <h3 className="m-0 mt-6 text-[1rem] font-medium">What they wrote</h3>
        <p className="mt-2">{e.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {e.phone && <a className="btn btn-ghost !min-h-11 !px-4" href={`tel:${e.phone.replace(/\D/g, '')}`}><Phone size={16} strokeWidth={1.5} aria-hidden="true" />{e.phone}</a>}
          {e.email && <a className="btn btn-ghost !min-h-11 !px-4" href={`mailto:${e.email}`}><Mail size={16} strokeWidth={1.5} aria-hidden="true" />{e.email}</a>}
          <button type="button" className="btn btn-ghost !min-h-11 !px-4" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied('Copied.') } catch { setCopied('Copy not available here.') } }}><Copy size={16} strokeWidth={1.5} aria-hidden="true" />Copy summary</button>
          <span role="status" className="self-center text-[0.875rem] text-subtle">{copied}</span>
        </div>

        <div className="mt-8">
          <label htmlFor="enq-status" className="block text-[1rem] font-medium">Status</label>
          <select id="enq-status" className="field" value={e.status} onChange={(ev) => actions.setStatus([e.id], ev.target.value as Status)}>
            {statuses.map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
          </select>
        </div>
        <div className="mt-6">
          <label htmlFor="enq-notes" className="block text-[1rem] font-medium">Internal notes</label>
          <textarea id="enq-notes" rows={5} className="field mt-2 border border-ink p-3" value={e.notes} onChange={(ev) => actions.setNotes(e.id, ev.target.value)} />
        </div>
      </div>
    </div>
  )
}

export default function Enquiries() {
  const { enquiries } = useAdmin()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Status | 'all'>('all')
  const [sel, setSel] = useState<string[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const headRef = useRef<HTMLInputElement>(null)

  const rows = useMemo(() => enquiries
    .filter((e) => filter === 'all' || e.status === filter)
    .filter((e) => !q || `${e.name} ${e.summary} ${areaName(e.area)}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)), [enquiries, filter, q])
  const ids = rows.map((r) => r.id)
  const chosen = sel.filter((s) => ids.includes(s))
  const all = ids.length > 0 && chosen.length === ids.length
  useEffect(() => { if (headRef.current) headRef.current.indeterminate = chosen.length > 0 && !all })
  const current = enquiries.find((e) => e.id === open)

  return (
    <AdminShell title="Enquiries">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          {(['all', ...statuses] as const).map((s) => {
            const n = s === 'all' ? enquiries.length : enquiries.filter((e) => e.status === s).length
            return <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}
              className={`min-h-11 cursor-pointer border px-3 text-[0.9375rem] transition-colors duration-200 ${filter === s ? 'border-ink bg-ink text-ivory' : 'border-hair bg-transparent text-ink hover:border-ink'}`}>
              {s === 'all' ? 'All' : statusLabel[s]} <span className="tnum opacity-70">{n}</span></button>
          })}
        </div>
        <div className="relative w-full sm:w-72">
          <label htmlFor="enq-q" className="sr-only">Search enquiries</label>
          <Search size={16} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle" />
          <input id="enq-q" type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder="Search name or matter" className="field !mt-0 !pl-9" />
        </div>
      </div>

      <div className="mt-4 flex min-h-11 flex-wrap items-center gap-3 border-y border-ink/25 py-2 text-[0.9375rem]" aria-live="polite">
        {chosen.length === 0 ? <span className="text-subtle">{rows.length} shown. Tick rows to update several at once.</span> : <>
          <span className="font-medium">{chosen.length} selected</span>
          <button type="button" className="link cursor-pointer bg-transparent p-0" onClick={() => { actions.setStatus(chosen, 'contacted'); setSel([]) }}>Mark contacted</button>
          <button type="button" className="link cursor-pointer bg-transparent p-0" onClick={() => { actions.setStatus(chosen, 'closed'); setSel([]) }}>Close</button>
          <button type="button" className="link cursor-pointer bg-transparent p-0 text-subtle" onClick={() => setSel([])}>Clear</button>
        </>}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[44rem] border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">Enquiries received through the website</caption>
          <thead>
            <tr className="border-b border-ink/25 text-subtle">
              <th scope="col" className="w-10 py-3 pr-2"><input ref={headRef} type="checkbox" className="tick" aria-label="Select all shown" checked={all} onChange={() => setSel(all ? [] : ids)} /></th>
              {['Received', 'Name', 'Matter', 'Timing', 'Status'].map((h) => <th key={h} scope="col" className="py-3 pr-4 font-normal">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.id} className={`border-b border-hair align-top transition-colors duration-200 hover:bg-stone ${chosen.includes(e.id) ? 'bg-stone' : ''}`}>
                <td className="py-3 pr-2"><input type="checkbox" className="tick" aria-label={`Select ${e.name}`} checked={chosen.includes(e.id)} onChange={() => setSel((s) => s.includes(e.id) ? s.filter((x) => x !== e.id) : [...s, e.id])} /></td>
                <td className="whitespace-nowrap py-3 pr-4 text-subtle">{fmtDate(e.receivedAt)}</td>
                <td className="py-3 pr-4"><button type="button" onClick={() => setOpen(e.id)} className="link cursor-pointer bg-transparent p-0 text-left font-medium">{e.name}</button></td>
                <td className="py-3 pr-4">{areaName(e.area)}</td>
                <td className="py-3 pr-4">{urgencyLabel[e.urgency]}</td>
                <td className="py-3"><StatusBadge status={e.status} /></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="py-10 text-center text-subtle">No enquiries match.</td></tr>}
          </tbody>
        </table>
      </div>
      {current && <Detail e={current} onClose={() => setOpen(null)} />}
    </AdminShell>
  )
}
