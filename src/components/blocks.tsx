import type { ReactNode } from 'react'
import { A } from '../lib/router'
import { firm } from '../data/firm'
import { Arrow } from './ui'

export function PageHead({ title, children, crumbs }: { title: ReactNode; children?: ReactNode; crumbs?: { to?: string; label: string }[] }) {
  return (
    <section className="wrap pb-12 pt-10 md:pb-20 md:pt-16">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-8 text-[0.9375rem] text-subtle">
          <ol className="m-0 flex list-none flex-wrap gap-x-2 p-0">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex gap-2">
                {c.to ? <A to={c.to} className="link-draw no-underline">{c.label}</A> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <h1 className="display m-0 max-w-[16ch] text-[clamp(2.75rem,7vw,6rem)]">{title}</h1>
      {children && <div className="mt-8 md:mt-10">{children}</div>}
    </section>
  )
}

/** Burgundy field holding one section drawing. */
export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`on-dark bg-burgundy p-6 text-ivory md:p-10 ${className}`}>{children}</div>
}

export function SplitSection({ title, children, tone = 'ivory', id }: { title: ReactNode; children: ReactNode; tone?: 'ivory' | 'stone'; id?: string }) {
  return (
    <section aria-labelledby={id} className={tone === 'stone' ? 'bg-stone' : ''}>
      <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:gap-10 md:py-24">
        <h2 id={id} className="display m-0 text-[clamp(2rem,4vw,3.25rem)] md:col-span-4 md:sticky md:top-28 md:self-start">{title}</h2>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  )
}

export function CtaBand({ heading, sub }: { heading: ReactNode; sub?: string }) {
  return (
    <section className="on-dark bg-burgundy text-ivory" aria-label="Contact">
      <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:items-end md:py-24">
        <div className="md:col-span-7">
          <h2 className="display m-0 text-[clamp(2.5rem,5.4vw,4.75rem)]">{heading}</h2>
          {sub && <p className="mt-6 max-w-[44ch] text-ivory/85">{sub}</p>}
        </div>
        <div className="flex flex-col gap-4 md:col-span-5 md:items-end">
          <a href={`tel:${firm.phoneTel}`} className="tnum font-serif text-[clamp(2.5rem,5vw,4rem)] leading-none no-underline link-draw">{firm.phone}</a>
          <p className="m-0 text-ivory/80 md:text-right">{firm.hours.weekdays}.<br />{firm.hours.weekend}.</p>
          <A to="/consultation" className="btn btn-light mt-2">Book a consultation <Arrow /></A>
        </div>
      </div>
    </section>
  )
}

export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="m-0 border-t border-ink/25">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 border-b border-ink/25 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <dt className="text-[0.9375rem] text-subtle">{k}</dt>
          <dd className="m-0 text-[1.0625rem]">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Languages({ dark = false }: { dark?: boolean }) {
  const row = `border-t ${dark ? 'border-ivory/25' : 'border-ink/25'} py-2`
  return (
    <ul className="m-0 list-none p-0">
      <li lang="en" className={`${row} font-serif text-[clamp(3rem,6vw,5rem)] leading-[1.1]`}>English</li>
      <li lang="gu" className={`${row} lang-gu text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.3]`}>ગુજરાતી</li>
      <li lang="hi" className={`${row} lang-hi border-b text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.3] ${dark ? 'border-b-ivory/25' : 'border-b-ink/25'}`}>हिन्दी</li>
    </ul>
  )
}
