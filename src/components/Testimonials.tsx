import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials, type Testimonial } from '../data/testimonials'
import { Reveal } from './ui'

/**
 * Client words after Watermelon testimonials-1: a row of quotes that snaps one at a time, with previous and next.
 * Renders nothing until src/data/testimonials.ts holds a quote with a recorded consent date.
 */
export function Testimonials({ items = testimonials }: { items?: Testimonial[] }) {
  const shown = items.filter((t) => t.consentOn && t.quote.trim())
  const row = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const [edge, setEdge] = useState({ start: true, end: true })
  const measure = useCallback(() => {
    const el = row.current
    if (el) setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])
  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure, shown.length])
  if (shown.length === 0) return null

  const step = (dir: 1 | -1) => {
    const el = row.current
    const item = el?.firstElementChild as HTMLElement | null
    if (el && item) el.scrollBy({ left: dir * (item.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')), behavior: reduce ? 'auto' : 'smooth' })
  }
  const nav = 'grid h-11 w-11 cursor-pointer place-content-center border border-ink bg-transparent text-ink transition-colors duration-300 hover:bg-ink hover:text-ivory disabled:cursor-default disabled:border-hair disabled:bg-transparent disabled:text-subtle'

  return (
    <section aria-labelledby="words-h" className="border-t border-hair">
      <div className="wrap py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><h2 id="words-h" className="display m-0 text-[clamp(2.25rem,4.6vw,4rem)]">In clients’ own words.</h2></Reveal>
          {!(edge.start && edge.end) && (
            <div className="flex gap-2">
              <button type="button" className={nav} onClick={() => step(-1)} disabled={edge.start} aria-label="Previous testimonial"><ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" /></button>
              <button type="button" className={nav} onClick={() => step(1)} disabled={edge.end} aria-label="Next testimonial"><ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" /></button>
            </div>
          )}
        </div>
        <ul ref={row} onScroll={measure} tabIndex={0} aria-label="Testimonials. Scroll sideways for more."
          className="snap-row m-0 mt-12 flex list-none gap-10 overflow-x-auto p-0">
          {shown.map((t, i) => (
            <li key={i} className="w-[min(100%,26rem)] flex-none md:w-[calc((100%-5rem)/3)]">
              <figure className="m-0 flex h-full flex-col justify-between border-t border-ink pt-6">
                <blockquote className="m-0 font-serif text-[clamp(1.5rem,2.2vw,1.875rem)] leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-8 text-[0.9375rem]">
                  {t.name && <span className="block font-medium">{t.name}</span>}
                  <span className="text-subtle">{t.context ?? 'Client of Vyas Law'}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-10 max-w-[60ch] text-[0.875rem] text-subtle">Published with each client’s written permission. Every matter is different, and no past result promises a similar outcome.</p>
      </div>
    </section>
  )
}
