import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Clock3, MapPin, Phone, Search, ArrowUpRight } from 'lucide-react'
import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { articles, readMinutes } from '../data/articles'
import { areaPath, insightPath, routes } from '../data/routes'
import { Plate } from '../components/Plate'
import { Arrow, Reveal } from '../components/ui'

import Testimonials1 from '../components/ui/testimonials-1'
import Hero32 from '../components/ui/hero-32'
import { SlotImage } from '../components/SlotImage'
import { parseEm, textFields, useSlot, useText } from '../lib/siteContent'
import { ConsultationForm } from './Consultation'
import heroCourthouse from '../assets/hero-courthouse.jpg'
import heroArchitecture from '../assets/hero-architecture.jpg'
import heroColumns from '../assets/hero-columns.jpg'

const tf = (k: string) => textFields.find((t) => t.key === k)!.fallback

const areaPhotos: Record<string, { src: string; pos: string }> = {
  'real-estate-law': { src: heroArchitecture, pos: '50% 45%' },
  'family-law': { src: heroColumns, pos: '50% 35%' },
  'civil-litigation': { src: heroCourthouse, pos: '50% 38%' },
  'business-law': { src: heroArchitecture, pos: '50% 60%' },
  'wills-and-estates': { src: heroColumns, pos: '50% 50%' },
  'immigration-law': { src: heroCourthouse, pos: '50% 30%' },
}

const timeline = [
  { year: '2000', title: 'Practice begins in Gujarat', body: 'Began practising at a law firm in Gujarat, working on civil and family matters.' },
  { year: 'Ontario', title: 'Called in Ontario', body: 'Licensed as a Barrister and Solicitor by the Law Society of Ontario, and qualified to practise in India.' },
  { year: 'Today', title: 'Vyas Law, Brampton', body: 'Runs Vyas Law from Eastern Avenue in Brampton, serving clients across six areas of practice.' },
]

export default function Home() {
  const headline = useText('home.headline', tf('home.headline'))
  const intro = useText('home.intro', tf('home.intro'))
  const attorneyLine = useText('home.attorney', tf('home.attorney'))
  const hero = useSlot('hero')
  const portrait = useSlot('portrait')
  const office = useSlot('office')
  const r = routes[0]
  const [active, setActive] = useState(0)
  const cur = areas[active]
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const reduceMotion = useReducedMotion()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')

  useEffect(() => {
    if (reduceMotion) return
    if (typeof IntersectionObserver === 'undefined') return
    const els = itemRefs.current.filter(Boolean) as HTMLLIElement[]
    if (!els.length) return
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = itemRefs.current.indexOf(entry.target as HTMLLIElement)
          if (idx >= 0) setActive(idx)
        }
      }
    }, { rootMargin: '-25% 0px -45% 0px', threshold: 0 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [reduceMotion])

  const activePhoto = areaPhotos[cur.id] ?? { src: heroCourthouse, pos: '50% 40%' }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((a) => {
      if (cat !== 'all' && a.area !== cat) return false
      if (!q) return true
      const hay = `${a.title} ${a.summary} ${a.body.join(' ')}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query, cat])

  const featured = filtered[0] ?? null
  const rest = filtered.slice(1, 4)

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
              {[false, true].map((hidden, gi) => (
                <dl className="office-marquee-group m-0" aria-hidden={hidden || undefined} key={gi}>
                  <div className="office-marquee-item"><dt className="text-subtle">Office</dt><dd className="m-0">{firm.address.street}, {firm.address.city}</dd></div>
                  <span className="office-marquee-sep" aria-hidden="true" />
                  <div className="office-marquee-item"><dt className="text-subtle">Hours</dt><dd className="m-0">{firm.hours.weekdays}. {firm.hours.weekend}.</dd></div>
                  <span className="office-marquee-sep" aria-hidden="true" />
                  <div className="office-marquee-item"><dt className="text-subtle">Languages</dt><dd className="m-0">English, <span lang="gu" className="lang-gu">ગુજરાતી</span>, <span lang="hi" className="lang-hi">हिन्दी</span></dd></div>
                  <span className="office-marquee-sep" aria-hidden="true" />
                </dl>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Six areas: interactive editorial explorer */}
      <section aria-labelledby="areas-h" className="on-dark relative overflow-hidden bg-[#2a0f15] text-ivory">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img src={heroArchitecture} alt="" className={`absolute inset-0 h-full w-full object-cover ${reduceMotion ? '' : 'area-panel-photo'}`} style={{ objectPosition: '50% 42%', filter: 'saturate(.1) brightness(.34) contrast(1.08) sepia(.16)' }} loading="lazy" decoding="async" />
          <div className="absolute inset-0 bg-[#4b1b26]/72 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2a0f15]/70 via-[#4b1b26]/30 to-[#2a0f15]/82" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2a0f15]/55 via-transparent to-[#2a0f15]/40" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 90% 75% at 45% 35%, transparent 0%, rgba(20,6,9,0.22) 55%, rgba(20,6,9,0.72) 100%)' }} />
          <div className="hero-grain absolute inset-0 opacity-[0.06]" />
          <div className={`hero-light hero-light-a${reduceMotion ? '' : ' hero-light-anim'}`} style={{ opacity: 0.35 }} />
        </div>
        <div className="wrap relative z-10 grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <p className="m-0 mb-5 flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.18em] text-ivory/70 uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-ivory/40" />
              Practice areas
            </p>
            <h2 id="areas-h" className="display m-0 max-w-[14ch] text-[clamp(2.5rem,5.2vw,4.5rem)]">Six areas of law, one office.</h2>

            <div className="mt-10 md:hidden">
              <div className="relative overflow-hidden bg-[#3a141c]">
                <img src={activePhoto.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ filter: 'saturate(.12) brightness(.42) contrast(1.05) sepia(.12)', objectPosition: activePhoto.pos, transform: 'scale(1.03)' }} loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-[#4b1b26]/68 mix-blend-multiply" aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a0f15]/85 via-[#2a0f15]/20 to-[#2a0f15]/35" aria-hidden="true" />
                <div className="hero-grain absolute inset-0 opacity-[0.05]" aria-hidden="true" />
                <div className="relative p-6">
                  <div className="mb-4 flex items-baseline justify-between gap-4 text-[0.8125rem] tracking-[0.14em] text-ivory/65 uppercase">
                    <span className="tnum">{String(active + 1).padStart(2, '0')} / 06</span>
                    <span className="normal-case tracking-normal text-ivory/75">{cur.name}</span>
                  </div>
                  <div className="mx-auto max-w-[18rem]"><Plate key={cur.id} kind={cur.drawing} className="area-plate" /></div>
                  <p className="m-0 mt-5 text-[0.9375rem] leading-relaxed text-ivory/72">{cur.say}</p>
                </div>
              </div>
            </div>

            <ul className="m-0 mt-10 list-none border-t border-ivory/25 p-0 md:mt-12">
              {areas.map((a, i) => {
                const isActive = active === i
                return (
                  <li key={a.id} ref={(el) => { itemRefs.current[i] = el }} className="border-b border-ivory/25">
                    <A to={areaPath(a.id)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onPointerDown={() => setActive(i)} aria-current={isActive ? 'true' : undefined} className="group relative block py-6 no-underline outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory/70 focus-visible:outline-offset-[-2px]">
                      <span className={`absolute top-0 bottom-0 left-0 w-px bg-ivory/80 transition-transform duration-500 ease-[var(--ease-out)] origin-top ${isActive ? 'scale-y-100' : 'scale-y-0'}`} aria-hidden="true" />
                      <span className="flex items-start justify-between gap-6 pl-5 md:pl-6">
                        <span className="flex min-w-0 items-start gap-4 md:gap-6">
                          <span className={`tnum mt-1 flex-none font-sans text-[0.8125rem] tracking-[0.14em] transition-colors duration-300 ${isActive ? 'text-ivory/90' : 'text-ivory/45'}`}>{String(i + 1).padStart(2, '0')}</span>
                          <span className="min-w-0">
                            <span className={`block font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em] transition-all duration-500 ease-[var(--ease-out)] ${isActive ? 'translate-x-2 text-ivory italic' : 'text-ivory/82 group-hover:translate-x-1 group-hover:text-ivory'}`}>{a.name}</span>
                            <span className={`mt-3 block max-w-[48ch] text-[0.9375rem] leading-relaxed transition-colors duration-300 ${isActive ? 'text-ivory/85' : 'text-ivory/60 group-hover:text-ivory/75'}`}>{a.short}</span>
                          </span>
                        </span>
                        <span className={`mt-2 flex flex-none items-center gap-3 text-[0.8125rem] tracking-[0.08em] uppercase transition-all duration-300 ${isActive ? 'text-ivory/85' : 'text-ivory/35 group-hover:text-ivory/65'}`}>
                          <span className="hidden sm:inline">Explore</span>
                          <Arrow className={`transition-transform duration-300 ease-[var(--ease-out)] ${isActive ? 'translate-x-1' : '-translate-x-1 group-hover:translate-x-0'}`} />
                        </span>
                      </span>
                    </A>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-28">
              <div className="relative overflow-hidden bg-[#3a141c] p-8 lg:p-10">
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.img key={activePhoto.src + activePhoto.pos} src={activePhoto.src} alt="" className={`absolute inset-0 h-full w-full object-cover ${reduceMotion ? '' : 'area-panel-photo'}`} style={{ filter: 'saturate(.1) brightness(.38) contrast(1.06) sepia(.14)', objectPosition: activePhoto.pos }} loading="lazy" decoding="async" initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-[#4b1b26]/70 mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#2a0f15]/45 via-transparent to-[#2a0f15]/72" />
                  <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 85% 70% at 50% 40%, transparent 0%, rgba(20,6,9,0.2) 60%, rgba(20,6,9,0.62) 100%)' }} />
                  <div className="hero-grain absolute inset-0 opacity-[0.05]" />
                </div>
                <div className="relative z-10">
                  <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-ivory/20 pb-5">
                    <span className="font-sans text-[0.8125rem] tracking-[0.18em] text-ivory/60 uppercase"><span className="tnum text-ivory/90">{String(active + 1).padStart(2, '0')}</span><span className="mx-2 text-ivory/35">/</span>06</span>
                    <span className="font-serif text-[1.25rem] italic text-ivory/85">{cur.name}</span>
                  </div>
                  <div className="relative min-h-[22rem] lg:min-h-[26rem]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div key={cur.id} initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className={reduceMotion ? '' : 'area-plate-float'}>
                        <Plate kind={cur.drawing} className="area-plate mx-auto w-full max-w-[28rem]" />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="mt-6 flex items-end justify-between gap-6 border-t border-ivory/20 pt-5">
                    <p className="m-0 max-w-[28ch] text-[0.9375rem] leading-relaxed text-ivory/72">{cur.say}</p>
                    <A to={areaPath(cur.id)} className="group/link inline-flex flex-none items-center gap-2 text-[0.8125rem] tracking-[0.08em] text-ivory/85 uppercase no-underline transition-colors hover:text-ivory">
                      <span>View</span>
                      <Arrow className="transition-transform duration-300 group-hover/link:translate-x-1" />
                    </A>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Attorney: editorial founder section */}
      <section aria-labelledby="atty-h" className="bg-stone">
        <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <Reveal className="relative">
              <div className="relative overflow-hidden bg-[#ddd7cb]">
                {portrait ? (
                  <div className="aspect-[4/5] overflow-hidden">
                    <SlotImage id="portrait" className="h-full w-full object-cover transition-transform duration-[1.8s] ease-[var(--ease-out)] hover:scale-[1.02]" />
                  </div>
                ) : (
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#d8d1c4]">
                    <img src={heroColumns} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ filter: 'saturate(.08) brightness(.86) contrast(1.02) sepia(.1)', objectPosition: '50% 30%' }} loading="lazy" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#cfc6b7] via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-8">
                      <p className="m-0 font-serif text-[2rem] leading-none text-ink/80">Trupti Vyas</p>
                      <p className="m-0 mt-2 text-[0.875rem] tracking-[0.08em] text-ink/55 uppercase">Portrait to be added</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-ink/15 pt-4 text-[0.875rem] text-subtle">
                <span>Founder &amp; Principal Attorney</span>
                <span className="tnum">Brampton, Ontario</span>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="m-0 mb-5 flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.18em] text-subtle uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-burgundy/50" />
                The attorney
              </p>
              <h2 id="atty-h" className="display m-0 text-[clamp(3rem,6.5vw,5.75rem)]">{firm.attorney.name}</h2>
              <p className="mb-0 mt-6 max-w-[34ch] font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.2] text-ink/85">
                {firm.attorney.role}. <span className="italic text-burgundy">Barrister &amp; Solicitor,</span> Law Society of Ontario.
              </p>
              <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-relaxed text-subtle">
                {attorneyLine} Also qualified to practise in India.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-10">
              <ol className="m-0 list-none border-t border-ink/15 p-0">
                {timeline.map((t) => (
                  <li key={t.title} className="grid grid-cols-[5.5rem_1fr] gap-5 border-b border-ink/15 py-5 md:grid-cols-[7rem_1fr]">
                    <span className="font-serif text-[1.5rem] leading-none text-burgundy/80">{t.year}</span>
                    <div>
                      <p className="m-0 font-medium text-ink">{t.title}</p>
                      <p className="m-0 mt-1.5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-subtle">{t.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.16} className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="m-0 mb-3 text-[0.8125rem] font-medium tracking-[0.14em] text-subtle uppercase">Languages</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[1.0625rem]">
                  <span className="border-b border-burgundy/30 pb-0.5">English</span>
                  <span lang="gu" className="lang-gu border-b border-burgundy/30 pb-0.5">ગુજરાતી</span>
                  <span lang="hi" className="lang-hi border-b border-burgundy/30 pb-0.5">हिन्दी</span>
                </div>
              </div>
              <A to="/attorney/trupti-vyas" className="btn btn-ghost">Read her profile <Arrow /></A>
            </Reveal>
          </div>
        </div>
      </section>

      <Testimonials1 />

      {/* Insights: editorial journal */}
      <section aria-labelledby="ins-h" className="border-t border-hair">
        <div className="wrap py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <p className="m-0 mb-5 flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.18em] text-subtle uppercase">
                <span aria-hidden="true" className="h-px w-8 bg-burgundy/50" />
                Legal insights
              </p>
              <h2 id="ins-h" className="display m-0 text-[clamp(2.25rem,4.6vw,4rem)]">Things worth knowing early.</h2>
              <p className="m-0 mt-5 max-w-[46ch] text-subtle">Plain-language notes on Ontario law. General information, not legal advice for your situation.</p>
            </div>
            <div className="md:col-span-6 md:flex md:justify-end">
              <label className="relative block w-full max-w-[22rem]">
                <span className="sr-only">Search insights</span>
                <Search size={16} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-subtle" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search insights" className="field !pl-7" type="search" />
              </label>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 border-t border-hair pt-5 text-[0.9375rem]">
            <button type="button" onClick={() => setCat('all')} className={`cursor-pointer border-0 bg-transparent p-0 pb-1 transition-colors ${cat === 'all' ? 'text-burgundy shadow-[inset_0_-1px_0_#702C38]' : 'text-subtle hover:text-ink'}`}>All</button>
            {areas.filter((a) => articles.some((ar) => ar.area === a.id)).map((a) => (
              <button key={a.id} type="button" onClick={() => setCat(a.id)} className={`cursor-pointer border-0 bg-transparent p-0 pb-1 transition-colors ${cat === a.id ? 'text-burgundy shadow-[inset_0_-1px_0_#702C38]' : 'text-subtle hover:text-ink'}`}>
                {a.name}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {featured && (
            <A to={insightPath(featured.slug)} className="group block no-underline lg:col-span-7">
              <div className="relative overflow-hidden bg-[#3a141c]">
                <img src={(areaPhotos[featured.area]?.src) ?? heroCourthouse} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.8s] ease-[var(--ease-out)] group-hover:scale-[1.03]" style={{ filter: 'saturate(.1) brightness(.42) contrast(1.06) sepia(.14)', objectPosition: (areaPhotos[featured.area]?.pos) ?? '50% 40%' }} loading="lazy" decoding="async" />
                <div className="absolute inset-0 bg-[#4b1b26]/64 mix-blend-multiply" aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a0f15]/90 via-[#2a0f15]/25 to-[#2a0f15]/25" aria-hidden="true" />
                <div className="relative flex min-h-[22rem] flex-col justify-end p-8 md:min-h-[28rem] md:p-10">
                  <p className="m-0 text-[0.8125rem] font-medium tracking-[0.16em] text-ivory/72 uppercase">{areas.find((x) => x.id === featured.area)?.name}</p>
                  <h3 className="display m-0 mt-4 max-w-[12ch] text-[clamp(2rem,4vw,3.5rem)] text-ivory">{featured.title}</h3>
                  <p className="m-0 mt-4 max-w-[46ch] text-[1rem] leading-relaxed text-ivory/78">{featured.summary}</p>
                  <div className="mt-6 flex items-center gap-4 text-[0.875rem] text-ivory/72">
                    <span>{readMinutes(featured)} min read</span>
                    <span aria-hidden="true" className="h-px w-6 bg-ivory/35" />
                    <span className="inline-flex items-center gap-2 text-ivory">Read article <Arrow className="transition-transform duration-300 group-hover:translate-x-1" /></span>
                  </div>
                </div>
              </div>
            </A>
            )}

            <div className={featured ? "lg:col-span-5" : "lg:col-span-12"}>
              <ul className="m-0 list-none border-t border-ink/20 p-0">
                {rest.map((a) => (
                  <li key={a.slug} className="border-b border-ink/20">
                    <A to={insightPath(a.slug)} className="group flex gap-5 py-6 no-underline">
                      <div className="relative mt-1 hidden h-20 w-28 flex-none overflow-hidden bg-[#3a141c] sm:block">
                        <img src={(areaPhotos[a.area]?.src) ?? heroCourthouse} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]" style={{ filter: 'saturate(.08) brightness(.5) sepia(.1)', objectPosition: (areaPhotos[a.area]?.pos) ?? '50% 40%' }} loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-[#4b1b26]/45 mix-blend-multiply" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="m-0 flex items-center gap-3 text-[0.8125rem] tracking-[0.06em] text-subtle uppercase">
                          <span>{areas.find((x) => x.id === a.area)?.name}</span>
                          <span aria-hidden="true" className="h-px w-4 bg-hair" />
                          <span>{readMinutes(a)} min read</span>
                        </p>
                        <h3 className="m-0 mt-2 font-serif text-[1.65rem] leading-[1.12] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-burgundy">{a.title}</h3>
                        <span className="mt-3 inline-flex items-center gap-2 text-[0.875rem] text-subtle transition-colors duration-300 group-hover:text-burgundy">
                          Read <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </A>
                  </li>
                ))}
              </ul>
              <A to="/insights" className="mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-burgundy no-underline">
                <span className="link-draw">All insights</span> <Arrow />
              </A>
            </div>
          </div>
          {filtered.length === 0 && <p className="mt-8 text-subtle">No insights match that search. <button type="button" className="link cursor-pointer border-0 bg-transparent p-0 text-burgundy" onClick={() => { setQuery(''); setCat('all') }}>Clear filters</button></p>}
        </div>
      </section>

      {/* Consultation: guided premium experience */}
      <section aria-labelledby="consult-h" className="relative overflow-hidden bg-ivory border-t border-hair">
        <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:gap-10 md:py-28">
          <div className="md:col-span-4">
            <p className="m-0 mb-5 flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.18em] text-subtle uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-burgundy/50" />
              Consultation
            </p>
            <h2 id="consult-h" className="display m-0 text-[clamp(2.5rem,5vw,4.25rem)]">Tell us what is <em>going on.</em></h2>
            <p className="mt-6 max-w-[34ch] text-[1.0625rem] leading-relaxed text-subtle">A short, guided request. The firm will tell you whether it can help and what to bring.</p>
            <div className="mt-10 space-y-6 border-t border-hair pt-8">
              {[
                ['01', 'The matter', 'Choose the area of law and timing.'],
                ['02', 'Your details', 'A few sentences, your language, and how to meet.'],
                ['03', 'Review & send', 'Confirm your details before sending.'],
              ].map(([n, t, d]) => (
                <div key={n} className="flex gap-4">
                  <span className="tnum pt-0.5 text-[0.8125rem] tracking-[0.12em] text-burgundy/70">{n}</span>
                  <div>
                    <p className="m-0 font-medium text-ink">{t}</p>
                    <p className="m-0 mt-1 text-[0.9375rem] text-subtle">{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 border-t border-hair pt-6 text-[0.9375rem] text-subtle">
              <p className="m-0">Prefer to talk? <a href={`tel:${firm.phoneTel}`} className="tnum link text-ink">{firm.phone}</a></p>
              <p className="m-0 mt-2">Sending this form does not create a solicitor-client relationship.</p>
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="border border-hair bg-white/70 p-6 shadow-[0_20px_60px_rgba(32,35,33,0.04)] md:p-10">
              <ConsultationForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* The Office */}
      <section aria-labelledby="office-h" className="bg-stone">
        <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:gap-10 md:py-28">
          <div className="md:col-span-5">
            <p className="m-0 mb-5 flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.18em] text-subtle uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-burgundy/50" />
              The office
            </p>
            <h2 id="office-h" className="display m-0 text-[clamp(2.5rem,5vw,4.25rem)]">In Brampton. <em>Easy to reach.</em></h2>
            <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-relaxed text-subtle">Meet in person, by phone, or by video. The office serves clients across Brampton and the surrounding area.</p>

            <dl className="m-0 mt-10 space-y-0 border-t border-ink/15">
              <div className="grid grid-cols-[1.5rem_1fr] gap-4 border-b border-ink/15 py-5">
                <MapPin size={18} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 text-burgundy" />
                <div>
                  <dt className="text-[0.8125rem] font-medium tracking-[0.08em] text-subtle uppercase">Address</dt>
                  <dd className="m-0 mt-2 text-[1.0625rem]">{firm.address.street}<br />{firm.address.city}, {firm.address.region} {firm.address.postal}</dd>
                  <dd className="m-0 mt-2"><a href={firm.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[0.9375rem] text-burgundy no-underline"><span className="link-draw">Get directions</span> <ArrowUpRight size={14} aria-hidden="true" /></a></dd>
                </div>
              </div>
              <div className="grid grid-cols-[1.5rem_1fr] gap-4 border-b border-ink/15 py-5">
                <Clock3 size={18} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 text-burgundy" />
                <div>
                  <dt className="text-[0.8125rem] font-medium tracking-[0.08em] text-subtle uppercase">Hours</dt>
                  <dd className="m-0 mt-2 text-[1.0625rem]">{firm.hours.weekdays}<br /><span className="text-subtle">{firm.hours.weekend}</span></dd>
                </div>
              </div>
              <div className="grid grid-cols-[1.5rem_1fr] gap-4 border-b border-ink/15 py-5">
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 text-burgundy" />
                <div>
                  <dt className="text-[0.8125rem] font-medium tracking-[0.08em] text-subtle uppercase">Phone</dt>
                  <dd className="m-0 mt-2"><a href={`tel:${firm.phoneTel}`} className="tnum text-[1.25rem] text-ink no-underline link-draw">{firm.phone}</a></dd>
                  <dd className="m-0 mt-1 text-[0.9375rem] text-subtle">Call for the fastest response.</dd>
                </div>
              </div>
            </dl>

            <div className="mt-8">
              <p className="m-0 mb-3 text-[0.8125rem] font-medium tracking-[0.14em] text-subtle uppercase">Languages spoken</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[1.0625rem]">
                <span>English</span>
                <span className="text-hair" aria-hidden="true">/</span>
                <span lang="gu" className="lang-gu">ગુજરાતી</span>
                <span className="text-hair" aria-hidden="true">/</span>
                <span lang="hi" className="lang-hi">हिन्दी</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="relative overflow-hidden bg-[#d8d1c4]">
              <div className="aspect-[4/5] md:aspect-[5/6]">
                {office ? (
                  <SlotImage id="office" className="h-full w-full object-cover" />
                ) : (
                  <>
                    <img src={heroArchitecture} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ filter: 'saturate(.08) brightness(.72) contrast(1.02) sepia(.1)', objectPosition: '50% 45%' }} loading="lazy" decoding="async" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#d8d1c4] via-transparent to-[#d8d1c4]/10" />
                  </>
                )}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="max-w-[24rem] border border-white/50 bg-ivory/92 p-6 backdrop-blur-sm">
                  <p className="m-0 font-serif text-[1.75rem] leading-tight text-ink">Vyas Law</p>
                  <p className="m-0 mt-2 text-[0.9375rem] leading-relaxed text-subtle">{firm.address.street}<br />{firm.address.city}, {firm.address.region}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href={firm.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn">Directions <ArrowUpRight size={16} aria-hidden="true" /></a>
                    <a href={`tel:${firm.phoneTel}`} className="btn btn-ghost">Call <Phone size={16} aria-hidden="true" /></a>
                  </div>
                </div>
              </div>
            </div>
            <p className="m-0 mt-4 text-[0.875rem] text-subtle">Office photo can be added in the staff area. Map and directions open in Google Maps.</p>
          </div>
        </div>
      </section>
    </>
  )
}
