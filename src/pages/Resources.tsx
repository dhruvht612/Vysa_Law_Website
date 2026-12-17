import { useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { firm } from '../data/firm'
import { areas, areaById } from '../data/areas'
import { articles, articleBySlug, readMinutes } from '../data/articles'
import { areaPath, insightPath, routes } from '../data/routes'
import { Arrow, Checklist, ProcessSteps } from '../components/ui'
import { CtaBand, PageHead } from '../components/blocks'

/** Every search word must appear somewhere in the text (case-insensitive). */
const matches = (q: string, ...text: string[]) => {
  const hay = text.join(' ').toLowerCase()
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w))
}

export default function Resources() {
  const r = routes.find((x) => x.id === 'resources')!
  const [q, setQ] = useState('')
  const [area, setArea] = useState('all')
  const inArea = (id: string) => area === 'all' || area === id
  const shown = areas.filter((a) => inArea(a.id))

  const faqs = shown.flatMap((a) => a.faq.filter(([fq, fa]) => matches(q, fq, fa, a.name)).map(([fq, fa]) => ({ a, fq, fa })))
  const lists = shown.filter((a) => matches(q, a.name, 'checklist bring documents', ...a.bring))
  const guides = shown.filter((a) => matches(q, a.process.title, a.name, ...a.process.steps.flat()))
  const tool = inArea('real-estate-law') && matches(q, 'closing costs land transfer tax estimator calculator buying a home real estate')
  const reads = articles.filter((x) => inArea(x.area) && matches(q, x.title, x.summary, areaById(x.area)?.name ?? ''))
  const total = faqs.length + lists.length + guides.length + reads.length + (tool ? 1 : 0)

  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <PageHead title="Help and resources.">
        <p className="lede m-0">Answers to first questions, checklists of what to gather, and how a typical matter runs, for each area of law the firm handles. All of it is general information, not legal advice about your situation.</p>
      </PageHead>

      <section className="wrap pb-10" aria-label="Search and filter">
        <div className="grid gap-6 border-y border-ink/25 py-6 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-5">
            <label htmlFor="res-q" className="block text-[1.0625rem] font-medium">Search</label>
            <input id="res-q" type="search" className="field" placeholder="For example: deadline, will, closing" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="md:col-span-7" role="group" aria-label="Filter by practice area">
            <div className="flex flex-wrap gap-2">
              {[{ id: 'all', name: 'All areas' }, ...areas].map((a) => (
                <button key={a.id} type="button" aria-pressed={area === a.id} onClick={() => setArea(a.id)}
                  className={`cursor-pointer rounded-[2px] border px-3.5 py-2 text-[0.9375rem] transition-colors duration-200 ${area === a.id ? 'border-ink bg-ink text-ivory' : 'border-ink/30 bg-transparent text-ink hover:border-ink'}`}>
                  {a.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="m-0 mt-4 text-[0.9375rem] text-subtle" role="status">{total === 1 ? '1 result' : `${total} results`}{q.trim() && <> for “{q.trim()}”</>}</p>
      </section>

      {total === 0 && (
        <section className="wrap pb-24">
          <div className="border-y border-ink/25 py-12">
            <p className="m-0 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">Nothing here matches that yet.</p>
            <p className="m-0 mt-3 max-w-[52ch] text-subtle">Try a shorter word, or choose All areas. Or ask the question directly: call <a href={`tel:${firm.phoneTel}`} className="tnum link">{firm.phone}</a> or <A to="/consultation" className="link">request a consultation</A>.</p>
            <button type="button" className="btn btn-ghost mt-6" onClick={() => { setQ(''); setArea('all') }}>Clear search and filters</button>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <Group id="res-faq" title="Questions" count={faqs.length}>
          <div className="border-t border-ink/25">
            {faqs.map(({ a, fq, fa }) => {
              const rel = a.articles.map((s) => articleBySlug(s)).filter((x) => x !== undefined)
              return (
                <Fold key={fq} summary={fq} meta={a.name}>
                  <p className="m-0 max-w-[60ch] text-subtle">{fa}</p>
                  <p className="m-0 mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                    <A to={areaPath(a.id)} className="link">More on {a.name.toLowerCase()}</A>
                    {rel.map((x) => <A key={x.slug} to={insightPath(x.slug)} className="link">Read: {x.title}</A>)}
                  </p>
                </Fold>
              )
            })}
          </div>
        </Group>
      )}

      {(guides.length > 0 || tool) && (
        <Group id="res-guides" title="Step-by-step guides and tools" count={guides.length + (tool ? 1 : 0)} tone="stone">
          {tool && (
            <A to="/resources/closing-costs" className="row-hover group mb-8 flex items-baseline justify-between gap-6 border-y border-ink/25 py-6 no-underline">
              <span>
                <span className="block text-[0.875rem] opacity-75">Real estate law · Tool</span>
                <span className="block font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">Land transfer tax and closing cost estimator</span>
              </span>
              <Arrow className="flex-none transition-transform duration-300 group-hover:translate-x-1" />
            </A>
          )}
          {guides.length > 0 && (
            <div className="border-t border-ink/25">
              {guides.map((a) => (
                <Fold key={a.id} summary={a.process.title} meta={a.name}>
                  <ProcessSteps steps={a.process.steps} label={a.process.title} />
                  <p className="m-0 mt-6 text-[0.9375rem]"><A to={areaPath(a.id)} className="link">More on {a.name.toLowerCase()}</A></p>
                </Fold>
              ))}
            </div>
          )}
        </Group>
      )}

      {lists.length > 0 && (
        <Group id="res-lists" title="Checklists" count={lists.length} intro="What to gather before the first call. Ticks stay on this device only; print a list to bring it with you.">
          <div className="border-t border-ink/25">
            {lists.map((a) => (
              <Fold key={a.id} summary={`${a.name}: bring to the first call`} meta={`${a.bring.length} items`}>
                <Checklist id={`bring-${a.id}`} items={a.bring} title={`${a.name}: bring to the first call`} />
              </Fold>
            ))}
          </div>
        </Group>
      )}

      {reads.length > 0 && (
        <Group id="res-reads" title="Articles" count={reads.length}>
          <ul className="m-0 list-none border-t border-ink/25 p-0">
            {reads.map((x) => (
              <li key={x.slug} className="border-b border-ink/25">
                <A to={insightPath(x.slug)} className="row-hover group flex items-baseline justify-between gap-6 py-6 no-underline">
                  <span>
                    <span className="block text-[0.875rem] opacity-75">{areaById(x.area)?.name} · {readMinutes(x)} min read</span>
                    <span className="block font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{x.title}</span>
                  </span>
                  <Arrow className="flex-none transition-transform duration-300 group-hover:translate-x-1" />
                </A>
              </li>
            ))}
          </ul>
        </Group>
      )}

      <CtaBand heading="Not sure where your matter fits?" sub="Describe it in a few sentences and the firm will tell you whether it can help." />
    </>
  )
}

function Group({ id, title, count, intro, tone, children }: { id: string; title: string; count: number; intro?: string; tone?: 'stone'; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={tone === 'stone' ? 'bg-stone' : 'border-t border-hair'}>
      <div className="wrap grid gap-8 py-14 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
          <h2 id={id} className="display m-0 text-[clamp(2rem,4vw,3.25rem)]">{title}</h2>
          <p className="m-0 mt-3 text-[0.9375rem] text-subtle">{count} shown</p>
          {intro && <p className="mt-4 max-w-[30ch] text-subtle">{intro}</p>}
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  )
}

/** Native <details> so it works without script, with keyboard, and in find-in-page. */
function Fold({ summary, meta, children }: { summary: string; meta: string; children: ReactNode }) {
  return (
    <details className="acc group border-b border-ink/25">
      <summary className="flex items-start justify-between gap-6 py-5">
        <span>
          <span className="block text-[0.875rem] text-subtle">{meta}</span>
          <span className="block font-serif text-[clamp(1.375rem,2.2vw,1.75rem)] leading-tight">{summary}</span>
        </span>
        <Plus aria-hidden="true" size={24} strokeWidth={1.25} className="mt-5 flex-none transition-transform duration-300 group-open:rotate-[135deg]" />
      </summary>
      <div className="pb-8">{children}</div>
    </details>
  )
}
