import { useMemo, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Phone } from 'lucide-react'
import { Seo, breadcrumbLd } from '../lib/seo'
import { firm } from '../data/firm'
import { routes } from '../data/routes'
import { areas } from '../data/areas'
import { A } from '../lib/router'
import { areaPath } from '../data/routes'
import { Reveal, Arrow } from '../components/ui'
import { SlotImage } from '../components/SlotImage'
import { useSlot } from '../lib/siteContent'

const approach = [
  { title: 'Listen first', text: 'Every matter begins with understanding the person, the facts, and what matters most to them.' },
  { title: 'A strategy tailored to you', text: 'Advice is shaped around the client and the situation, not a one-size-fits-all script.' },
  { title: 'Attention to detail', text: 'Careful preparation, clear documents, and steady follow-through at each step.' },
  { title: 'Work ethic and dedication', text: 'A practical, committed approach grounded in doing the work properly.' },
  { title: 'As stress-free as it can be', text: 'Clear explanations and a calm process, especially when the stakes feel personal.' },
]

const timeline = [
  {
    year: '2000',
    place: 'Gujarat, India',
    title: 'Where the practice began',
    text: 'Began practising at a law firm in Gujarat, working on civil and family matters.',
  },
  {
    year: 'Present',
    place: 'Brampton, Ontario',
    title: 'Vyas Law Professional Corporation',
    text: 'Practises in real estate, family, immigration, estate planning, business and civil litigation from her office in Brampton.',
  },
]

export default function Attorney() {
  const portrait = useSlot('portrait')
  const reduce = useReducedMotion()
  const r = routes.find((x) => x.id === 'attorney')!
  const lineRef = useRef<HTMLDivElement>(null)
  const lineIn = useInView(lineRef, { once: true, amount: 0.25 })

  const ld = useMemo(() => [
    breadcrumbLd([{ name: 'Home', path: '/' }, { name: firm.attorney.name, path: r.path }]),
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: firm.attorney.name,
        jobTitle: 'Founder and Principal Attorney',
        description: 'Barrister and Solicitor licensed by the Law Society of Ontario, also qualified to practise in India.',
        worksFor: { '@id': `${firm.url}/#firm` },
        knowsLanguage: ['en', 'gu', 'hi'],
        memberOf: firm.memberships.map((m) => ({ '@type': 'Organization', name: m })),
        url: firm.url + r.path,
      },
      url: firm.url + r.path,
    },
  ], [r.path])

  const reveal = (delay = 0) => reduce
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay } }

  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} jsonLd={ld} />

      <section className="relative overflow-hidden border-b border-hair" aria-labelledby="atty-name">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_42%_60%_at_78%_20%,rgba(112,44,56,0.08),transparent_70%)]" />
        <div className="wrap relative grid gap-10 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className={portrait ? 'lg:col-span-7' : 'lg:col-span-9'}>
            <motion.p {...reveal(0)} className="m-0 flex items-center gap-4 text-[0.75rem] font-medium uppercase tracking-[0.24em] text-subtle">
              <span aria-hidden="true" className="h-px w-10 bg-burgundy/50" />
              Founder and Principal Attorney
            </motion.p>
            <motion.h1 id="atty-name" {...reveal(0.06)} className="display m-0 mt-7 max-w-[9ch] text-[clamp(3.75rem,10vw,8.25rem)] text-ink">
              {firm.attorney.name}
            </motion.h1>
            <motion.p {...reveal(0.12)} className="m-0 mt-7 max-w-[34ch] font-serif text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.18] tracking-[-0.01em] text-ink/84">
              A steady legal guide for matters that affect your home, family, and future.
            </motion.p>
            <motion.div {...reveal(0.18)} className="mt-10 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <p className="m-0 max-w-[46ch] text-[1.0625rem] leading-relaxed text-subtle">
                  Barrister and Solicitor, Law Society of Ontario. Practising in Brampton in English, Gujarati, and Hindi.
                </p>
                <p className="m-0 mt-4 text-[0.9375rem] text-subtle/90">Vyas Law Professional Corporation</p>
              </div>
              <div className="flex flex-col items-start gap-4 sm:items-end">
                <A to="/consultation" className="btn">Request a consultation <Arrow /></A>
                <A to="/practice-areas" className="group inline-flex items-center gap-2 text-[0.9375rem] text-ink no-underline">
                  <span className="link-draw">Explore practice areas</span>
                  <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </A>
              </div>
            </motion.div>
          </div>

          <motion.div {...reveal(0.16)} className={portrait ? 'lg:col-span-5' : 'lg:col-span-3 lg:pb-2'}>
            {portrait ? (
              <figure className="m-0">
                <div className="relative overflow-hidden bg-stone">
                  <div aria-hidden="true" className="absolute inset-0 border border-ink/10" />
                  <div className="aspect-[4/5]">
                    <SlotImage id="portrait" className="h-full" eager />
                  </div>
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/18 to-transparent" />
                </div>
                <figcaption className="mt-4 flex items-start justify-between gap-6 text-[0.8125rem] text-subtle">
                  <span className="uppercase tracking-[0.16em]">Trupti Vyas</span>
                  <span className="text-right">Brampton, Ontario</span>
                </figcaption>
              </figure>
            ) : (
              <div className="border-t border-burgundy/35 py-6 lg:ml-auto lg:max-w-[18rem]">
                <p className="m-0 font-serif text-[2rem] leading-none text-burgundy/70">“</p>
                <p className="m-0 mt-3 max-w-[18ch] font-serif text-[1.6rem] leading-[1.25] tracking-[-0.01em] text-ink/78">
                  Listen first. Then tailor a strategy to the client.
                </p>
                <p className="m-0 mt-6 text-[0.75rem] uppercase tracking-[0.18em] text-subtle">A personal approach</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16" aria-labelledby="story-h">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-subtle">Her story</p>
            <h2 id="story-h" className="display m-0 mt-5 max-w-[8ch] text-[clamp(2.2rem,4.5vw,4rem)]">Built on care and clarity.</h2>
            <div aria-hidden="true" className="mt-8 h-px w-14 bg-burgundy/50" />
          </Reveal>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal delay={0.06}>
            <div className="max-w-[40rem]">
              <p className="m-0 font-serif text-[clamp(1.55rem,2.6vw,2.2rem)] leading-[1.35] tracking-[-0.01em] text-ink">
                Trupti Vyas is a Barrister and Solicitor licensed by the Law Society of Ontario. She also holds qualifications to practise in India, and she began her career there.
              </p>
              <div aria-hidden="true" className="my-8 h-px w-full bg-hair" />
              <div className="space-y-6 text-[1.0625rem] leading-[1.85] text-ink/82">
                <p className="m-0">In 2000 she started practising at a law firm in Gujarat, working on civil and family matters. Today she practises in real estate, family, immigration, estate planning, business and civil litigation from her office in Brampton.</p>
                <p className="m-0">She describes herself as a proud Indian Canadian who believes in justice for all. Her stated approach is to listen first and then tailor a strategy to the client, with attention to detail, work ethic and dedication, and with the aim of making the process as stress-free as it can be.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-hair bg-stone/45" aria-labelledby="journey-h">
        <div className="wrap py-16 md:py-24">
          <Reveal className="max-w-[42rem]">
            <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-subtle">Professional journey</p>
            <h2 id="journey-h" className="display m-0 mt-5 text-[clamp(2rem,4.2vw,3.6rem)]">Experience across two legal systems.</h2>
          </Reveal>

          <div ref={lineRef} className="relative mt-12 md:mt-16">
            <div aria-hidden="true" className="absolute left-[11px] top-2 bottom-2 w-px bg-ink/12 md:hidden" />
            <motion.div
              aria-hidden="true"
              className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-burgundy/60 md:hidden"
              initial={reduce ? false : { scaleY: 0 }}
              animate={reduce ? undefined : (lineIn ? { scaleY: 1 } : { scaleY: 0 })}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
            <div aria-hidden="true" className="absolute left-0 right-0 top-[2.75rem] hidden h-px bg-ink/12 md:block" />
            <motion.div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[2.75rem] hidden h-px origin-left bg-burgundy/60 md:block"
              initial={reduce ? false : { scaleX: 0 }}
              animate={reduce ? undefined : (lineIn ? { scaleX: 1 } : { scaleX: 0 })}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={reduce ? 0 : i * 0.12} className="relative pl-10 md:pl-0 md:pt-14">
                  <span aria-hidden="true" className="absolute left-0 top-1.5 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-burgundy/40 bg-ivory md:top-[calc(2.75rem-11px)]">
                    <span className="h-[7px] w-[7px] rounded-full bg-burgundy" />
                  </span>
                  <p className="m-0 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-[-0.03em] text-burgundy">{item.year}</p>
                  <p className="m-0 mt-4 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-subtle">{item.place}</p>
                  <h3 className="m-0 mt-5 font-serif text-[1.65rem] leading-tight tracking-[-0.01em] text-ink">{item.title}</h3>
                  <p className="m-0 mt-4 max-w-[34ch] text-[1rem] leading-relaxed text-subtle">{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16" aria-labelledby="cred-h">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-subtle">Credentials &amp; memberships</p>
            <h2 id="cred-h" className="display m-0 mt-5 text-[clamp(2rem,4vw,3.5rem)]">Grounded in professional standing.</h2>
            <p className="m-0 mt-6 max-w-[28ch] text-[1rem] leading-relaxed text-subtle">Clear qualifications, stated plainly.</p>
          </Reveal>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal delay={0.06}>
            <dl className="m-0 border-t border-ink/20">
              {[
                ['Licensed', 'Barrister and Solicitor, Law Society of Ontario.'],
                ['Also qualified', 'India.'],
                ['Practising since', '2000, at a law firm in Gujarat.'],
                ['Memberships', 'Law Society of Ontario, Toronto Lawyers Association, Peel Law Association.'],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-3 border-b border-ink/20 py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 sm:py-7">
                  <dt className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-subtle">{label}</dt>
                  <dd className="m-0 font-serif text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.3] tracking-[-0.01em] text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="on-dark relative overflow-hidden bg-burgundy text-ivory" aria-labelledby="lang-h">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_15%_20%,rgba(247,246,242,0.08),transparent_62%)]" />
        <div className="wrap relative grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-ivory/62">Languages</p>
              <h2 id="lang-h" className="display m-0 mt-5 max-w-[9ch] text-[clamp(2.6rem,5.2vw,4.8rem)] text-ivory">
                You can explain it in the language you think in.
              </h2>
              <div aria-hidden="true" className="mt-8 h-px w-14 bg-ivory/35" />
              <p className="m-0 mt-8 max-w-[30ch] text-[1.0625rem] leading-relaxed text-ivory/78">
                Trupti works in English, Gujarati and Hindi. Say which you prefer when you call or write.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
            <div className="border-t border-ivory/20">
              {[
                { lang: 'en', label: 'English', native: 'English', className: 'font-serif text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.95] tracking-[-0.03em]' },
                { lang: 'gu', label: 'Gujarati', native: 'ગુજરાતી', className: 'lang-gu text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.1]' },
                { lang: 'hi', label: 'Hindi', native: 'हिन्दी', className: 'lang-hi text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.1]' },
              ].map((item, i) => (
                <Reveal key={item.lang} delay={reduce ? 0 : 0.08 + i * 0.08}>
                  <div className="flex items-end justify-between gap-6 border-b border-ivory/20 py-7 md:py-8">
                    <p lang={item.lang} className={`m-0 text-ivory ${item.className}`}>{item.native}</p>
                    <span className="pb-1 text-[0.6875rem] uppercase tracking-[0.18em] text-ivory/48">{item.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={reduce ? 0 : 0.34}>
              <p className="m-0 mt-8 text-[0.9375rem] text-ivory/62">In person, by phone, or by video.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24" aria-labelledby="areas-h">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-subtle">Areas of practice</p>
              <h2 id="areas-h" className="display m-0 mt-5 text-[clamp(2rem,4vw,3.5rem)]">Practical help, across the matters people face most.</h2>
              <p className="m-0 mt-6 max-w-[30ch] text-[1rem] leading-relaxed text-subtle">Six areas of practice, one office in Brampton.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <div className="border-t border-ink/20">
              {areas.map((a, i) => (
                <Reveal key={a.id} delay={reduce ? 0 : i * 0.04}>
                  <A
                    to={areaPath(a.id)}
                    className="group grid gap-3 border-b border-ink/20 py-6 no-underline transition-[padding,background-color] duration-300 hover:bg-stone/50 hover:px-4 focus-visible:bg-stone/50 focus-visible:px-4 md:grid-cols-[3rem_minmax(0,14rem)_minmax(0,1fr)_auto] md:items-start md:gap-6 md:py-7"
                  >
                    <span className="tnum text-[0.8125rem] text-subtle/80 md:pt-2">0{i + 1}</span>
                    <span className="font-serif text-[clamp(1.7rem,2.8vw,2.5rem)] leading-[1.05] tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-burgundy group-focus-visible:text-burgundy">
                      {a.name}
                    </span>
                    <span className="max-w-[34ch] text-[0.9375rem] leading-relaxed text-subtle md:pt-2">{a.short}</span>
                    <span aria-hidden="true" className="hidden text-ink/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-burgundy group-focus-visible:translate-x-1 group-focus-visible:text-burgundy md:inline-flex md:pt-3">
                      <Arrow />
                    </span>
                  </A>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-hair bg-stone/35" aria-labelledby="approach-h">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-subtle">How she works</p>
              <h2 id="approach-h" className="display m-0 mt-5 text-[clamp(2rem,4vw,3.5rem)]">A personal approach, stated plainly.</h2>
              <p className="m-0 mt-6 max-w-[30ch] text-[1rem] leading-relaxed text-subtle">
                The goal is not just an answer, but a process that feels clear and manageable.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
              {approach.map((item, i) => (
                <Reveal key={item.title} delay={reduce ? 0 : i * 0.05}>
                  <div className="border-t border-ink/15 py-7">
                    <p className="m-0 text-[0.6875rem] uppercase tracking-[0.18em] text-burgundy/75">0{i + 1}</p>
                    <h3 className="m-0 mt-4 font-serif text-[1.7rem] leading-tight tracking-[-0.01em] text-ink">{item.title}</h3>
                    <p className="m-0 mt-3 max-w-[28ch] text-[0.9375rem] leading-relaxed text-subtle">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="on-dark relative overflow-hidden bg-ink text-ivory" aria-labelledby="speak-h">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_65%_at_80%_30%,rgba(112,44,56,0.28),transparent_68%)]" />
        <div className="wrap relative grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.22em] text-ivory/55">Next step</p>
              <h2 id="speak-h" className="display m-0 mt-5 max-w-[8ch] text-[clamp(2.8rem,6vw,5.5rem)] text-ivory">Speak with Trupti.</h2>
              <p className="m-0 mt-7 max-w-[38ch] text-[1.125rem] leading-relaxed text-ivory/74">
                Tell us briefly about your matter and the firm can review whether it may be able to assist.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.08}>
              <div className="border-t border-ivory/18 pt-8">
                <A to="/consultation" className="btn btn-light w-full justify-center sm:w-auto">
                  Request a consultation <Arrow />
                </A>
                <a href={`tel:${firm.phoneTel}`} className="group mt-8 inline-flex items-center gap-4 text-ivory/82 no-underline transition-colors hover:text-ivory">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 bg-ivory/[0.03] transition-colors group-hover:border-ivory/40">
                    <Phone size={17} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.6875rem] uppercase tracking-[0.14em] text-ivory/48">Call the office</span>
                    <span className="tnum mt-1 block text-[1.0625rem] text-ivory">{firm.phone}</span>
                  </span>
                </a>
                <p className="m-0 mt-10 max-w-[34ch] text-[0.8125rem] leading-relaxed text-ivory/48">
                  Reaching out does not by itself create a solicitor-client relationship. Confidential information should be shared only after the firm confirms it can assist.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
