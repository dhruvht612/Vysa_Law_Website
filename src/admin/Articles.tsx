import { useState } from 'react'
import { areas } from '../data/areas'
import { A } from '../lib/router'
import { AdminShell } from './AdminShell'
import { actions, useAdmin, type ArticleRow } from './store'
import { Notice } from './ui'

function Editor({ a, onDone }: { a: ArticleRow; onDone: () => void }) {
  const [t, setT] = useState(a.title)
  const [s, setS] = useState(a.summary)
  const [b, setB] = useState(a.body)
  const [saved, setSaved] = useState(false)
  return (
    <form className="mt-6 grid gap-6 border-t border-ink/25 pt-6" onSubmit={(ev) => { ev.preventDefault(); actions.saveArticle(a.slug, { title: t, summary: s, body: b }); setSaved(true) }}>
      <div><label htmlFor="a-title" className="block font-medium">Title</label><input id="a-title" className="field" value={t} onChange={(e) => { setT(e.target.value); setSaved(false) }} /></div>
      <div><label htmlFor="a-sum" className="block font-medium">Summary</label><textarea id="a-sum" rows={2} className="field mt-2 border border-ink p-3" value={s} onChange={(e) => { setS(e.target.value); setSaved(false) }} /></div>
      <div>
        <label htmlFor="a-body" className="block font-medium">Article text</label>
        <p className="m-0 mt-1 text-[0.875rem] text-subtle">Separate paragraphs with a blank line. Start a line with ## for a sub-heading.</p>
        <textarea id="a-body" rows={14} className="field mt-2 border border-ink p-3 leading-relaxed" value={b} onChange={(e) => { setB(e.target.value); setSaved(false) }} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn">Save changes</button>
        <button type="button" className="link cursor-pointer bg-transparent p-0" onClick={onDone}>Close editor</button>
        <span role="status" className="text-[0.9375rem] text-subtle">{saved ? 'Saved in this browser.' : ''}</span>
      </div>
    </form>
  )
}

export default function Articles() {
  const { articles } = useAdmin()
  const [editing, setEditing] = useState<string | null>(null)
  const cur = articles.find((a) => a.slug === editing)
  return (
    <AdminShell title="Articles">
      <Notice>Edits and publish switches are kept in this browser only. The public Insights pages are built from the files in the project, so connect this panel to a content store to change the live site.</Notice>
      <ul className="m-0 mt-6 list-none border-t border-ink/25 p-0">
        {articles.map((a) => (
          <li key={a.slug} className="grid gap-3 border-b border-hair py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
            <div>
              <p className="m-0 font-medium">{a.title}</p>
              <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{areas.find((x) => x.id === a.area)?.name} · <A to={`/insights/${a.slug}`} className="link">View on site</A></p>
            </div>
            <div className="flex items-center gap-5">
              <label className="flex cursor-pointer items-center gap-2 text-[0.9375rem]"><input type="checkbox" className="tick !mt-0" checked={a.published} onChange={(e) => actions.saveArticle(a.slug, { published: e.target.checked })} />Published</label>
              <button type="button" className="btn btn-ghost !min-h-11 !px-4" aria-expanded={editing === a.slug} onClick={() => setEditing(editing === a.slug ? null : a.slug)}>Edit<span className="sr-only"> {a.title}</span></button>
            </div>
          </li>
        ))}
      </ul>
      {cur && <Editor key={cur.slug} a={cur} onDone={() => setEditing(null)} />}
    </AdminShell>
  )
}
