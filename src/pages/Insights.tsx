import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { articles, readMinutes } from '../data/articles'
import { areaById } from '../data/areas'
import { insightPath, routes } from '../data/routes'
import { Arrow, Reveal } from '../components/ui'
import { CtaBand, PageHead } from '../components/blocks'

export default function Insights() {
  const r = routes.find((x) => x.id === 'insights')!
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <PageHead title="Insights.">
        <p className="lede m-0">Short explanations of Ontario law in plain language. They are general information, not legal advice, and they do not replace a conversation about your own situation.</p>
      </PageHead>
      <section className="wrap pb-20 md:pb-28" aria-label="Articles">
        <ul className="m-0 list-none border-t border-ink/25 p-0">
          {articles.map((a) => (
            <li key={a.slug} className="border-b border-ink/25">
              <Reveal>
                <A to={insightPath(a.slug)} className="row-hover group grid gap-3 py-8 no-underline md:grid-cols-12 md:gap-10">
                  <span className="text-[0.9375rem] opacity-75 md:col-span-3">{areaById(a.area)?.name} · {readMinutes(a)} min read</span>
                  <span className="md:col-span-6">
                    <span className="display block text-[clamp(1.75rem,3vw,2.5rem)]">{a.title}</span>
                    <span className="mt-3 block max-w-[52ch] opacity-80">{a.summary}</span>
                  </span>
                  <span className="hidden items-start justify-end md:col-span-3 md:flex"><Arrow className="transition-transform duration-300 group-hover:translate-x-1" /></span>
                </A>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand heading="Have a question that is not here?" />
    </>
  )
}
