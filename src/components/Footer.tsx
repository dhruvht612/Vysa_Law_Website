import { useRef } from 'react'
import { useInView } from 'motion/react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { A } from '../lib/router'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { areaPath } from '../data/routes'
import { textFields, useText } from '../lib/siteContent'
import { Plate } from './Plate'
import { Arrow, Reveal } from './ui'

// Premium architectural footer: the courthouse plate is the signature, with a restrained reveal and a clear closing CTA.
export function Footer() {
  const tagline = useText('firm.tagline', textFields.find((t) => t.key === 'firm.tagline')!.fallback)
  const art = useRef<HTMLDivElement>(null)
  const drawn = useInView(art, { once: true, amount: 0.28 })
  const col = 'm-0 grid list-none gap-3 p-0 text-[0.9375rem] leading-relaxed text-ivory/72'
  const h = 'mb-5 mt-0 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory/58'
  const link = 'link-draw inline-flex items-center gap-2 no-underline text-ivory/78 transition-colors duration-200 hover:text-ivory focus-visible:text-ivory'
  const meta = 'flex items-start gap-3 text-[0.9375rem] leading-relaxed text-ivory/75'

  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-ivory" aria-label="Site footer">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_55%_80%_at_50%_0%,rgba(112,44,56,0.22),transparent_72%)]" />

      <div ref={art} className="relative mx-auto max-w-[1560px] px-[var(--gut)] pt-14 md:pt-20">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-6 text-center text-[0.75rem] font-medium uppercase tracking-[0.28em] text-ivory/42">Vyas Law Professional Corporation</p>
          <div className="relative">
            <Plate kind="court" className={`footer-court ${drawn ? '' : 'wait'}`} />
            <div aria-hidden="true" className="mx-auto mt-[-2px] h-px w-full bg-gradient-to-r from-transparent via-ivory/35 to-transparent" />
          </div>
        </div>
      </div>

      <div className="wrap relative">
        <div className="grid gap-x-10 gap-y-12 border-b border-ivory/14 pb-12 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-y-14 lg:pb-14">
          <Reveal className="lg:col-span-5">
            <p className="m-0 font-serif text-[clamp(3rem,6vw,5rem)] leading-[0.92] tracking-[-0.03em] text-ivory">Vyas Law</p>
            <div aria-hidden="true" className="mt-6 h-px w-16 bg-ivory/35" />
            <p className="mt-6 mb-0 max-w-[24ch] font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.18] tracking-[-0.01em] text-ivory/88">
              {tagline}
            </p>
            <p className="mt-6 mb-0 max-w-[42ch] text-[0.9375rem] leading-relaxed text-ivory/62">
              A Brampton law office serving individuals, families, and businesses across Ontario.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="footer-cta-panel relative overflow-hidden rounded-[2px] border border-ivory/14 bg-ivory/[0.035] p-6 sm:p-8 md:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(112,44,56,0.35),transparent_68%)]" />
              <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-ivory/55">Your next step</p>
              <h2 className="mt-4 mb-0 max-w-[18ch] font-serif text-[clamp(1.9rem,3.4vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.02em] text-ivory">
                Your next step starts with a conversation.
              </h2>
              <p className="mt-5 mb-0 max-w-[46ch] text-[1rem] leading-relaxed text-ivory/72">
                Tell us a little about your situation. We&apos;ll help you understand what comes next.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-4">
                <A to="/consultation" className="btn btn-light w-full justify-center sm:w-auto">
                  Request a consultation <Arrow />
                </A>
                <a href={`tel:${firm.phoneTel}`} className="group inline-flex items-center gap-3 text-[0.9375rem] text-ivory/82 no-underline transition-colors hover:text-ivory">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/18 bg-ivory/[0.03] transition-colors group-hover:border-ivory/35">
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.6875rem] uppercase tracking-[0.14em] text-ivory/48">Call the office</span>
                    <span className="tnum link-draw mt-0.5 block text-ivory/88">{firm.phone}</span>
                  </span>
                </a>
                <a href={`mailto:${firm.email}`} className="group inline-flex items-center gap-3 text-[0.9375rem] text-ivory/82 no-underline transition-colors hover:text-ivory">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/18 bg-ivory/[0.03] transition-colors group-hover:border-ivory/35">
                    <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.6875rem] uppercase tracking-[0.14em] text-ivory/48">Email</span>
                    <span className="link-draw mt-0.5 block truncate text-ivory/88">{firm.email}</span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-10 lg:col-span-12 lg:grid-cols-4 lg:gap-x-12">
            <Reveal delay={0.1}>
              <nav aria-label="Practice areas">
                <h2 className={h}>Practice areas</h2>
                <ul className={col}>
                  {areas.map((a) => (
                    <li key={a.id}>
                      <A to={areaPath(a.id)} className={link}>{a.name}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>

            <Reveal delay={0.16}>
              <nav aria-label="The firm">
                <h2 className={h}>The firm</h2>
                <ul className={col}>
                  <li><A to="/about" className={link}>About the firm</A></li>
                  <li><A to="/attorney/trupti-vyas" className={link}>Trupti Vyas</A></li>
                  <li><A to="/insights" className={link}>Insights</A></li>
                  <li><A to="/contact" className={link}>Contact</A></li>
                </ul>
              </nav>
            </Reveal>

            <Reveal delay={0.22}>
              <h2 className={h}>The office</h2>
              <ul className="m-0 grid list-none gap-5 p-0">
                <li className={meta}>
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none text-ivory/45" />
                  <address className="not-italic">
                    <a href={firm.mapsUrl} className="link-draw text-ivory/78 no-underline transition-colors hover:text-ivory" target="_blank" rel="noopener noreferrer">
                      {firm.address.street}<br />{firm.address.city}, {firm.address.region} {firm.address.postal}
                    </a>
                    <a href={firm.mapsUrl} className="mt-2 inline-flex items-center gap-2 text-[0.8125rem] text-ivory/52 no-underline transition-colors hover:text-ivory/82" target="_blank" rel="noopener noreferrer">
                      <span className="link-draw">Get directions</span>
                      <Arrow className="h-3.5 w-3.5" />
                    </a>
                  </address>
                </li>
                <li className={meta}>
                  <Clock size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 flex-none text-ivory/45" />
                  <p className="m-0">
                    <span className="block">{firm.hours.weekdays}</span>
                    <span className="mt-1 block text-ivory/60">{firm.hours.weekend}</span>
                  </p>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.28}>
              <h2 className={h}>Get in touch</h2>
              <ul className="m-0 grid list-none gap-4 p-0">
                <li>
                  <a href={`tel:${firm.phoneTel}`} className="group flex items-start gap-3 text-ivory/78 no-underline transition-colors hover:text-ivory">
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" className="mt-1 flex-none text-ivory/45 transition-colors group-hover:text-ivory/70" />
                    <span>
                      <span className="block text-[0.6875rem] uppercase tracking-[0.14em] text-ivory/46">Telephone</span>
                      <span className="tnum link-draw mt-1 block text-[0.9375rem] text-ivory/84">{firm.phone}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${firm.email}`} className="group flex items-start gap-3 text-ivory/78 no-underline transition-colors hover:text-ivory">
                    <Mail size={16} strokeWidth={1.5} aria-hidden="true" className="mt-1 flex-none text-ivory/45 transition-colors group-hover:text-ivory/70" />
                    <span className="min-w-0">
                      <span className="block text-[0.6875rem] uppercase tracking-[0.14em] text-ivory/46">Email</span>
                      <span className="link-draw mt-1 block break-words text-[0.9375rem] text-ivory/84">{firm.email}</span>
                    </span>
                  </a>
                </li>
                <li className="pt-2">
                  <A to="/consultation" className="group inline-flex items-center gap-2 text-[0.9375rem] text-ivory/78 no-underline transition-colors hover:text-ivory">
                    <span className="link-draw">Request a consultation</span>
                    <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </A>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="py-7 md:py-8">
          <p className="m-0 max-w-[78ch] text-[0.8125rem] leading-relaxed text-ivory/52">
            This website gives general information, not legal advice. Reading it or sending a message does not make Vyas Law your lawyer until the firm confirms it.
          </p>
          <div aria-hidden="true" className="mt-6 h-px w-full bg-ivory/10" />
          <div className="mt-6 flex flex-col gap-y-4 gap-x-8 text-[0.8125rem] leading-relaxed text-ivory/58 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1.5">
              <p className="m-0 text-ivory/68">&copy; 2026 {firm.legalName}</p>
              <p className="m-0">Member of the {firm.memberships.join(' \u00B7 ')}</p>
            </div>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 lg:justify-end">
              <A to="/privacy" className="link-draw text-ivory/62 no-underline transition-colors hover:text-ivory">Privacy policy</A>
              <A to="/legal-notice" className="link-draw text-ivory/62 no-underline transition-colors hover:text-ivory">Legal notice</A>
              {/* Demo-only shortcut to the staff area. Remove before launch. */}
              <A to="/admin" className="link-draw text-ivory/62 no-underline transition-colors hover:text-ivory">Staff area (demo)</A>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
