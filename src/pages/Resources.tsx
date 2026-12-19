import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Calculator, ChevronDown, Search, X } from 'lucide-react'
import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { areas, areaById } from '../data/areas'
import { articles, articleBySlug, readMinutes } from '../data/articles'
import { areaPath, insightPath, routes } from '../data/routes'
import { Arrow, Checklist, ProcessSteps, Reveal } from '../components/ui'
import { CtaBand } from '../components/blocks'

type Kind = 'question' | 'guide' | 'tool' | 'checklist' | 'article'
type RecentItem = { key: string; to: string; title: string; kind: Kind; area: string }

const KIND_LABEL: Record<Kind, string> = { question: 'Question', guide: 'Guide', tool: 'Tool', checklist: 'Checklist', article: 'Article' }
const RECENT_KEY = 'vyas-recent-resources-v1'

/** Every search word must appear somewhere in the text (case-insensitive). */
const matches = (q: string, ...text: string[]) => {
  const hay = text.join(' ').toLowerCase()
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w))
}

function readRecent(): RecentItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
    return Array.isArray(raw)
      ? (raw.filter((x) => x && typeof x.to === 'string' && typeof x.title === 'string').slice(0, 5) as RecentItem[])
      : []
  } catch {
    return []
  }
}
function saveRecent(item: RecentItem) {
  try {
    const next = [item, ...readRecent().filter((r) => r.key !== item.key)].slice(0, 5)
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    /* private mode / blocked */
  }
}
function useRecent() {
  const [items, setItems] = useState<RecentItem[]>(() => (typeof window === 'undefined' ? [] : readRecent()))
  const mark = (item: RecentItem) => {
    saveRecent(item)
    setItems(readRecent())
  }
  return { items, mark }
}

export default function Resources() {
  const r = routes.find((x) => x.id === 'resources')!
  const reduce = useReducedMotion()
  const [q, setQ] = useState('')
  const [area, setArea] = useState('all')
  const [showAllQuestions, setShowAllQuestions] = useState(false)
  const [openGuide, setOpenGuide] = useState<string | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const { items: recent, mark } = useRecent()
  const inArea = (id: string) => area === 'all' || area === id
  const shownAreas = areas.filter((a) => inArea(a.id))

  useEffect(() => {
    setShowAllQuestions(false)
  }, [q, area])

  const faqs = shownAreas.flatMap((a) =>
    a.faq
      .filter(([fq, fa]) => matches(q, fq, fa, a.name))
      .map(([fq, fa], i) => ({ a, fq, fa, key: `${a.id}-${i}-${fq}` })),
  )
  const lists = shownAreas
    .filter((a) => matches(q, a.name, 'checklist bring documents first call', ...a.bring))
    .map((a) => ({ a }))
  const guides = shownAreas
    .filter((a) => matches(q, a.process.title, a.name, 'guide step by step', ...a.process.steps.flat()))
    .map((a) => ({ a }))
  const tool =
    inArea('real-estate-law') &&
    matches(q, 'closing costs land transfer tax estimator calculator buying a home real estate toronto brampton')
  const reads = articles
    .filter((x) => inArea(x.area) && matches(q, x.title, x.summary, areaById(x.area)?.name ?? '', 'article insight'))
    .map((x) => ({ x, a: areaById(x.area)! }))
  const featured = articles[0]
  const featuredMeta = areaById(featured.area)!

  const totalResources = areas.reduce((n, a) => n + a.faq.length + 2, 0) + articles.length + 1
  const visible = faqs.length + lists.length + guides.length + reads.length + (tool ? 1 : 0)
  const questionLimit = q.trim() || area !== 'all' ? 18 : 8
  const visibleFaqs = showAllQuestions ? faqs : faqs.slice(0, questionLimit)

  const suggestions = useMemo(() => {
    const pool = [
      'land transfer tax',
      'separation agreement',
      'closing costs',
      'will',
      'limitation period',
      'shareholder agreement',
      'immigration consultant',
      'power of attorney',
    ]
    const needle = q.toLowerCase().trim()
    const list = needle ? pool.filter((s) => s.includes(needle)) : ['land transfer tax', 'separation agreement', 'will']
    return list.slice(0, 4)
  }, [q])

  const activeAreaName = area === 'all' ? null : areaById(area)?.name
  const empty = visible === 0
  const filterBtn = (active: boolean) =>
    `cursor-pointer whitespace-nowrap rounded-[2px] border px-3.5 py-2 text-[0.875rem] transition-all duration-200 ${
      active
        ? 'border-burgundy bg-burgundy text-ivory shadow-[inset_0_0_0_1px_rgba(112,44,56,1)]'
        : 'border-ink/20 bg-transparent text-ink/78 hover:border-ink/45 hover:text-ink'
    }`

  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />

      <section className="relative overflow-hidden border-b border-hair" aria-labelledby="resources-h">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_42%_55%_at_82%_18%,rgba(112,44,56,0.07),transparent_70%)]"
        />
        <div className="wrap relative grid gap-10 pb-12 pt-10 md:pb-16 md:pt-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <motion.p
              {...(reduce
                ? {}
                : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } })}
              className="m-0 flex items-center gap-4 text-[0.75rem] font-medium uppercase tracking-[0.24em] text-subtle"
            >
              <span aria-hidden="true" className="h-px w-10 bg-burgundy/50" />
              The Vyas Law Resource Centre
            </motion.p>
            <motion.h1
              id="resources-h"
              {...(reduce
                ? {}
                : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.85, delay: 0.05, ease: [0.16, 1, 0.3, 1] } })}
              className="display m-0 mt-7 max-w-[10ch] text-[clamp(3.2rem,8vw,6.5rem)]"
            >
              Clarity begins with understanding.
            </motion.h1>
            <motion.p
              {...(reduce
                ? {}
                : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] } })}
              className="m-0 mt-7 max-w-[42ch] text-[1.125rem] leading-relaxed text-subtle"
            >
              Explore practical legal information, helpful guides and checklists to help you understand what comes next.
            </motion.p>
          </div>

          <motion.div
            {...(reduce
              ? {}
              : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] } })}
            className="lg:col-span-5"
          >
            <div className="border border-ink/10 bg-ivory/70 p-5 shadow-[0_1px_0_rgba(32,35,33,0.04)] backdrop-blur-[2px] md:p-6">
              <label htmlFor="res-q" className="block text-[0.75rem] font-medium uppercase tracking-[0.18em] text-subtle">
                Search the library
              </label>
              <div className="relative mt-4">
                <Search
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-ink/45"
                />
                <input
                  ref={searchRef}
                  id="res-q"
                  type="search"
                  className="field !py-3 !pl-8 !pr-10 !text-[1.0625rem]"
                  placeholder="Search questions, topics and guides..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  aria-describedby="res-count res-disclaimer"
                  autoComplete="off"
                />
                {q && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQ('')
                      searchRef.current?.focus()
                    }}
                    className="absolute right-0 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent text-subtle transition-colors hover:text-ink"
                  >
                    <X size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
                <span className="text-[0.8125rem] text-subtle/80">Suggestions:</span>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQ(s)}
                    className="cursor-pointer border-0 bg-transparent p-0 text-[0.8125rem] text-ink/75 underline decoration-hair underline-offset-4 transition-colors hover:text-burgundy"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p id="res-disclaimer" className="m-0 mt-5 border-t border-hair pt-4 text-[0.8125rem] leading-relaxed text-subtle">
                General information only, not legal advice about your situation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="wrap py-6 md:py-8" aria-label="Filter resources">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-subtle">Browse by area</p>
            <div className="-mx-[var(--gut)] mt-3 overflow-x-auto px-[var(--gut)] pb-1 [scrollbar-width:thin] lg:mx-0 lg:overflow-visible lg:px-0">
              <div className="flex min-w-max gap-2 lg:min-w-0 lg:flex-wrap" role="group" aria-label="Filter by practice area">
                <button type="button" aria-pressed={area === 'all'} onClick={() => setArea('all')} className={filterBtn(area === 'all')}>
                  All areas
                </button>
                {areas.map((a) => (
                  <button key={a.id} type="button" aria-pressed={area === a.id} onClick={() => setArea(a.id)} className={filterBtn(area === a.id)}>
                    {a.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-hair pt-4 lg:border-0 lg:pt-0">
            <p id="res-count" className="m-0 text-[0.9375rem] text-subtle" role="status" aria-live="polite">
              <span className="font-medium text-ink">{visible}</span> {visible === 1 ? 'resource' : 'resources'} shown
              <span className="text-subtle/70"> · {totalResources} available</span>
              {activeAreaName ? <span> in {activeAreaName.toLowerCase()}</span> : null}
              {q.trim() ? <span> for “{q.trim()}”</span> : null}
            </p>
            {(q || area !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setQ('')
                  setArea('all')
                }}
                className="link cursor-pointer bg-transparent p-0 text-[0.9375rem]"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      {empty ? (
        <section className="wrap pb-20 md:pb-28">
          <div className="border-y border-ink/15 py-14 md:py-20">
            <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-subtle">No matches</p>
            <p className="m-0 mt-4 max-w-[18ch] font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.02em]">Nothing here matches that yet.</p>
            <p className="m-0 mt-5 max-w-[44ch] text-[1.0625rem] leading-relaxed text-subtle">
              Try a shorter word, or browse all areas. You can also ask the question directly.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" className="btn btn-ghost" onClick={() => { setQ(''); setArea('all') }}>Clear search and filters</button>
              <A to="/consultation" className="group inline-flex items-center gap-2 text-[0.9375rem] text-ink no-underline">
                <span className="link-draw">Request a consultation</span>
                <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </A>
            </div>
          </div>
        </section>
      ) : (
        <>
          {faqs.length > 0 && (
            <ResourceSection
              id="res-faq"
              eyebrow="Questions"
              title="Questions people often ask first."
              count={faqs.length}
              note="Clear, general answers to help you get oriented before you speak with a lawyer."
            >
              <div className="border-t border-ink/15">
                {visibleFaqs.map(({ a, fq, fa, key }) => {
                  const rel = a.articles.map((s) => articleBySlug(s)).filter((x): x is NonNullable<typeof x> => x !== undefined)
                  return (
                    <details
                      key={key}
                      className="acc group border-b border-ink/15"
                      onToggle={(e) => {
                        if ((e.currentTarget as HTMLDetailsElement).open) mark({ key: `q:${key}`, to: areaPath(a.id), title: fq, kind: 'question', area: a.name })
                      }}
                    >
                      <summary className="flex cursor-pointer list-none items-start gap-5 py-6 [&::-webkit-details-marker]:hidden">
                        <span className="mt-0.5 hidden w-28 flex-none text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80 md:block">{a.name}</span>
                        <span className="min-w-0 flex-1">
                          <span className="mb-2 block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80 md:hidden">{a.name}</span>
                          <span className="block font-serif text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.15] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-burgundy">{fq}</span>
                        </span>
                        <span aria-hidden="true" className="mt-1 flex h-8 w-8 flex-none items-center justify-center text-ink/45 transition-transform duration-300 group-open:rotate-180 group-hover:text-burgundy">
                          <ChevronDown size={20} strokeWidth={1.25} />
                        </span>
                      </summary>
                      <div className="pb-8 md:pl-[8.25rem]">
                        <p className="m-0 max-w-[60ch] text-[1rem] leading-relaxed text-subtle">{fa}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem]">
                          <A
                            to={areaPath(a.id)}
                            className="group/link inline-flex items-center gap-2 text-ink no-underline"
                            onClick={() => mark({ key: `area:${a.id}`, to: areaPath(a.id), title: a.name, kind: 'question', area: a.name })}
                          >
                            <span className="link-draw">More on {a.name.toLowerCase()}</span>
                            <Arrow className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                          </A>
                          {rel.map((x) => (
                            <A
                              key={x.slug}
                              to={insightPath(x.slug)}
                              className="link-draw text-subtle no-underline transition-colors hover:text-ink"
                              onClick={() => mark({ key: `article:${x.slug}`, to: insightPath(x.slug), title: x.title, kind: 'article', area: a.name })}
                            >
                              Read: {x.title}
                            </A>
                          ))}
                        </div>
                      </div>
                    </details>
                  )
                })}
              </div>
              {faqs.length > questionLimit && (
                <div className="mt-8 flex items-center gap-5">
                  <button type="button" onClick={() => setShowAllQuestions((v) => !v)} className="group inline-flex cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-[0.9375rem] text-ink">
                    <span className="link-draw">{showAllQuestions ? 'Show fewer questions' : `Show all ${faqs.length} questions`}</span>
                    <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-300 ${showAllQuestions ? 'rotate-180' : ''}`} />
                  </button>
                  <span className="text-[0.875rem] text-subtle/70">{showAllQuestions ? 'Showing all' : `Showing ${visibleFaqs.length} of ${faqs.length}`}</span>
                </div>
              )}
            </ResourceSection>
          )}

          {(guides.length > 0 || tool) && (
            <ResourceSection
              id="res-guides"
              eyebrow="Guides &amp; tools"
              title="Step-by-step, before you step in."
              count={guides.length + (tool ? 1 : 0)}
              note="Practical guides and one interactive estimator to help you prepare."
              tone="stone"
            >
              {tool && (
                <A
                  to="/resources/closing-costs"
                  onClick={() => mark({ key: 'tool:closing-costs', to: '/resources/closing-costs', title: 'Land transfer tax and closing cost estimator', kind: 'tool', area: 'Real estate law' })}
                  className="group relative mb-6 grid gap-6 overflow-hidden border border-ink/12 bg-ivory p-6 no-underline transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[2px] hover:border-burgundy/30 hover:shadow-[0_18px_50px_rgba(32,35,33,0.06)] md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 border border-burgundy/20 bg-burgundy/[0.05] px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-burgundy">
                        <Calculator size={13} strokeWidth={1.5} aria-hidden="true" /> Interactive tool
                      </span>
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle">Real estate law</span>
                    </div>
                    <h3 className="m-0 mt-5 max-w-[18ch] font-serif text-[clamp(1.9rem,3.5vw,3rem)] leading-[1.04] tracking-[-0.02em] text-ink">
                      Land transfer tax and closing cost estimator
                    </h3>
                    <p className="m-0 mt-4 max-w-[44ch] text-[1rem] leading-relaxed text-subtle">
                      Estimate Ontario and Toronto land transfer tax, see the band-by-band working, and add other closing costs.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9375rem] text-ink md:pb-1">
                    <span className="link-draw">Open the estimator</span>
                    <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                  <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-24 w-24 bg-[radial-gradient(circle_at_top_right,rgba(112,44,56,0.10),transparent_68%)]" />
                </A>
              )}

              {guides.length > 0 && (
                <div className="border-t border-ink/15">
                  {guides.map(({ a }) => {
                    const open = openGuide === a.id
                    const rel = a.articles.map((s) => articleBySlug(s)).filter((x): x is NonNullable<typeof x> => x !== undefined)
                    return (
                      <div key={a.id} className="border-b border-ink/15">
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`guide-${a.id}`}
                          onClick={() => {
                            const next = open ? null : a.id
                            setOpenGuide(next)
                            if (next) mark({ key: `guide:${a.id}`, to: areaPath(a.id), title: a.process.title, kind: 'guide', area: a.name })
                          }}
                          className="group flex w-full cursor-pointer items-start gap-5 bg-transparent py-6 text-left"
                        >
                          <span className="mt-0.5 hidden w-28 flex-none text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80 md:block">{a.name}</span>
                          <span className="min-w-0 flex-1">
                            <span className="mb-2 block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80 md:hidden">{a.name}</span>
                            <span className="block font-serif text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.15] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-burgundy">{a.process.title}</span>
                            <span className="mt-2 block text-[0.875rem] text-subtle">{a.process.steps.length} steps · Guide</span>
                          </span>
                          <span aria-hidden="true" className={`mt-1 flex h-8 w-8 flex-none items-center justify-center text-ink/45 transition-all duration-300 group-hover:text-burgundy ${open ? 'rotate-180' : ''}`}>
                            <ChevronDown size={20} strokeWidth={1.25} />
                          </span>
                        </button>
                        <div id={`guide-${a.id}`} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                          <div className="overflow-hidden">
                            <div className="pb-8 md:pl-[8.25rem]">
                              <ProcessSteps steps={a.process.steps} label={a.process.title} />
                              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
                                <A to={areaPath(a.id)} className="group/link inline-flex items-center gap-2 text-ink no-underline">
                                  <span className="link-draw">More on {a.name.toLowerCase()}</span>
                                  <Arrow className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                                </A>
                                {rel.map((x) => (
                                  <A key={x.slug} to={insightPath(x.slug)} className="link-draw text-subtle no-underline transition-colors hover:text-ink" onClick={() => mark({ key: `article:${x.slug}`, to: insightPath(x.slug), title: x.title, kind: 'article', area: a.name })}>
                                    Read: {x.title}
                                  </A>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </ResourceSection>
          )}

          {lists.length > 0 && (
            <ResourceSection
              id="res-lists"
              eyebrow="Checklists"
              title="Bring what matters."
              count={lists.length}
              note="What to gather before the first call. Ticks stay on this device only; print a list to bring it with you."
            >
              <div className="space-y-4">
                {lists.map(({ a }) => (
                  <ChecklistPanel
                    key={a.id}
                    id={`bring-${a.id}`}
                    area={a.name}
                    title={`${a.name}: bring to the first call`}
                    items={a.bring}
                    onOpen={() => mark({ key: `check:${a.id}`, to: areaPath(a.id), title: `${a.name} checklist`, kind: 'checklist', area: a.name })}
                  />
                ))}
              </div>
            </ResourceSection>
          )}

          {reads.length > 0 && (
            <ResourceSection
              id="res-reads"
              eyebrow="Articles"
              title="Plain-language legal reading."
              count={reads.length}
              note="Short articles written to explain Ontario law in practical terms."
              tone="stone"
            >
              {!q.trim() && (area === 'all' || area === featured.area) && (
                <A
                  to={insightPath(featured.slug)}
                  onClick={() => mark({ key: `article:${featured.slug}`, to: insightPath(featured.slug), title: featured.title, kind: 'article', area: featuredMeta.name })}
                  className="group mb-8 grid gap-6 border border-ink/12 bg-ivory p-6 no-underline transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[2px] hover:border-burgundy/30 hover:shadow-[0_18px_50px_rgba(32,35,33,0.06)] md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end"
                >
                  <div>
                    <p className="m-0 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-burgundy">Featured article</p>
                    <p className="m-0 mt-4 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle">
                      {featuredMeta.name} · {readMinutes(featured)} min read
                    </p>
                    <h3 className="m-0 mt-4 max-w-[14ch] font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-ink">{featured.title}</h3>
                  </div>
                  <div>
                    <p className="m-0 max-w-[40ch] text-[1rem] leading-relaxed text-subtle">{featured.summary}</p>
                    <div className="mt-6 inline-flex items-center gap-3 text-[0.9375rem] text-ink">
                      <span className="link-draw">Read article</span>
                      <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </A>
              )}

              <div className="border-t border-ink/15">
                {reads
                  .filter(({ x }) => (q.trim() || (area !== 'all' && area !== featured.area) ? true : x.slug !== featured.slug))
                  .map(({ x, a }) => (
                    <A
                      key={x.slug}
                      to={insightPath(x.slug)}
                      onClick={() => mark({ key: `article:${x.slug}`, to: insightPath(x.slug), title: x.title, kind: 'article', area: a.name })}
                      className="group grid gap-3 border-b border-ink/15 py-6 no-underline transition-[padding,background-color] duration-300 hover:bg-ivory/55 hover:px-4 focus-visible:bg-ivory/55 focus-visible:px-4 md:grid-cols-[8rem_minmax(0,1fr)_auto] md:items-start md:gap-6"
                    >
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80 md:pt-2">{a.name}</span>
                      <span className="min-w-0">
                        <span className="block font-serif text-[clamp(1.5rem,2.5vw,2.2rem)] leading-[1.08] tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-burgundy">{x.title}</span>
                        <span className="mt-3 block max-w-[46ch] text-[0.9375rem] leading-relaxed text-subtle">{x.summary}</span>
                      </span>
                      <span className="inline-flex items-center gap-3 text-[0.8125rem] text-subtle md:pt-2">
                        <span>{readMinutes(x)} min read</span>
                        <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-burgundy" />
                      </span>
                    </A>
                  ))}
              </div>
            </ResourceSection>
          )}

          {recent.length > 0 && !q.trim() && area === 'all' && (
            <section className="wrap pb-6 md:pb-10" aria-labelledby="recent-h">
              <div className="border-t border-hair pt-10">
                <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-subtle">Recently viewed</p>
                <h2 id="recent-h" className="display m-0 mt-4 text-[clamp(1.8rem,3.5vw,3rem)]">Pick up where you left off.</h2>
                <div className="mt-8 grid gap-x-8 gap-y-0 md:grid-cols-2">
                  {recent.map((item) => (
                    <A key={item.key} to={item.to} className="group flex items-start justify-between gap-6 border-t border-ink/12 py-5 no-underline">
                      <span className="min-w-0">
                        <span className="block text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80">{KIND_LABEL[item.kind]} · {item.area}</span>
                        <span className="mt-2 block font-serif text-[1.45rem] leading-tight text-ink transition-colors duration-300 group-hover:text-burgundy">{item.title}</span>
                      </span>
                      <Arrow className="mt-2 h-4 w-4 flex-none text-ink/35 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-burgundy" />
                    </A>
                  ))}
                </div>
                <p className="m-0 mt-4 text-[0.8125rem] text-subtle/75">Stored only on this device.</p>
              </div>
            </section>
          )}
        </>
      )}

      <CtaBand heading="Not sure where your matter fits?" sub="Describe it in a few sentences and the firm will tell you whether it can help." />
    </>
  )
}

function ResourceSection({
  id,
  eyebrow,
  title,
  count,
  note,
  tone,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  count: number
  note: string
  tone?: 'stone'
  children: ReactNode
}) {
  return (
    <section aria-labelledby={id} className={tone === 'stone' ? 'border-y border-hair/70 bg-stone/55' : ''}>
      <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <Reveal>
              <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-subtle">{eyebrow}</p>
              <h2 id={id} className="display m-0 mt-5 text-[clamp(2rem,4vw,3.4rem)]">
                {title}
              </h2>
              <p className="m-0 mt-5 max-w-[30ch] text-[1rem] leading-relaxed text-subtle">{note}</p>
              <p className="m-0 mt-6 text-[0.875rem] text-subtle/80">
                <span className="font-medium text-ink/75">{count}</span> {count === 1 ? 'item' : 'items'} shown
              </p>
            </Reveal>
          </div>
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  )
}

function ChecklistPanel({
  id,
  area,
  title,
  items,
  onOpen,
}: {
  id: string
  area: string
  title: string
  items: string[]
  onOpen: () => void
}) {
  const [open, setOpen] = useState(false)
  const [doneCount, setDoneCount] = useState(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(`vyas-checklist-${id}`) ?? '[]')
      return Array.isArray(saved) ? items.filter((_, i) => saved[i] === true).length : 0
    } catch {
      return 0
    }
  })

  // Sync count while open so the header progress mirrors ticks made inside Checklist.
  useEffect(() => {
    if (!open) return
    const read = () => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(`vyas-checklist-${id}`) ?? '[]')
        setDoneCount(Array.isArray(saved) ? items.filter((_, i) => saved[i] === true).length : 0)
      } catch {
        /* ignore */
      }
    }
    read()
    const t = window.setInterval(read, 400)
    return () => window.clearInterval(t)
  }, [open, id, items])

  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0

  return (
    <div className="border border-ink/12 bg-ivory/70">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`panel-${id}`}
        onClick={() => {
          const next = !open
          setOpen(next)
          if (next) onOpen()
        }}
        className="group flex w-full cursor-pointer items-start gap-5 bg-transparent p-5 text-left md:p-6"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80">{area}</span>
            <span aria-hidden="true" className="h-3 w-px bg-hair" />
            <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-subtle/80">{items.length} items</span>
          </div>
          <h3 className="m-0 mt-3 font-serif text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.1] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-burgundy">
            {title}
          </h3>
          <div className="mt-5 flex items-center gap-4">
            <div className="h-px max-w-[16rem] flex-1 bg-hair" aria-hidden="true">
              <div className="h-px bg-burgundy transition-[width] duration-500 ease-[var(--ease-out)]" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-[0.8125rem] text-subtle" aria-live="polite">
              {doneCount} of {items.length} ready
            </span>
          </div>
        </div>
        <span
          aria-hidden="true"
          className={`mt-1 flex h-9 w-9 flex-none items-center justify-center border border-ink/12 text-ink/55 transition-all duration-300 group-hover:border-burgundy/30 group-hover:text-burgundy ${open ? 'rotate-180 bg-stone/60' : ''}`}
        >
          <ChevronDown size={18} strokeWidth={1.25} />
        </span>
      </button>
      <div id={`panel-${id}`} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className="border-t border-hair px-5 pb-6 pt-2 md:px-6 md:pb-7">
            <Checklist id={id} items={items} title={title} />
            <p className="m-0 mt-5 text-[0.8125rem] text-subtle/75">Ticks stay on this device only; print a list to bring it with you.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
