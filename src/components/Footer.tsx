import { A } from '../lib/router'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { areaPath } from '../data/routes'
import { textFields, useText } from '../lib/siteContent'

export function Footer() {
  const tagline = useText('firm.tagline', textFields.find((t) => t.key === 'firm.tagline')!.fallback)
  const col = 'm-0 grid list-none gap-2 p-0 text-[0.9375rem]'
  const h = 'mb-4 mt-0 font-sans text-[0.8125rem] font-medium text-ivory/70'
  return (
    <footer className="on-dark bg-ink text-ivory">
      <div className="wrap grid gap-12 pb-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="m-0 font-serif text-[2.75rem] leading-none">Vyas Law</p>
          <p className="mt-4 max-w-[24ch] text-ivory/80">{tagline}</p>
        </div>
        <div className="md:col-span-3">
          <h2 className={h}>Practice areas</h2>
          <ul className={col}>{areas.map((a) => <li key={a.id}><A to={areaPath(a.id)} className="link-draw no-underline">{a.name}</A></li>)}</ul>
        </div>
        <div className="md:col-span-2">
          <h2 className={h}>The firm</h2>
          <ul className={col}>
            <li><A to="/about" className="link-draw no-underline">About the firm</A></li>
            <li><A to="/attorney/trupti-vyas" className="link-draw no-underline">Trupti Vyas</A></li>
            <li><A to="/insights" className="link-draw no-underline">Insights</A></li>
            <li><A to="/contact" className="link-draw no-underline">Contact</A></li>
            <li><A to="/consultation" className="link-draw no-underline">Book a consultation</A></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className={h}>Office</h2>
          <address className="not-italic text-[0.9375rem] leading-relaxed text-ivory/90">
            {firm.address.street}<br />{firm.address.city}, {firm.address.region} {firm.address.postal}
          </address>
          <ul className={`${col} mt-4`}>
            <li><a href={`tel:${firm.phoneTel}`} className="tnum link-draw no-underline">{firm.phone}</a></li>
            <li><a href={`mailto:${firm.email}`} className="link-draw no-underline">{firm.email}</a></li>
            <li className="text-ivory/80">{firm.hours.weekdays}<br />{firm.hours.weekend}</li>
          </ul>
        </div>
      </div>
      <div className="wrap border-t border-ivory/20 py-8 text-[0.8125rem] leading-relaxed text-ivory/70">
        <p className="m-0 max-w-[80ch]">{firm.legalName}. Member of the {firm.memberships.join(', ')}. This website gives general information, not legal advice. Reading it or sending a message does not make Vyas Law your lawyer until the firm confirms it.</p>
        <p className="mb-0 mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <span>&copy; 2026 {firm.legalName}</span>
          <A to="/privacy" className="link-draw no-underline">Privacy policy</A>
          <A to="/legal-notice" className="link-draw no-underline">Legal notice</A>
          {/* Demo-only shortcut to the staff area. Remove before launch. */}
          <A to="/admin" className="link-draw no-underline">Staff area (demo)</A>
        </p>
      </div>
    </footer>
  )
}
