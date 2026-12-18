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

const nextSteps: [string, string][] = [
  ['Tell us briefly', 'A few sentences about what is going on, by phone or through the consultation form.'],
  ['Hear back', 'The firm replies during office hours and tells you whether it can help.'],
  ['Meet', 'In person in Brampton, by phone or by video, in English, Gujarati or Hindi.'],
]

/**
 * The consultation call to action at the end of most pages, after Watermelon cta-4: the ask on the left, and a sheet
 * of what happens next that rises into view when the section is hovered or focused.
 */
export function CtaBand({ heading, sub }: { heading: ReactNode; sub?: string }) {
  return (
    <section className="group/cta on-dark overflow-hidden bg-burgundy text-ivory" aria-label="Contact">
      <div className="wrap grid gap-12 pt-16 md:grid-cols-12 md:gap-10 md:pt-24">
        <div className="md:col-span-6 md:pb-24">
          <h2 className="display m-0 text-[clamp(2.5rem,5.4vw,4.75rem)]">{heading}</h2>
          {sub && <p className="mb-0 mt-6 max-w-[44ch] text-ivory/85">{sub}</p>}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <A to="/consultation" className="btn btn-light">Book a consultation <Arrow /></A>
            <a href={`tel:${firm.phoneTel}`} className="tnum link-draw font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-none no-underline">{firm.phone}</a>
          </div>
          <p className="mb-0 mt-5 text-[0.9375rem] text-ivory/80">{firm.hours.weekdays}. {firm.hours.weekend}.</p>
        </div>
        <div className="self-end md:col-span-6 lg:col-span-5 lg:col-start-8">
          <div className="translate-y-8 bg-ivory px-6 pb-14 pt-7 text-ink transition-transform duration-700 ease-[var(--ease-out)] group-focus-within/cta:translate-y-2 group-hover/cta:translate-y-2 md:px-9 md:pt-9">
            <p className="m-0 text-[0.875rem] text-subtle">What happens next</p>
            <ol className="m-0 mt-4 list-none p-0">
              {nextSteps.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-ink/20 py-4">
                  <span aria-hidden="true" className="font-serif text-[1.75rem] leading-none text-burgundy">{i + 1}</span>
                  <span><span className="block font-serif text-[1.5rem] leading-tight">{t}</span><span className="mt-1 block text-[0.9375rem] text-subtle">{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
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
