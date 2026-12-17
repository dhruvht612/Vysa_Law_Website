import { useState } from 'react'
import { AdminShell } from './AdminShell'
import { actions, useAdmin, type Settings as S } from './store'
import { Notice } from './ui'

const fields: [keyof S, string, string][] = [
  ['phone', 'Main phone', 'tel'],
  ['email', 'Public email', 'email'],
  ['notifyEmail', 'Send new enquiries to', 'email'],
  ['weekdays', 'Weekday hours', 'text'],
  ['weekend', 'Weekend hours', 'text'],
]

export default function Settings() {
  const { settings } = useAdmin()
  const [v, setV] = useState<S>(settings)
  const [saved, setSaved] = useState(false)
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT
  return (
    <AdminShell title="Settings">
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <form onSubmit={(e) => { e.preventDefault(); actions.saveSettings(v); setSaved(true) }} className="grid gap-5">
          <Notice>These values are kept in this browser. The public site reads its contact details from the project files.</Notice>
          {fields.map(([k, label, type]) => (
            <div key={k}><label htmlFor={`s-${k}`} className="block font-medium">{label}</label>
              <input id={`s-${k}`} type={type} className="field" value={v[k]} onChange={(e) => { setV({ ...v, [k]: e.target.value }); setSaved(false) }} /></div>
          ))}
          <div className="flex flex-wrap items-center gap-4">
            <button className="btn" type="submit">Save settings</button>
            <span role="status" className="text-[0.9375rem] text-subtle">{saved ? 'Saved in this browser.' : ''}</span>
          </div>
        </form>
        <section aria-labelledby="sys-h">
          <h2 id="sys-h" className="display m-0 text-[1.75rem]">Connections</h2>
          <dl className="m-0 mt-4 border-t border-ink/25 text-[0.9375rem]">
            <div className="grid grid-cols-[8rem_1fr] gap-4 border-b border-hair py-3"><dt className="text-subtle">Enquiry form</dt><dd className="m-0">{endpoint ? 'Sends to the configured endpoint.' : 'Not connected. It prepares a message for the visitor to send.'}</dd></div>
            <div className="grid grid-cols-[8rem_1fr] gap-4 border-b border-hair py-3"><dt className="text-subtle">Sign-in</dt><dd className="m-0">Not connected. Needs a server.</dd></div>
          </dl>
          <button type="button" className="btn btn-ghost mt-8" onClick={() => { actions.reset(); setV(settings) }}>Reset sample data</button>
        </section>
      </div>
    </AdminShell>
  )
}
