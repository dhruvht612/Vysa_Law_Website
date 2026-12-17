import { useMemo } from 'react'
import { Seo, breadcrumbLd } from '../lib/seo'
import { firm } from '../data/firm'
import { routes } from '../data/routes'
import { areas } from '../data/areas'
import { A } from '../lib/router'
import { areaPath } from '../data/routes'
import { CtaBand, Facts, Languages } from '../components/blocks'
import { Reveal } from '../components/ui'
import { SlotImage } from '../components/SlotImage'
import { useSlot } from '../lib/siteContent'

export default function Attorney() {
  const portrait = useSlot('portrait')
  const r = routes.find((x) => x.id === 'attorney')!
  const ld = useMemo(() => [
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: firm.attorney.name, path: r.path }]),
    {
      '@context': 'https://schema.org', '@type': 'Person', name: firm.attorney.name, jobTitle: firm.attorney.role,
      worksFor: { '@id': `${firm.url}/#firm` }, knowsLanguage: ['en', 'gu', 'hi'],
      memberOf: firm.memberships.map((m) => ({ '@type': 'Organization', name: m })),
      url: firm.url + r.path,
    },
  ], [r.path])
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} jsonLd={ld} />
      <section className="wrap pb-14 pt-12 md:pb-24 md:pt-20" aria-labelledby="atty-name">
        <h1 id="atty-name" className="display rise m-0 text-[clamp(3.5rem,11vw,6rem)]">{firm.attorney.name}</h1>
        <p className="rise mb-0 mt-6 text-[1.1875rem]" style={{ ['--d' as string]: 2 }}>{firm.attorney.role}, Vyas Law Professional Corporation</p>
      </section>

      <section className="border-t border-hair" aria-label="Profile">
        <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="prose-vyas md:col-span-6">
            <p className="!text-[1.25rem] !leading-relaxed">Trupti Vyas is a Barrister and Solicitor licensed by the Law Society of Ontario. She also holds qualifications to practise in India, and she began her career there.</p>
            <p>In 2000 she started practising at a law firm in Gujarat, working on civil and family matters. Today she practises in real estate, family, immigration, estate planning, business and civil litigation from her office in Brampton.</p>
            <p>She describes herself as a proud Indian Canadian who believes in justice for all. Her stated approach is to listen first and then tailor a strategy to the client, with attention to detail, work ethic and dedication, and with the aim of making the process as stress-free as it can be.</p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            {portrait && <div className="mb-10 aspect-[4/5] overflow-hidden bg-stone"><SlotImage id="portrait" className="h-full" /></div>}
            <Facts rows={[
              ['Licensed', firm.attorney.licence],
              ['Also qualified', 'India'],
              ['Practising since', '2000, at a law firm in Gujarat'],
              ['Memberships', firm.memberships.join(', ')],
            ]} />
          </div>
        </div>
      </section>

      <section aria-labelledby="lang-h" className="on-dark bg-burgundy text-ivory">
        <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:items-end md:py-24">
          <div className="md:col-span-6">
            <Reveal>
              <h2 id="lang-h" className="display m-0 text-[clamp(2.5rem,5vw,4.25rem)]">You can explain it in the language you think in.</h2>
              <p className="mt-6 max-w-[42ch] text-ivory/85">Trupti works in English, Gujarati and Hindi. Say which you prefer when you call or write.</p>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8"><Languages dark /></div>
        </div>
      </section>

      <section aria-labelledby="areas-h" className="wrap py-16 md:py-24">
        <h2 id="areas-h" className="display m-0 mb-10 text-[clamp(2rem,4vw,3.25rem)]">Areas of practice</h2>
        <ul className="m-0 grid list-none gap-x-10 border-t border-ink/25 p-0 md:grid-cols-2">
          {areas.map((a) => (
            <li key={a.id} className="border-b border-ink/25"><A to={areaPath(a.id)} className="row-hover block py-5 font-serif text-[1.75rem] leading-tight no-underline">{a.name}</A></li>
          ))}
        </ul>
      </section>

      <CtaBand heading="Speak with Trupti." />
    </>
  )
}
