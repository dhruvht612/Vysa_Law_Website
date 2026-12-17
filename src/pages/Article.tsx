import { useMemo } from 'react'
import { A } from '../lib/router'
import { Seo, breadcrumbLd } from '../lib/seo'
import { articleBySlug, readMinutes } from '../data/articles'
import { areaById } from '../data/areas'
import { areaPath, insightPath } from '../data/routes'
import { firm } from '../data/firm'
import { Arrow } from '../components/ui'

export default function Article({ slug }: { slug: string }) {
  const a = articleBySlug(slug)!
  const area = areaById(a.area)!
  const ld = useMemo(() => [
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }, { name: a.title, path: insightPath(a.slug) }]),
    { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.summary, inLanguage: 'en-CA', publisher: { '@id': `${firm.url}/#firm` }, mainEntityOfPage: firm.url + insightPath(a.slug) },
  ], [a])
  return (
    <>
      <Seo title={`${a.title} | Vyas Law`} description={a.summary} path={insightPath(a.slug)} jsonLd={ld} />
      <article className="wrap grid gap-12 pb-20 pt-10 md:grid-cols-12 md:pb-28 md:pt-16">
        <header className="md:col-span-12">
          <nav aria-label="Breadcrumb" className="mb-8 text-[0.9375rem] text-subtle">
            <ol className="m-0 flex list-none flex-wrap gap-x-2 p-0">
              <li className="flex gap-2"><A to="/insights" className="link-draw no-underline">Insights</A><span aria-hidden="true">/</span></li>
              <li aria-current="page">{area.name}</li>
            </ol>
          </nav>
          <h1 className="display rise m-0 max-w-[18ch] text-[clamp(2.5rem,6vw,5rem)]">{a.title}</h1>
          <p className="lede rise mb-0 mt-8" style={{ ['--d' as string]: 2 }}>{a.summary}</p>
          <p className="mb-0 mt-6 text-[0.9375rem] text-subtle">{readMinutes(a)} minute read. General information, not legal advice.</p>
        </header>
        <div className="prose-vyas border-t border-hair pt-10 md:col-span-7 md:col-start-1 md:text-[1.1875rem] md:leading-[1.65]">
          {a.body.map((p, i) => p.startsWith('## ') ? <h2 key={i}>{p.slice(3)}</h2> : <p key={i}>{p}</p>)}
          <p className="mt-10 border-t border-hair pt-6 text-[0.9375rem] text-subtle">This article is general information about Ontario law as of its writing. Laws and deadlines change, and your facts matter. Speak with a lawyer before acting on it.</p>
        </div>
        <aside aria-label="Related" className="md:col-span-4 md:col-start-9">
          <div className="border-t border-ink pt-6 md:sticky md:top-28">
            <h2 className="m-0 font-serif text-[1.75rem] font-normal leading-tight">Talk about {area.name.toLowerCase()}</h2>
            <p className="mt-3 text-subtle">{firm.hours.weekdays}. {firm.hours.weekend}.</p>
            <a href={`tel:${firm.phoneTel}`} className="tnum link-draw mt-2 inline-block font-serif text-[2rem] no-underline">{firm.phone}</a>
            <div className="mt-6 grid gap-3">
              <A to="/consultation" className="btn">Book a consultation <Arrow /></A>
              <A to={areaPath(area.id)} className="btn btn-ghost">About {area.name.toLowerCase()} <Arrow /></A>
            </div>
          </div>
        </aside>
      </article>
    </>
  )
}
