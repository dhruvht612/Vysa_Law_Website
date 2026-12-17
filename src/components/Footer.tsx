import { useRef } from 'react'
import { useInView } from 'motion/react'
import { Mail, Phone } from 'lucide-react'
import { A } from '../lib/router'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { areaPath } from '../data/routes'
import { textFields, useText } from '../lib/siteContent'
import { Plate } from './Plate'
import { Arrow, Reveal } from './ui'

// Layout after watermelon footer-13: wide plate, brand row, link columns plus a call-to-action column, bottom bar.
export function Footer() {
  const tagline = useText('firm.tagline', textFields.find((t) => t.key === 'firm.tagline')!.fallback)
  const art = useRef<HTMLDivElement>(null)
  const drawn = useInView(art, { once: true, amount: 0.3 })
  const col = 'm-0 grid list-none gap-2.5 p-0 text-[0.9375rem] text-ivory/75'
  const h = 'mb-5 mt-0 font-serif text-[1.5rem] font-normal leading-none text-ivory'
  const link = 'link-draw no-underline transition-colors duration-200 hover:text-ivory'

  return (
    <footer className="on-dark overflow-hidden bg-ink text-ivory">
      <div ref={art} className="mx-auto max-w-[1440px] px-[var(--gut)] pt-16 md:px-0">
        <Plate kind="court" className={drawn ? '' : 'wait'} />
      </div>

      <div className="wrap">
        <div className="grid gap-x-8 gap-y-12 border-b border-ivory/15 pb-12 pt-14 grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(260px,340px)]">
          <Reveal className="flex flex-col gap-3 col-span-2 md:flex-row md:items-end md:justify-between lg:col-span-4">
            <p className="m-0 font-serif text-[clamp(2.75rem,5vw,4rem)] leading-none tracking-[-0.02em]">Vyas Law</p>
            <p className="m-0 max-w-[42ch] text-balance text-ivory/75 md:text-right">{tagline}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className={h}>Practice areas</h2>
            <ul className={col}>{areas.map((a) => <li key={a.id}><A to={areaPath(a.id)} className={link}>{a.name}</A></li>)}</ul>
          </Reveal>

          <Reveal delay={0.16}>
            <h2 className={h}>The firm</h2>
            <ul className={col}>
              <li><A to="/about" className={link}>About the firm</A></li>
              <li><A to="/attorney/trupti-vyas" className={link}>Trupti Vyas</A></li>
              <li><A to="/insights" className={link}>Insights</A></li>
              <li><A to="/contact" className={link}>Contact</A></li>
            </ul>
          </Reveal>

          <Reveal delay={0.24} className="col-span-2 lg:col-span-1">
            <h2 className={h}>Office</h2>
            <address className="not-italic text-[0.9375rem] leading-relaxed text-ivory/75">
              <a href={firm.mapsUrl} className={link} target="_blank" rel="noopener noreferrer">
                {firm.address.street}<br />{firm.address.city}, {firm.address.region} {firm.address.postal}
              </a>
            </address>
            <p className="mb-0 mt-4 text-[0.9375rem] leading-relaxed text-ivory/75">{firm.hours.weekdays}<br />{firm.hours.weekend}</p>
          </Reveal>

          <Reveal delay={0.32} className="col-span-2 lg:col-span-1">
            <h2 className={h}>Speak with a lawyer</h2>
            <p className="m-0 text-[0.9375rem] text-ivory/75">Tell Vyas Law about your matter in three short steps.</p>
            <A to="/consultation" className="btn btn-light mt-6">Request a consultation <Arrow /></A>
            <ul className={`${col} mt-6`}>
              <li><a href={`tel:${firm.phoneTel}`} className="inline-flex items-center gap-2.5 no-underline hover:text-ivory"><Phone size={15} strokeWidth={1.5} aria-hidden="true" /><span className="tnum link-draw">{firm.phone}</span></a></li>
              <li><a href={`mailto:${firm.email}`} className="inline-flex items-center gap-2.5 no-underline hover:text-ivory"><Mail size={15} strokeWidth={1.5} aria-hidden="true" /><span className="link-draw">{firm.email}</span></a></li>
            </ul>
          </Reveal>
        </div>

        <div className="py-8 text-[0.8125rem] leading-relaxed text-ivory/70">
          <p className="m-0 max-w-[80ch]">This website gives general information, not legal advice. Reading it or sending a message does not make Vyas Law your lawyer until the firm confirms it.</p>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="m-0">&copy; 2026 {firm.legalName}</p>
            <p className="m-0">Member of the {firm.memberships.join(' · ')}</p>
            <p className="m-0 flex flex-wrap gap-x-6 gap-y-2">
              <A to="/privacy" className={link}>Privacy policy</A>
              <A to="/legal-notice" className={link}>Legal notice</A>
              {/* Demo-only shortcut to the staff area. Remove before launch. */}
              <A to="/admin" className={link}>Staff area (demo)</A>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
