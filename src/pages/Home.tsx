import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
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

export default function Home() {
  const headline = useText('home.headline', tf('home.headline'))
  const intro = useText('home.intro', tf('home.intro'))
  const attorneyLine = useText('home.attorney', tf('home.attorney'))
  const hero = useSlot('hero')
  const portrait = useSlot('portrait')
  const r = routes[0]
  const [active, setActive] = useState(0)
  const cur = areas[active]
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const reduceMotion = useReducedMotion()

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

      {/* Six areas: interactive editorial explorer */}
      <section aria-labelledby="areas-h" className="on-dark relative overflow-hidden bg-[#2a0f15] text-ivory">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={heroArchitecture}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover ${reduceMotion ? '' : 'area-panel-photo'}`}
            style={{ objectPosition: '50% 42%', filter: 'saturate(.1) brightness(.34) contrast(1.08) sepia(.16)' }}
            loading="lazy"
            decoding="async"
          />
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

            {/* Mobile visual panel (non-sticky, updates with active service) */}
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
                  <div className="mx-auto max-w-[18rem]">
                    <Plate key={cur.id} kind={cur.drawing} className="area-plate" />
                  </div>
                  <p className="m-0 mt-5 text-[0.9375rem] leading-relaxed text-ivory/72">{cur.say}</p>
                </div>
              </div>
            </div>

            <ul className="m-0 mt-10 list-none border-t border-ivory/25 p-0 md:mt-12">
              {areas.map((a, i) => {
                const isActive = active === i
                return (
                  <li key={a.id} ref={(el) => { itemRefs.current[i] = el }} className="border-b border-ivory/25">
                    <A
                      to={areaPath(a.id)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onPointerDown={() => setActive(i)}
                      aria-current={isActive ? 'true' : undefined}
                      className="group relative block py-6 no-underline outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory/70 focus-visible:outline-offset-[-2px]"
                    >
                      <span className={`absolute top-0 bottom-0 left-0 w-px bg-ivory/80 transition-transform duration-500 ease-[var(--ease-out)] origin-top ${isActive ? 'scale-y-100' : 'scale-y-0'}`} aria-hidden="true" />
                      <span className="flex items-start justify-between gap-6 pl-5 md:pl-6">
                        <span className="flex min-w-0 items-start gap-4 md:gap-6">
                          <span className={`tnum mt-1 flex-none font-sans text-[0.8125rem] tracking-[0.14em] transition-colors duration-300 ${isActive ? 'text-ivory/90' : 'text-ivory/45'}`}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="min-w-0">
                            <span className={`block font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em] transition-all duration-500 ease-[var(--ease-out)] ${isActive ? 'translate-x-2 text-ivory italic' : 'text-ivory/82 group-hover:translate-x-1 group-hover:text-ivory'}`}>
                              {a.name}
                            </span>
                            <span className={`mt-3 block max-w-[48ch] text-[0.9375rem] leading-relaxed transition-colors duration-300 ${isActive ? 'text-ivory/85' : 'text-ivory/60 group-hover:text-ivory/75'}`}>
                              {a.short}
                            </span>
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
                    <motion.img
                      key={activePhoto.src + activePhoto.pos}
                      src={activePhoto.src}
                      alt=""
                      className={`absolute inset-0 h-full w-full object-cover ${reduceMotion ? '' : 'area-panel-photo'}`}
                      style={{ filter: 'saturate(.1) brightness(.38) contrast(1.06) sepia(.14)', objectPosition: activePhoto.pos }}
                      loading="lazy"
                      decoding="async"
                      initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-[#4b1b26]/70 mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#2a0f15]/45 via-transparent to-[#2a0f15]/72" />
                  <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 85% 70% at 50% 40%, transparent 0%, rgba(20,6,9,0.2) 60%, rgba(20,6,9,0.62) 100%)' }} />
                  <div className="hero-grain absolute inset-0 opacity-[0.05]" />
                </div>

                <div className="relative z-10">
                  <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-ivory/20 pb-5">
                    <span className="font-sans text-[0.8125rem] tracking-[0.18em] text-ivory/60 uppercase">
                      <span className="tnum text-ivory/90">{String(active + 1).padStart(2, '0')}</span>
                      <span className="mx-2 text-ivory/35">/</span>06
                    </span>
                    <span className="font-serif text-[1.25rem] italic text-ivory/85">{cur.name}</span>
                  </div>

                  <div className="relative min-h-[22rem] lg:min-h-[26rem]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={cur.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className={reduceMotion ? '' : 'area-plate-float'}
                      >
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
