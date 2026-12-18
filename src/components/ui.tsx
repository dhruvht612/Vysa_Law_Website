import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Plus, Printer } from 'lucide-react'
import { firm } from '../data/firm'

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

const checklistKey = (id: string) => `vyas-checklist-${id}`

/** Prints only `el`: CSS in index.css hides everything else while body has .printing. */
function printOnly(el: HTMLElement) {
  el.classList.add('print-only'); document.body.classList.add('printing')
  const end = () => { el.classList.remove('print-only'); document.body.classList.remove('printing'); window.removeEventListener('afterprint', end) }
  window.addEventListener('afterprint', end)
  window.print()
}

/** Ticks are kept on this device only (localStorage), by position. ponytail: reordering `items` shifts saved ticks; key by text if lists get edited often. */
export function Checklist({ id, items, title }: { id: string; items: string[]; title?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState<boolean[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(checklistKey(id)) ?? '[]')
      return items.map((_, i) => Array.isArray(saved) && saved[i] === true)
    } catch { return items.map(() => false) }
  })
  const save = (next: boolean[]) => {
    setDone(next)
    try { localStorage.setItem(checklistKey(id), JSON.stringify(next)) } catch { /* storage blocked: ticks last for this visit */ }
  }
  const count = done.filter(Boolean).length
  return (
    <div ref={ref}>
      {title && <p className="m-0 mb-4 hidden font-serif text-[1.75rem] print:block">{title}</p>}
      <ul className="m-0 list-none p-0">
        {items.map((t, i) => (
          <li key={t} className="border-t border-ink/20 last:border-b">
            <label className="flex cursor-pointer items-start gap-4 py-4 text-[1.0625rem] leading-snug md:text-lg">
              <input type="checkbox" className="tick" id={`${id}-${i}`} checked={done[i]} onChange={() => save(done.map((d, j) => (j === i ? !d : d)))} />
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="no-print mt-5">
        <div className="h-px bg-hair" aria-hidden="true"><div className="h-px origin-left bg-burgundy transition-transform duration-500" style={{ transform: `scaleX(${count / items.length})` }} /></div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[0.9375rem]">
          <p className="m-0 text-subtle" aria-live="polite">{count} of {items.length} ready</p>
          <div className="flex gap-6">
            {count > 0 && <button type="button" onClick={() => save(items.map(() => false))} className="link cursor-pointer bg-transparent p-0">Clear ticks</button>}
            <button type="button" onClick={() => ref.current && printOnly(ref.current)} className="link inline-flex cursor-pointer items-center gap-2 bg-transparent p-0"><Printer size={16} strokeWidth={1.5} aria-hidden="true" />Print this list</button>
          </div>
        </div>
      </div>
      <p className="m-0 mt-6 hidden text-[0.875rem] print:block">{firm.name} · {firm.phone} · {firm.url.replace('https://', '')}</p>
    </div>
  )
}

/** A general process as a step-through timeline. Side panel from md up; the open step's text sits inline below that. */
export function ProcessSteps({ steps, label }: { steps: [string, string][]; label: string }) {
  const [at, setAt] = useState(0)
  const nav = (
    <div className="mt-6 flex gap-6 text-[0.9375rem]">
      <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)} className="link cursor-pointer bg-transparent p-0 disabled:invisible">Previous step</button>
      <button type="button" disabled={at === steps.length - 1} onClick={() => setAt(at + 1)} className="link cursor-pointer bg-transparent p-0 text-burgundy disabled:invisible">Next step</button>
    </div>
  )
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <ol className="m-0 list-none border-t border-ink/25 p-0" aria-label={label}>
        {steps.map(([t, d], i) => (
          <li key={t} className="border-b border-ink/25">
            <button type="button" aria-current={i === at ? 'step' : undefined} onClick={() => setAt(i)} className={`flex w-full cursor-pointer items-baseline gap-4 bg-transparent py-4 text-left transition-colors duration-200 ${i === at ? 'text-burgundy' : 'text-inherit hover:text-burgundy'}`}>
              <span className="tnum w-6 flex-none text-[0.875rem] opacity-70">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-serif text-[1.5rem] leading-tight">{t}</span>
            </button>
            {i === at && <div className="pb-5 pl-10 md:hidden"><p className="m-0 max-w-[52ch]">{d}</p>{nav}</div>}
          </li>
        ))}
      </ol>
      <div className="hidden md:block md:pt-2" aria-live="polite">
        <p className="m-0 text-[0.875rem] text-subtle">Step {at + 1} of {steps.length}</p>
        <h3 className="m-0 mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-tight">{steps[at][0]}</h3>
        <p className="m-0 mt-4 max-w-[52ch]">{steps[at][1]}</p>
        {nav}
      </div>
    </div>
  )
}
