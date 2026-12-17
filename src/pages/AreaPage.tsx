import { useMemo } from 'react'
import { A } from '../lib/router'
import { Seo, breadcrumbLd, faqLd } from '../lib/seo'
import { areas, areaById } from '../data/areas'
import { articleBySlug, readMinutes } from '../data/articles'
import { areaPath, insightPath } from '../data/routes'
import { Plate } from '../components/Plate'
import { Accordion, Arrow, Checklist, ProcessSteps, Reveal } from '../components/ui'
import { CtaBand, Panel } from '../components/blocks'
import { firm } from '../data/firm'

export default function AreaPage({ id }: { id: string }) {
  const a = areaById(id)!
  const ld = useMemo(() => [
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Practice areas', path: '/practice-areas' }, { name: a.name, path: areaPath(a.id) }]),
    faqLd(a.faq),
  ], [a])
  const related = a.articles.map((s) => articleBySlug(s)!).filter(Boolean)
  return (
    <>
      <Seo title={a.title} description={a.description} path={areaPath(a.id)} jsonLd={ld} />

      <div className="wrap grid gap-10 pb-16 md:grid-cols-12 md:gap-12 md:pb-24">
        <div className="md:col-span-7">
          <PageHeadInline name={a.name} h1={a.h1} intro={a.intro} />
          <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ ['--d' as string]: 3 }}>
            <A to="/consultation" className="btn">Book a consultation <Arrow /></A>
            <a href={`tel:${firm.phoneTel}`} className="tnum link-draw text-[1.25rem] no-underline">{firm.phone}</a>
          </div>
        </div>
        <div className="md:col-span-5 md:pt-24">
          <Panel><Plate key={a.id} kind={a.drawing} /></Panel>
        </div>
      </div>

      <section aria-labelledby="cov-h" className="border-t border-hair">
        <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:gap-10 md:py-24">
          <h2 id="cov-h" className="display m-0 text-[clamp(2rem,4vw,3.25rem)] md:col-span-4 md:sticky md:top-28 md:self-start">What this covers</h2>
          <ul className="m-0 list-none border-t border-ink/25 p-0 md:col-span-8">
            {a.matters.map(([t, d]) => (
              <li key={t} className="grid gap-2 border-b border-ink/25 py-6 md:grid-cols-[15rem_1fr] md:gap-8">
                <h3 className="m-0 font-serif text-[1.75rem] font-normal leading-tight">{t}</h3>
                <p className="m-0 text-subtle">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="proc-h" className="border-t border-hair">
        <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:gap-10 md:py-24">
          <div className="md:col-span-4">
            <h2 id="proc-h" className="display m-0 text-[clamp(2rem,4vw,3.25rem)]">How it usually goes</h2>
            <p className="mt-4 max-w-[30ch] text-subtle">The general shape of a typical matter. Yours may differ, and timing depends on the facts.</p>
          </div>
          <div className="md:col-span-8">
            <ProcessSteps key={a.id} steps={a.process.steps} label={a.process.title} />
            {a.id === 'real-estate-law' && <p className="mb-0 mt-10"><A to="/resources/closing-costs" className="link inline-flex items-center gap-2">Estimate your land transfer tax and closing costs <Arrow /></A></p>}
          </div>
        </div>
      </section>

      <section aria-labelledby="bring-h" className="bg-stone">
        <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:gap-10 md:py-24">
          <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
            <h2 id="bring-h" className="display m-0 text-[clamp(2rem,4vw,3.25rem)]">Bring to the first call</h2>
            <p className="mt-4 max-w-[30ch] text-subtle">Tick them off as you find them. Missing something is fine. Call anyway.</p>
          </div>
          <div className="md:col-span-8"><Checklist key={a.id} id={`bring-${a.id}`} items={a.bring} title={`${a.name}: bring to the first call`} /></div>
        </div>
      </section>

      <section aria-labelledby="faq-h">
        <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:gap-10 md:py-24">
          <h2 id="faq-h" className="display m-0 text-[clamp(2rem,4vw,3.25rem)] md:col-span-4 md:sticky md:top-28 md:self-start">Questions people ask first</h2>
          <div className="md:col-span-8"><Accordion items={a.faq} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="rel-h" className="border-t border-hair">
          <div className="wrap grid gap-8 py-14 md:grid-cols-12 md:gap-10">
            <h2 id="rel-h" className="m-0 font-serif text-[1.75rem] font-normal md:col-span-4">Read more</h2>
            <div className="md:col-span-8">
              {related.map((r) => (
                <Reveal key={r.slug}>
                  <A to={insightPath(r.slug)} className="row-hover flex items-baseline justify-between gap-6 border-y border-ink/25 py-6 no-underline">
                    <span className="font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{r.title}</span>
                    <span className="flex-none text-[0.875rem] opacity-70">{readMinutes(r)} min</span>
                  </A>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand heading={<>Talk to Trupti about {a.name.toLowerCase()}.</>} />

      <nav aria-label="Other practice areas" className="wrap py-12">
        <ul className="m-0 flex list-none flex-wrap items-baseline gap-x-8 gap-y-3 p-0">
          <li className="text-subtle">Other areas</li>
          {areas.filter((x) => x.id !== a.id).map((x) => <li key={x.id}><A to={areaPath(x.id)} className="link no-underline">{x.name}</A></li>)}
        </ul>
      </nav>
    </>
  )
}

function PageHeadInline({ name, h1, intro }: { name: string; h1: string; intro: string }) {
  return (
    <div className="pt-10 md:pt-16">
      <nav aria-label="Breadcrumb" className="mb-8 text-[0.9375rem] text-subtle">
        <ol className="m-0 flex list-none flex-wrap gap-x-2 p-0">
          <li className="flex gap-2"><A to="/practice-areas" className="link-draw no-underline">Practice areas</A><span aria-hidden="true">/</span></li>
          <li aria-current="page">{name}</li>
        </ol>
      </nav>
      <h1 className="display rise m-0 text-[clamp(2.5rem,5.6vw,4.75rem)]">{h1}</h1>
      <p className="lede rise mb-0 mt-8" style={{ ['--d' as string]: 2 }}>{intro}</p>
    </div>
  )
}

