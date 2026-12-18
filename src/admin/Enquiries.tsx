import { useEffect, useMemo, useRef, useState } from 'react'
import { Copy, Mail, Phone, Search, X } from 'lucide-react'
import { areas } from '../data/areas'
import { meetingLabel, timeLabel, today } from '../data/consultation'
import { AdminShell } from './AdminShell'
import { actions, followUpDue, statusLabel, statuses, useAdmin, type Enquiry, type Status } from './store'
import { StatusBadge, activityText, fmtDate, fmtDay, urgencyLabel } from './ui'

export const areaName = (id: string) => areas.find((a) => a.id === id)?.name ?? 'Not sure'
// The firm's own scheduling page, if configured (same variable the consultation form uses). Only https links are used.
export const BOOKING = /^https:\/\//.test(import.meta.env.VITE_BOOKING_URL ?? '') ? import.meta.env.VITE_BOOKING_URL! : ''

const clearBtn = 'link cursor-pointer bg-transparent p-0 text-[0.875rem] text-subtle'

export function Detail({ e, onClose }: { e: Enquiry; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { activity } = useAdmin()
  const [copied, setCopied] = useState('')
  const [note, setNote] = useState('')
  // The parent passes a new onClose on every render; keep the latest in a ref so focus only moves when the panel opens.
  const closeRef = useRef(onClose)
  useEffect(() => { closeRef.current = onClose })
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null
    ref.current?.focus()
    const onKey = (ev: KeyboardEvent) => { if (ev.key === 'Escape') closeRef.current() }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); back?.focus?.() }
  }, [e.id])
  const history = activity.filter((a) => a.enquiryId === e.id).sort((a, b) => b.at.localeCompare(a.at))
  const text = `${e.name}\n${areaName(e.area)} · ${urgencyLabel[e.urgency]}\n${e.summary}\nPhone: ${e.phone || 'none'}\nEmail: ${e.email || 'none'}`
  const asked = [e.meeting !== 'any' ? meetingLabel[e.meeting] : '', e.preferredDate ? fmtDay(e.preferredDate) : '', e.preferredTime !== 'any' ? timeLabel[e.preferredTime] : ''].filter(Boolean).join(', ')
  const facts: [string, string][] = [
    ['Timing', urgencyLabel[e.urgency]],
    ...(e.deadline ? [['Date given', e.deadline] as [string, string]] : []),
    ['Language', e.language],
    ['Prefers', e.contactMethod],
    ['Meeting', asked || 'No preference given'],
  ]

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/50" onMouseDown={(ev) => { if (ev.target === ev.currentTarget) onClose() }}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="enq-h" className="h-full w-full max-w-[34rem] overflow-y-auto bg-ivory p-6 outline-none sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="enq-h" className="display m-0 text-[2rem]">{e.name}</h2>
            <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{areaName(e.area)} · received {fmtDate(e.receivedAt)}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 flex-none cursor-pointer place-content-center border border-ink bg-transparent"><X size={18} strokeWidth={1.5} aria-hidden="true" /></button>
        </div>

        <dl className="m-0 mt-6 border-t border-ink/25">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-hair py-3 text-[0.9375rem]"><dt className="text-subtle">{k}</dt><dd className="m-0">{v}</dd></div>
          ))}
        </dl>

        <h3 className="m-0 mt-6 text-[1rem] font-medium">What they wrote</h3>
        <p className="mt-2 whitespace-pre-wrap break-words">{e.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {e.phone && <a className="btn btn-ghost !min-h-11 !px-4" href={`tel:${e.phone.replace(/\D/g, '')}`}><Phone size={16} strokeWidth={1.5} aria-hidden="true" />{e.phone}</a>}
          {e.email && <a className="btn btn-ghost !min-h-11 !px-4" href={`mailto:${e.email}`}><Mail size={16} strokeWidth={1.5} aria-hidden="true" />{e.email}</a>}
          <button type="button" className="btn btn-ghost !min-h-11 !px-4" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied('Copied.') } catch { setCopied('Copy not available here.') } }}><Copy size={16} strokeWidth={1.5} aria-hidden="true" />Copy summary</button>
          <span role="status" className="self-center text-[0.875rem] text-subtle">{copied}</span>
        </div>

        <div className="mt-8 grid gap-6 border-t border-ink/25 pt-6">
          <div>
            <label htmlFor="enq-status" className="block text-[1rem] font-medium">Status</label>
            <select id="enq-status" className="field" value={e.status} onChange={(ev) => actions.setStatus([e.id], ev.target.value as Status)}>
              {statuses.map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
            </select>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="enq-follow" className="block text-[1rem] font-medium">Follow up on</label>
              <input id="enq-follow" type="date" className="field" value={e.followUp} onChange={(ev) => actions.setFollowUp(e.id, ev.target.value)} />
              {e.followUp && <button type="button" className={`${clearBtn} mt-2`} onClick={() => actions.setFollowUp(e.id, '')}>Clear follow-up</button>}
            </div>
            <div>
              <label htmlFor="enq-appt" className="block text-[1rem] font-medium">Consultation time</label>
              <input id="enq-appt" type="datetime-local" step={900} className="field" value={e.appointmentAt} aria-describedby="enq-appt-h" onChange={(ev) => actions.setAppointment(e.id, ev.target.value)} />
              <p id="enq-appt-h" className="m-0 mt-2 text-[0.875rem] text-subtle">The time agreed with the client. Setting it marks a new enquiry scheduled.</p>
              {e.appointmentAt && <button type="button" className={`${clearBtn} mt-1`} onClick={() => actions.setAppointment(e.id, '')}>Clear time</button>}
            </div>
          </div>
          {BOOKING && <p className="m-0 text-[0.9375rem]"><a href={BOOKING} className="link" target="_blank" rel="noopener noreferrer">Open the booking page<span className="sr-only"> (new tab)</span></a></p>}
        </div>

        <form className="mt-8 border-t border-ink/25 pt-6" onSubmit={(ev) => { ev.preventDefault(); actions.addNote(e.id, note); setNote('') }}>
          <label htmlFor="enq-note" className="block text-[1rem] font-medium">Add an internal note</label>
          <p id="enq-note-h" className="m-0 mt-1 text-[0.875rem] text-subtle">Staff only. Keep it to what is needed to follow up.</p>
          <textarea id="enq-note" rows={3} maxLength={2000} className="field mt-2 border border-ink p-3" aria-describedby="enq-note-h" value={note} onChange={(ev) => setNote(ev.target.value)} />
          <button type="submit" className="btn btn-ghost mt-3 !min-h-11 !px-4" disabled={!note.trim()}>Add note</button>
        </form>

        <section aria-labelledby="enq-hist" className="mt-8 border-t border-ink/25 pt-6">
          <h3 id="enq-hist" className="m-0 text-[1rem] font-medium">History</h3>
          <ol className="m-0 mt-3 list-none p-0">
            {history.map((a) => (
              <li key={a.id} className="grid gap-1 border-b border-hair py-3 text-[0.9375rem] sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                <span className="text-subtle">{fmtDate(a.at)}</span>
                <span className={a.kind === 'note' ? 'whitespace-pre-wrap break-words' : 'text-subtle'}>{a.kind === 'note' && <span className="sr-only">Note: </span>}{activityText(a)}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}

export default function Enquiries() {
  const { enquiries } = useAdmin()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Status | 'all'>('all')
  const [area, setArea] = useState('all')
  const [sel, setSel] = useState<string[]>([])
  const [confirmClose, setConfirmClose] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const headRef = useRef<HTMLInputElement>(null)
  const now = today()

  const rows = useMemo(() => enquiries
    .filter((e) => filter === 'all' || e.status === filter)
    .filter((e) => area === 'all' || e.area === area)
    .filter((e) => !q || `${e.name} ${e.summary} ${areaName(e.area)} ${e.phone} ${e.email}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)), [enquiries, filter, area, q])
  const ids = rows.map((r) => r.id)
  const chosen = sel.filter((s) => ids.includes(s))
  const all = ids.length > 0 && chosen.length === ids.length
  useEffect(() => { if (headRef.current) headRef.current.indeterminate = chosen.length > 0 && !all })
  useEffect(() => { if (chosen.length === 0) setConfirmClose(false) }, [chosen.length])
  const current = enquiries.find((e) => e.id === open)
  const bulk = (s: Status) => { actions.setStatus(chosen, s); setSel([]); setConfirmClose(false) }

  return (
    <AdminShell title="Enquiries">
      <div className="grid gap-4">
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          {(['all', ...statuses] as const).map((s) => {
            const n = s === 'all' ? enquiries.length : enquiries.filter((e) => e.status === s).length
            return <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}
              className={`min-h-11 cursor-pointer border px-3 text-[0.9375rem] transition-colors duration-200 ${filter === s ? 'border-ink bg-ink text-ivory' : 'border-hair bg-transparent text-ink hover:border-ink'}`}>
              {s === 'all' ? 'All' : statusLabel[s]} <span className="tnum opacity-70">{n}</span></button>
          })}
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <div className="w-full sm:w-64">
            <label htmlFor="enq-area" className="block text-[0.9375rem] text-subtle">Area of law</label>
            <select id="enq-area" className="field !mt-1" value={area} onChange={(ev) => setArea(ev.target.value)}>
              <option value="all">All areas</option>
              {areas.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              <option value="not-sure">Not sure</option>
            </select>
          </div>
          <div className="relative w-full sm:w-72">
            <label htmlFor="enq-q" className="block text-[0.9375rem] text-subtle">Search</label>
            <Search size={16} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3 text-subtle" />
            <input id="enq-q" type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder="Name, matter, phone or email" className="field !mt-1 !pl-9" />
          </div>
        </div>
      </div>

      <div className="mt-6 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 border-y border-ink/25 py-2 text-[0.9375rem]" aria-live="polite">
        {chosen.length === 0 ? <span className="text-subtle">{rows.length} shown. Tick rows to update several at once.</span>
          : confirmClose ? <>
            <span className="font-medium">Close {chosen.length} {chosen.length === 1 ? 'enquiry' : 'enquiries'}?</span>
            <button type="button" className="btn !min-h-11 !px-4" onClick={() => bulk('closed')}>Yes, close</button>
            <button type="button" className="link cursor-pointer bg-transparent p-0" onClick={() => setConfirmClose(false)}>Cancel</button>
          </> : <>
            <span className="font-medium">{chosen.length} selected</span>
            <button type="button" className="link cursor-pointer bg-transparent p-0" onClick={() => bulk('contacted')}>Mark contacted</button>
            <button type="button" className="link cursor-pointer bg-transparent p-0" onClick={() => setConfirmClose(true)}>Close</button>
            <button type="button" className="link cursor-pointer bg-transparent p-0 text-subtle" onClick={() => setSel([])}>Clear selection</button>
          </>}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[50rem] border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">Enquiries received through the website</caption>
          <thead>
            <tr className="border-b border-ink/25 text-subtle">
              <th scope="col" className="w-10 py-3 pr-2"><input ref={headRef} type="checkbox" className="tick" aria-label="Select all shown" checked={all} onChange={() => setSel(all ? [] : ids)} /></th>
              {['Received', 'Name', 'Matter', 'Timing', 'Follow up', 'Status'].map((h) => <th key={h} scope="col" className="py-3 pr-4 font-normal">{h}</th>)}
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
                <td className="whitespace-nowrap py-3 pr-4">{e.followUp && e.status !== 'closed'
                  ? <span className={followUpDue(e, now) ? 'font-medium text-burgundy' : ''}>{fmtDay(e.followUp)}{followUpDue(e, now) && <span> · due</span>}</span>
                  : <span className="text-subtle">None</span>}</td>
                <td className="py-3"><StatusBadge status={e.status} /></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={7} className="py-10 text-center text-subtle">No enquiries match. Try All areas, or clear the search.</td></tr>}
          </tbody>
        </table>
      </div>
      {current && <Detail e={current} onClose={() => setOpen(null)} />}
    </AdminShell>
  )
}
