import { useState } from 'react'
import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { articles, readMinutes } from '../data/articles'
import { areaPath, insightPath, routes } from '../data/routes'
import { Plate } from '../components/Plate'
import { Arrow, Reveal } from '../components/ui'
import { CtaBand, Languages } from '../components/blocks'
import Testimonials1 from '../components/ui/testimonials-1'
import Hero32 from '../components/ui/hero-32'
import { SlotImage } from '../components/SlotImage'
import { parseEm, textFields, useSlot, useText } from '../lib/siteContent'

const tf = (k: string) => textFields.find((t) => t.key === k)!.fallback

export default function Home() {
  const headline = useText('home.headline', tf('home.headline'))
  const intro = useText('home.intro', tf('home.intro'))
  const attorneyLine = useText('home.attorney', tf('home.attorney'))
  const hero = useSlot('hero')
  const portrait = useSlot('portrait')
  const r = routes[0]
  const [active, setActive] = useState(0)
  const cur = areas[active]
  return (
    <>
      <Seo title={r.title} description={r.description} path="/" />

      {/* First viewport: Watermelon hero-32 */}
      <section aria-labelledby="home-h">
        <Hero32
          eyebrow={<><span aria-hidden="true" className="h-px w-6 flex-none bg-burgundy" />{firm.attorney.licence}</>}
          title={parseEm(headline).map((p, i) => typeof p === 'string' ? p : <em key={i}>{p.em}</em>)}
          subtitle={intro}
          phone={firm.phone}
          phoneTel={firm.phoneTel}
          backgroundImage={hero?.src}
          backgroundAlt={hero?.alt}
          backgroundPosition={hero ? `${hero.x}% ${hero.y}%` : undefined}
        />
        <div className="border-t border-hair bg-ivory">
          <div className="office-marquee py-6 text-[0.9375rem]" aria-label="Office information">
            <div className="office-marquee-track">
              <dl className="office-marquee-group m-0">
                <div className="office-marquee-item">
                  <dt className="text-subtle">Office</dt>
                  <dd className="m-0">{firm.address.street}, {firm.address.city}</dd>
                </div>
                <span className="office-marquee-sep" aria-hidden="true" />
                <div className="office-marquee-item">
                  <dt className="text-subtle">Hours</dt>
                  <dd className="m-0">{firm.hours.weekdays}. {firm.hours.weekend}.</dd>
                </div>
                <span className="office-marquee-sep" aria-hidden="true" />
                <div className="office-marquee-item">
                  <dt className="text-subtle">Languages</dt>
                  <dd className="m-0">English, <span lang="gu" className="lang-gu">ગુજરાતી</span>, <span lang="hi" className="lang-hi">हिन्दी</span></dd>
                </div>
                <span className="office-marquee-sep" aria-hidden="true" />
              </dl>
              <dl className="office-marquee-group m-0" aria-hidden="true">
                <div className="office-marquee-item">
                  <dt className="text-subtle">Office</dt>
                  <dd className="m-0">{firm.address.street}, {firm.address.city}</dd>
                </div>
                <span className="office-marquee-sep" aria-hidden="true" />
                <div className="office-marquee-item">
                  <dt className="text-subtle">Hours</dt>
                  <dd className="m-0">{firm.hours.weekdays}. {firm.hours.weekend}.</dd>
                </div>
                <span className="office-marquee-sep" aria-hidden="true" />
                <div className="office-marquee-item">
                  <dt className="text-subtle">Languages</dt>
                  <dd className="m-0">English, <span lang="gu" className="lang-gu">ગુજરાતી</span>, <span lang="hi" className="lang-hi">हिन्दी</span></dd>
                </div>
                <span className="office-marquee-sep" aria-hidden="true" />
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Six areas: choose one and its section is drawn */}
      <section aria-labelledby="areas-h" className="on-dark bg-burgundy text-ivory">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <h2 id="areas-h" className="display m-0 max-w-[14ch] text-[clamp(2.5rem,5.2vw,4.5rem)]">Six areas of law, one office.</h2>
            <ul className="m-0 mt-12 list-none border-t border-ivory/30 p-0">
              {areas.map((a, i) => (
                <li key={a.id} className="border-b border-ivory/30">
                  <A
                    to={areaPath(a.id)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group block py-5 no-underline"
                  >
                    <span className="flex items-baseline justify-between gap-6">
                      <span className={`font-serif text-[clamp(2rem,3.6vw,3rem)] leading-none transition-transform duration-500 ease-[var(--ease-out)] ${active === i ? 'translate-x-2 italic' : ''}`}>{a.name}</span>
                      <Arrow className={`flex-none transition-all duration-300 ${active === i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-40'}`} />
                    </span>
                    <span className="mt-2 block max-w-[48ch] text-[0.9375rem] text-ivory/80">{a.short}</span>
                  </A>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-28">
              <div className="bg-poche/50 p-8">
                <Plate key={cur.id} kind={cur.drawing} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Attorney */}
      <section aria-labelledby="atty-h" className="bg-stone">
        <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <Reveal>
              <h2 id="atty-h" className="display m-0 text-[clamp(3rem,7vw,6rem)]">{firm.attorney.name}</h2>
              <p className="mb-0 mt-6 text-[1.1875rem]">{firm.attorney.role}. {firm.attorney.licence}, and also qualified to practise in India.</p>
              <p className="mt-4 max-w-[52ch] text-subtle">{attorneyLine}</p>
              <A to="/attorney/trupti-vyas" className="btn btn-ghost mt-10">Read her profile <Arrow /></A>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            {portrait && <div className="mb-8 aspect-[4/5] max-w-[22rem] overflow-hidden bg-stone"><SlotImage id="portrait" className="h-full" /></div>}
            <p className="mb-3 mt-0 text-[0.9375rem] text-subtle">She works in</p>
            <Languages />
          </div>
        </div>
      </section>

      <Testimonials1 />

      {/* Insights */}
      <section aria-labelledby="ins-h">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <h2 id="ins-h" className="display m-0 text-[clamp(2.25rem,4.6vw,4rem)] md:col-span-5">Things worth knowing early.</h2>
          <div className="md:col-span-7">
            <ul className="m-0 list-none border-t border-ink/25 p-0">
              {articles.slice(0, 4).map((a) => (
                <li key={a.slug} className="border-b border-ink/25">
                  <A to={insightPath(a.slug)} className="row-hover group flex items-baseline justify-between gap-6 py-6 no-underline">
                    <span className="font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{a.title}</span>
                    <span className="flex-none text-[0.875rem] opacity-70">{readMinutes(a)} min</span>
                  </A>
                </li>
              ))}
            </ul>
            <A to="/insights" className="link mt-8 inline-flex items-center gap-2 no-underline">All insights <Arrow /></A>
          </div>
        </div>
      </section>

      <CtaBand heading={<>Tell us what is <em>going on.</em></>} sub="Describe it in a few sentences. The firm will tell you whether it can help and what to bring." />
    </>
  )
}
