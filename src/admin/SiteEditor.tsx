import { useRef, useState } from 'react'
import { ImagePlus, Trash2 } from 'lucide-react'
import { A } from '../lib/router'
import { AdminShell } from './AdminShell'
import { Notice } from './ui'
import { parseEm, prepareImage, siteActions, slots, textFields, useSiteState, type Slot, type SlotId } from '../lib/siteContent'

function SlotEditor({ def, saved }: { def: (typeof slots)[number]; saved?: Slot }) {
  const [draft, setDraft] = useState<Slot | null>(saved ?? null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [dirty, setDirty] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const id: SlotId = def.id

  const pick = async (f?: File) => {
    if (!f) return
    setBusy(true); setMsg('')
    try {
      const src = await prepareImage(f)
      setDraft({ src, alt: draft?.alt ?? '', x: 50, y: 50 }); setDirty(true)
    } catch (e) { setMsg(e instanceof Error ? e.message : 'That picture could not be read.') }
    setBusy(false)
    if (file.current) file.current.value = ''
  }
  const save = () => {
    if (!draft) return
    if (!draft.alt.trim()) { setMsg('Describe the picture first. People who cannot see it will hear this text.'); return }
    const ok = siteActions.setSlot(id, { ...draft, alt: draft.alt.trim() })
    setDirty(false)
    setMsg(ok ? 'Saved. It now shows on the site in this browser.' : 'Shown for now, but this browser could not store it. Try a smaller picture.')
  }
  const remove = () => { siteActions.clearSlot(id); setDraft(null); setDirty(false); setMsg('Removed. The site is back to its original look here.') }

  return (
    <section aria-labelledby={`slot-${id}`} className="grid gap-6 border-b border-hair py-8 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-10">
      <div>
        <div className="overflow-hidden border border-hair bg-stone" style={{ aspectRatio: def.aspect }}>
          {draft
            ? <img src={draft.src} alt={draft.alt || 'Preview of the chosen picture'} className="block h-full w-full object-cover" style={{ objectPosition: `${draft.x}% ${draft.y}%` }} />
            : <div className="grid h-full place-content-center p-4 text-center text-[0.9375rem] text-subtle">No picture. The site shows its original design.</div>}
        </div>
        <p className="m-0 mt-2 text-[0.875rem] text-subtle">{def.shape}</p>
      </div>

      <div className="grid content-start gap-5">
        <div>
          <h2 id={`slot-${id}`} className="display m-0 text-[1.5rem]">{def.label}</h2>
          <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{def.where} <A to={def.path} className="link">See the page</A></p>
          <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{def.advice}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <input ref={file} id={`file-${id}`} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
          <label htmlFor={`file-${id}`} className="btn btn-ghost !min-h-11 !px-4"><ImagePlus size={16} strokeWidth={1.5} aria-hidden="true" />{draft ? 'Choose another picture' : 'Choose a picture'}</label>
          {saved && <button type="button" className="btn btn-ghost !min-h-11 !px-4" onClick={remove}><Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />Remove</button>}
        </div>
        {draft && <>
          <div>
            <label htmlFor={`alt-${id}`} className="block font-medium">Describe the picture</label>
            <input id={`alt-${id}`} className="field" value={draft.alt} maxLength={200} onChange={(e) => { setDraft({ ...draft, alt: e.target.value }); setDirty(true) }} placeholder="For example: The front entrance of the office on Eastern Avenue" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor={`x-${id}`} className="block text-[0.9375rem] font-medium">Move picture left or right</label>
              <input id={`x-${id}`} type="range" min={0} max={100} value={draft.x} className="mt-2 w-full accent-burgundy" onChange={(e) => { setDraft({ ...draft, x: +e.target.value }); setDirty(true) }} /></div>
            <div><label htmlFor={`y-${id}`} className="block text-[0.9375rem] font-medium">Move picture up or down</label>
              <input id={`y-${id}`} type="range" min={0} max={100} value={draft.y} className="mt-2 w-full accent-burgundy" onChange={(e) => { setDraft({ ...draft, y: +e.target.value }); setDirty(true) }} /></div>
          </div>
          <div><button type="button" className="btn" onClick={save} disabled={!dirty && !!saved}>Use this picture</button></div>
        </>}
        <p role="status" className="m-0 min-h-6 text-[0.9375rem] text-subtle">{busy ? 'Preparing the picture…' : msg}</p>
      </div>
    </section>
  )
}

function TextEditor({ def, value }: { def: (typeof textFields)[number]; value: string }) {
  const [v, setV] = useState(value)
  const [msg, setMsg] = useState('')
  const changed = v !== value
  const Tag = def.multiline ? 'textarea' : 'input'
  return (
    <section className="grid gap-4 border-b border-hair py-6 lg:grid-cols-[1fr_minmax(0,22rem)] lg:gap-10">
      <div>
        <label htmlFor={`t-${def.key}`} className="block font-medium">{def.label}</label>
        <p className="m-0 mt-1 text-[0.875rem] text-subtle">{def.where} {def.hint} <A to={def.path} className="link">See the page</A></p>
        <Tag id={`t-${def.key}`} {...(def.multiline ? { rows: 3 } : {})} maxLength={def.max} className={`field ${def.multiline ? 'mt-2 border border-ink p-3' : ''}`} value={v} onChange={(e) => { setV(e.target.value); setMsg('') }} />
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <button type="button" className="btn !min-h-11 !px-4" disabled={!changed || !v.trim()} onClick={() => { siteActions.setText(def.key, v.trim()); setMsg('Saved. It now shows on the site in this browser.') }}>Save text</button>
          <button type="button" className="link cursor-pointer bg-transparent p-0 text-[0.9375rem]" onClick={() => { siteActions.clearText(def.key); setV(def.fallback); setMsg('Back to the original wording.') }}>Use original wording</button>
          <span className="tnum ml-auto text-[0.875rem] text-subtle">{v.length} / {def.max}</span>
          <span role="status" className="basis-full text-[0.9375rem] text-subtle">{msg}</span>
        </div>
      </div>
      <div className="self-start border border-hair bg-stone p-4" aria-label={`Preview of ${def.label}`}>
        <p className="m-0 mb-2 text-[0.8125rem] text-subtle">Preview</p>
        <p className={`m-0 ${def.key === 'home.headline' ? 'font-serif text-[1.75rem] leading-tight' : ''}`}>{parseEm(v).map((p, i) => typeof p === 'string' ? p : <em key={i}>{p.em}</em>)}</p>
      </div>
    </section>
  )
}

function UndoAll() {
  const [ask, setAsk] = useState(false)
  return ask
    ? <span className="flex items-center gap-3"><span className="text-[0.9375rem]">Remove every picture and wording change?</span>
        <button type="button" className="btn !min-h-11 !px-4" onClick={() => { siteActions.resetAll(); setAsk(false) }}>Yes, undo all</button>
        <button type="button" className="link cursor-pointer bg-transparent p-0" onClick={() => setAsk(false)}>Keep them</button></span>
    : <button type="button" className="btn btn-ghost !min-h-11 !px-4" onClick={() => setAsk(true)}>Undo all changes</button>
}

export default function SiteEditor() {
  const site = useSiteState()
  return (
    <AdminShell title="Site editor" actions={<UndoAll />}>
      <Notice>Changes show on the website in this browser only. Connect the editor to storage and a server so edits reach every visitor. Pictures are shrunk to 1,600 pixels on the long side.</Notice>
      <h2 className="display m-0 mt-10 text-[1.75rem]">Pictures</h2>
      <div className="mt-2 border-t border-ink/25">
        {slots.map((d) => <SlotEditor key={d.id} def={d} saved={site.media[d.id]} />)}
      </div>
      <h2 className="display m-0 mt-12 text-[1.75rem]">Page text</h2>
      <div className="mt-2 border-t border-ink/25">
        {textFields.map((d) => <TextEditor key={d.key} def={d} value={site.text[d.key] ?? d.fallback} />)}
      </div>
    </AdminShell>
  )
}
