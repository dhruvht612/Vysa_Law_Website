import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Plus } from 'lucide-react'

export const Arrow = ({ className = '' }: { className?: string }) => <ArrowRight className={className} size={18} strokeWidth={1.5} aria-hidden="true" />

/** One restrained entrance for blocks below the fold: rises once, never replays. Content is visible without IntersectionObserver. */
export function Reveal({ children, className = '', delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'li' }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (seen || !ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [seen])
  const M = motion[as] as typeof motion.div
  if (reduce) return <div className={className}>{children}</div>
  return (
    <M ref={ref} className={className} initial={{ opacity: 0, y: 28 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}>
      {children}
    </M>
  )
}

export function Accordion({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  const line = dark ? 'border-ivory/25' : 'border-hair'
  return (
    <div className={`border-t ${line}`}>
      {items.map(([q, a], i) => {
        const isOpen = open === i
        return (
          <div key={q} className={`border-b ${line}`}>
            <h3 className="m-0">
              <button
                type="button"
                id={`acc-b-${i}-${q.length}`}
                aria-expanded={isOpen}
                aria-controls={`acc-p-${i}-${q.length}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full cursor-pointer items-start justify-between gap-6 bg-transparent py-6 text-left text-inherit"
              >
                <span className="font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1] tracking-[-0.01em] transition-transform duration-300 group-hover:translate-x-1">{q}</span>
                <Plus aria-hidden="true" size={26} strokeWidth={1.25} className={`mt-1 flex-none transition-transform duration-500 ease-[var(--ease-out)] ${isOpen ? 'rotate-[135deg]' : ''}`} />
              </button>
            </h3>
            <div id={`acc-p-${i}-${q.length}`} role="region" aria-labelledby={`acc-b-${i}-${q.length}`} className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)]" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
              <div className="overflow-hidden" {...(isOpen ? {} : { inert: true })}>
                <p className={`m-0 max-w-[60ch] pb-7 ${dark ? 'text-ivory/85' : 'text-subtle'}`}>{a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Checklist({ id, items }: { id: string; items: string[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map((t, i) => (
        <li key={t} className="border-t border-ink/20 last:border-b">
          <label className="flex cursor-pointer items-start gap-4 py-4 text-[1.0625rem] leading-snug md:text-lg">
            <input type="checkbox" className="tick" id={`${id}-${i}`} />
            <span>{t}</span>
          </label>
        </li>
      ))}
    </ul>
  )
}
