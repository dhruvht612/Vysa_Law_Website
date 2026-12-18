import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'
import { A } from '../lib/router'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { areaPath } from '../data/routes'
import { Arrow } from './ui'

const links = [
  { to: '/about', label: 'The firm' },
  { to: '/attorney/trupti-vyas', label: 'Trupti Vyas' },
  { to: '/resources', label: 'Resources' },
  { to: '/insights', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const { pathname } = useLocation()
  const [panel, setPanel] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setPanel(false); setMobile(false) }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 140 && y > lastY.current + 4 && !panel)
      if (y < lastY.current - 4 || y < 140) setHidden(false)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [panel])

  useEffect(() => {
    if (!panel) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPanel(false); triggerRef.current?.focus() } }
    const onDown = (e: MouseEvent) => { if (!panelRef.current?.contains(e.target as Node)) setPanel(false) }
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown) }
  }, [panel])

  useEffect(() => {
    if (!mobile) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobile(false)
      if (e.key === 'Tab' && overlayRef.current) {
        const f = overlayRef.current.querySelectorAll<HTMLElement>('a[href],button')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  }, [mobile])

  const cur = (to: string) => (pathname === to || (to !== '/' && pathname.startsWith(to + '/')) ? 'page' : undefined)
  const inAreas = pathname.startsWith('/practice-areas')

  return (
    <>
      <header ref={panelRef} className={`sticky top-0 z-40 border-b border-hair bg-ivory transition-transform duration-500 ease-[var(--ease-out)] ${hidden ? '-translate-y-full' : ''}`}>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
          <A to="/" className="flex items-baseline gap-3 whitespace-nowrap no-underline">
            <span className="font-serif text-[1.75rem] leading-none tracking-[-0.02em] sm:text-[2rem]">Vyas Law</span>
            <span className="hidden text-[0.8125rem] text-subtle sm:inline">Brampton, Ontario</span>
          </A>

          <nav aria-label="Main" className="hidden items-center gap-8 whitespace-nowrap text-[0.9375rem] xl:flex">
            <button ref={triggerRef} type="button" aria-expanded={panel} aria-controls="areas-panel" onClick={() => setPanel((v) => !v)} aria-current={inAreas ? 'page' : undefined}
              className={`link-draw flex cursor-pointer items-center gap-1 bg-transparent p-0 text-inherit ${inAreas ? '!bg-[length:100%_1px]' : ''}`}>
              Practice areas <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-300 ${panel ? 'rotate-180' : ''}`} />
            </button>
            {links.map((l) => (
              <A key={l.to} to={l.to} aria-current={cur(l.to)} className={`link-draw no-underline ${cur(l.to) ? '!bg-[length:100%_1px]' : ''}`}>{l.label}</A>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href={`tel:${firm.phoneTel}`} className="tnum hidden items-center gap-2 text-[0.9375rem] no-underline 2xl:flex"><Phone size={16} strokeWidth={1.5} aria-hidden="true" />{firm.phone}</a>
            <A to="/consultation" className="btn max-sm:!hidden !min-h-11 !px-5">Book a consultation</A>
            <button type="button" className="flex min-h-11 cursor-pointer items-center gap-2 border border-ink bg-transparent px-3 text-[0.9375rem] sm:px-4 xl:hidden" aria-haspopup="dialog" aria-expanded={mobile} onClick={() => setMobile(true)}>
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />Menu
            </button>
          </div>
        </div>

        {/* Mega panel after Watermelon navigation-7: an introduction, the six areas, and one featured tool. */}
        <div id="areas-panel" hidden={!panel} className="absolute inset-x-0 top-full hidden border-b border-hair bg-ivory xl:block" style={{ display: panel ? undefined : 'none' }}>
          <div className="wrap drop grid grid-cols-12 gap-x-10 py-10">
            <div className="col-span-3 flex flex-col">
              <p className="m-0 text-[0.875rem] text-subtle">Practice areas</p>
              <p className="m-0 mt-3 font-serif text-[2rem] leading-[1.05] tracking-[-0.01em]">Six areas of law, one office.</p>
              <p className="mb-0 mt-3 max-w-[30ch] text-[0.9375rem] text-subtle">If your matter spans more than one, say so when you call.</p>
              <div className="mt-auto grid gap-3 pt-8">
                <A to="/consultation" className="btn !min-h-11 justify-between !px-5">Book a consultation <Arrow /></A>
                <a href={`tel:${firm.phoneTel}`} className="tnum link-draw self-start text-[0.9375rem] no-underline">Or call {firm.phone}</a>
              </div>
            </div>
            <ul className="col-span-6 m-0 grid list-none grid-cols-2 content-start gap-x-8 border-l border-hair p-0 pl-10">
              {areas.map((a) => (
                <li key={a.id}>
                  <A to={areaPath(a.id)} aria-current={cur(areaPath(a.id))} className="group block border-t border-hair py-4 no-underline transition-colors duration-300 hover:border-burgundy aria-[current=page]:border-burgundy">
                    <span className="flex items-center justify-between gap-4 font-serif text-[1.5rem] leading-tight">{a.name}<Arrow className="flex-none -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" /></span>
                    <span className="mt-1 block text-[0.875rem] text-subtle">{a.short}</span>
                  </A>
                </li>
              ))}
            </ul>
            <div className="col-span-3 flex flex-col border-l border-hair pl-10">
              <p className="m-0 text-[0.875rem] text-subtle">Tools and guides</p>
              <A to="/resources/closing-costs" className="group mt-4 block border border-ink p-5 no-underline transition-colors duration-300 hover:border-burgundy hover:bg-burgundy hover:text-ivory focus-visible:border-burgundy focus-visible:bg-burgundy focus-visible:text-ivory">
                <span className="block text-[0.8125rem] opacity-75">Real estate · Tool</span>
                <span className="mt-2 block font-serif text-[1.5rem] leading-tight">Land transfer tax and closing costs</span>
                <span className="mt-5 flex items-center gap-2 text-[0.9375rem]">Work it out <Arrow className="transition-transform duration-300 group-hover:translate-x-1" /></span>
              </A>
              <A to="/resources" className="link mt-6 self-start text-[0.9375rem] no-underline">Checklists, guides and answers</A>
              <A to="/practice-areas" className="link mt-3 self-start text-[0.9375rem] no-underline">All practice areas</A>
              <p className="mb-0 mt-auto pt-6 text-[0.875rem] text-subtle">{firm.hours.weekdays}. {firm.hours.weekend}.</p>
            </div>
          </div>
        </div>
      </header>

      {mobile && (
        <div ref={overlayRef} role="dialog" aria-modal="true" aria-label="Menu" className="on-dark fixed inset-0 z-50 flex flex-col overflow-y-auto bg-burgundy text-ivory page-in">
          <div className="wrap flex h-[4.5rem] flex-none items-center justify-between">
            <span className="font-serif text-[2rem] leading-none">Vyas Law</span>
            <button ref={closeRef} type="button" onClick={() => setMobile(false)} className="flex min-h-11 cursor-pointer items-center gap-2 border border-ivory/60 bg-transparent px-4 text-[0.9375rem] text-ivory">
              <X size={18} strokeWidth={1.5} aria-hidden="true" />Close
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex-1 pb-8 pt-4">
            <ul className="m-0 list-none p-0">
              {[{ to: '/', label: 'Home' }, { to: '/about', label: 'The firm' }, { to: '/attorney/trupti-vyas', label: 'Trupti Vyas' }, { to: '/resources', label: 'Resources' }, { to: '/insights', label: 'Insights' }, { to: '/contact', label: 'Contact' }].map((l, i) => (
                <li key={l.to} className="rise border-t border-ivory/25" style={{ ['--d' as string]: i }}>
                  <A to={l.to} className="block py-3 font-serif text-[2.5rem] leading-none no-underline">{l.label}</A>
                </li>
              ))}
              <li className="rise border-t border-ivory/25" style={{ ['--d' as string]: 5 }}>
                <A to="/practice-areas" className="block pb-2 pt-3 font-serif text-[2.5rem] leading-none no-underline">Practice areas</A>
                <ul className="m-0 mb-4 grid list-none grid-cols-2 gap-x-4 p-0">
                  {areas.map((a) => (
                    <li key={a.id}><A to={areaPath(a.id)} className="block py-2 text-[0.9375rem] no-underline">{a.name}</A></li>
                  ))}
                </ul>
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3 border-t border-ivory/25 pt-6">
              <A to="/consultation" className="btn btn-light justify-between">Book a consultation <Arrow /></A>
              <a href={`tel:${firm.phoneTel}`} className="btn btn-line-light tnum justify-between">Call {firm.phone} <Phone size={18} strokeWidth={1.5} aria-hidden="true" /></a>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
