import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useForm, type FieldPath } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Briefcase, Check, CircleHelp, Clock3, Gavel, Globe, HeartHandshake, Home as HomeIcon, Mail, Phone, ScrollText, ShieldCheck } from 'lucide-react'
import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { routes } from '../data/routes'
import { track } from '../lib/analytics'
import { meetingLabel, timeLabel, today } from '../data/consultation'

const areaIds = [...areas.map((a) => a.id), 'not-sure'] as unknown as [string, ...string[]]

const schema = z.object({
  area: z.enum(areaIds, { message: 'Choose the closest match, or Not sure yet.' }),
  urgency: z.enum(['deadline', 'month', 'none'], { message: 'Choose one option.' }),
  summary: z.string().trim().min(10, 'Please write a sentence or two about what is going on.').max(1500, 'Please keep this under 1,500 characters.'),
  deadline: z.string().trim().max(120, 'Please keep this short.'),
  language: z.enum(['English', 'Gujarati', 'Hindi']),
  meeting: z.enum(['any', 'office', 'phone', 'video']),
  preferredDate: z.string().refine((v) => v === '' || (/^\d{4}-\d{2}-\d{2}$/.test(v) && v >= today()), 'Choose today or a later date, or leave it blank.'),
  preferredTime: z.enum(['any', 'morning', 'afternoon']),
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  phone: z.string().trim().refine((v) => v === '' || v.replace(/\D/g, '').length >= 10, 'Enter a phone number with its area code.'),
  email: z.string().trim().refine((v) => v === '' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), 'Enter a valid email address.'),
  contactMethod: z.enum(['phone', 'email']),
  consent: z.boolean().refine((v) => v === true, 'Please confirm before sending.'),
  website: z.string().max(0),
})
type Values = z.infer<typeof schema>

const urgencyOptions = [
  { value: 'deadline', label: 'There is a date in the next two weeks.' },
  { value: 'month', label: 'Within the next month.' },
  { value: 'none', label: 'No fixed date.' },
] as const

const steps: { n: string; title: string; fields: FieldPath<Values>[] }[] = [
  { n: '01', title: 'The matter', fields: ['area', 'urgency', 'summary'] },
  { n: '02', title: 'Your details', fields: ['name', 'phone', 'email', 'contactMethod', 'language', 'meeting', 'preferredDate', 'preferredTime', 'deadline', 'consent'] },
  { n: '03', title: 'Review & send', fields: [] },
]

const areaMeta: Record<string, { icon: typeof HomeIcon; hint: string }> = {
  'real-estate-law': { icon: HomeIcon, hint: 'Buying, selling, refinancing, or closing.' },
  'family-law': { icon: HeartHandshake, hint: 'Separation, parenting, support, or agreements.' },
  'civil-litigation': { icon: Gavel, hint: 'A dispute, debt, or court matter.' },
  'business-law': { icon: Briefcase, hint: 'Starting, buying, selling, or contracts.' },
  'wills-and-estates': { icon: ScrollText, hint: 'A will, power of attorney, or estate.' },
  'immigration-law': { icon: Globe, hint: 'Status, applications, or family sponsorship.' },
  'not-sure': { icon: CircleHelp, hint: "Choose this and we'll help sort it out." },
}

const empty: Values = { area: undefined as never, urgency: undefined as never, summary: '', deadline: '', language: 'English', meeting: 'any', preferredDate: '', preferredTime: 'any', name: '', phone: '', email: '', contactMethod: 'phone', consent: false, website: '' }
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT
const BOOKING = /^https:\/\//.test(import.meta.env.VITE_BOOKING_URL ?? '') ? import.meta.env.VITE_BOOKING_URL! : ''
const MIN_FILL_MS = 5000

function Err({ id, msg }: { id: string; msg?: string }) {
  return <p id={id} role="alert" aria-live="polite" className={`m-0 mt-2 min-h-[1.25rem] text-[0.875rem] leading-snug text-[#8f2233] transition-opacity ${msg ? 'opacity-100' : 'opacity-0'}`}>{msg || ' '}</p>
}

function FieldLabel({ htmlFor, children, optional = false }: { htmlFor?: string; children: ReactNode; optional?: boolean }) {
  return <label htmlFor={htmlFor} className="block text-[0.9375rem] font-medium text-ink">{children}{optional && <span className="ml-2 font-normal text-subtle">(optional)</span>}</label>
}

function Panel({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`border border-hair bg-ivory/60 p-5 md:p-6 ${className}`}>
      <p className="m-0 mb-4 text-[0.75rem] font-medium tracking-[0.16em] text-subtle uppercase">{title}</p>
      {children}
    </div>
  )
}

export function ConsultationForm({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState<null | 'sent' | 'prepared'>(null)
  const [failed, setFailed] = useState<'' | 'network' | 'check'>('')
  const [copied, setCopied] = useState('')
  const [matterHint, setMatterHint] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const startedAt = useRef(Date.now())
  const reduceMotion = useReducedMotion()
  const { register, trigger, getValues, setError, handleSubmit, formState: { errors, isSubmitting }, reset, watch } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: empty, mode: 'onTouched' })

  useEffect(() => {
    const hot = (self as unknown as { claude?: { hot?: { snapshot?: (f: () => unknown) => void; ready?: (cb: (d: { form?: Values; step?: number }) => void) => void } } }).claude?.hot
    try {
      hot?.ready?.((d) => { if (d?.form) { reset({ ...empty, ...d.form, website: '' }); setStep(typeof d.step === 'number' ? Math.min(2, Math.max(0, d.step)) : 0) } })
      hot?.snapshot?.(() => ({ form: getValues(), step }))
    } catch { /* optional */ }
  }, [getValues, reset, step])

  const didMountRef = useRef(false)
  useEffect(() => {
    if (!didMountRef.current) { didMountRef.current = true; return }
    headingRef.current?.focus({ preventScroll: false })
  }, [step, done])

  const next = async () => {
    const ok = await trigger(steps[step].fields)
    if (ok && step === 1) {
      const val = getValues()
      if (!val.phone && !val.email) { setError('phone', { message: 'Give a phone number or an email so we can reply.' }); return }
      if (val.contactMethod === 'phone' && !val.phone) { setError('phone', { message: 'You chose phone, so please add a number, or switch to email.' }); return }
      if (val.contactMethod === 'email' && !val.email) { setError('email', { message: 'You chose email, so please add an address, or switch to phone.' }); return }
    }
    if (ok) { track('Consultation step', { step: step + 2 }); setStep((s) => Math.min(2, s + 1)) }
  }

  const v = watch()
  const areaName = v.area === 'not-sure' ? 'Not sure yet' : areas.find((a) => a.id === v.area)?.name ?? 'Not selected'

  const message = (val: Values) => [
    [
      `Consultation request for ${firm.name}`,
      `Matter: ${val.area === 'not-sure' ? 'Not sure yet' : areas.find((a) => a.id === val.area)?.name}`,
      val.area === 'not-sure' && matterHint.trim() ? `Matter (in their words): ${matterHint.trim()}` : '',
      `Timing: ${urgencyOptions.find((o) => o.value === val.urgency)?.label ?? ''}`,
      val.deadline ? `Date or deadline: ${val.deadline}` : '',
      `Preferred language: ${val.language}`,
      `Meeting: ${meetingLabel[val.meeting]}`,
      val.preferredDate || val.preferredTime !== 'any' ? `Preferred time: ${[val.preferredDate, timeLabel[val.preferredTime]].filter(Boolean).join(', ')}` : '',
    ],
    ['What is going on:', val.summary],
    [
      `Name: ${val.name}`,
      val.phone ? `Phone: ${val.phone}` : '',
      val.email ? `Email: ${val.email}` : '',
      `Prefer to be contacted by: ${val.contactMethod}`,
    ],
  ].map((block) => block.filter(Boolean).join('\n')).join('\n\n')

  const onSubmit = handleSubmit(async (val) => {
    if (val.website || Date.now() - startedAt.current < MIN_FILL_MS) { setFailed('check'); setDone('prepared'); return }
    if (!ENDPOINT) { track('Consultation prepared'); setDone('prepared'); return }
    try {
      const { website: _w, ...payload } = val; void _w
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
      if (!res.ok) throw new Error(String(res.status))
      track('Consultation sent')
      setDone('sent')
    } catch { setFailed('network'); setDone('prepared') }
  })

  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied('Copied.') } catch { setCopied('Select the text and copy it.') }
  }

  const text = done === 'prepared' ? message(getValues()) : ''
  const mailto = `mailto:${firm.email}?subject=${encodeURIComponent('Consultation request')}&body=${encodeURIComponent(text)}`
  const transition = reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }

  const choiceCards = [...areas.map((a) => ({ id: a.id, name: a.name, hint: a.say, icon: areaMeta[a.id]?.icon ?? HomeIcon })), { id: 'not-sure', name: 'Not sure yet', hint: "Choose this and we'll help sort it out.", icon: CircleHelp as typeof HomeIcon }]

  return (
    <div className={compact ? '' : ''}>
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }} transition={transition} aria-live="polite">
            <div className="flex items-start gap-4 border-b border-hair pb-6">
              <span className={`mt-1 inline-flex h-10 w-10 flex-none items-center justify-center border ${done === 'sent' ? 'border-burgundy/25 bg-burgundy/6 text-burgundy' : 'border-hair bg-stone text-ink'}`}>
                {done === 'sent' ? <Check size={18} strokeWidth={1.8} aria-hidden="true" /> : <Mail size={18} strokeWidth={1.6} aria-hidden="true" />}
              </span>
              <div>
                <p className="m-0 text-[0.75rem] font-medium tracking-[0.16em] text-subtle uppercase">{done === 'sent' ? 'Request received' : 'Message prepared'}</p>
                <h2 ref={headingRef} tabIndex={-1} className="display m-0 mt-3 text-[clamp(2rem,4vw,3.1rem)] outline-none">{done === 'sent' ? 'Your consultation request was sent.' : failed ? 'We could not send it automatically.' : 'Your message is ready to send.'}</h2>
              </div>
            </div>
            {done === 'sent' ? (
              <div className="mt-7 max-w-[40rem] space-y-5 text-[1rem] leading-relaxed text-subtle">
                <p className="m-0">Thank you. The firm has received your request and will review it during office hours: <span className="text-ink">{firm.hours.weekdays}</span>.</p>
                <p className="m-0">If your matter is urgent, call <a href={`tel:${firm.phoneTel}`} className="tnum link text-ink">{firm.phone}</a>.</p>
                <div className="border border-hair bg-stone/50 p-5">
                  <p className="m-0 text-[0.9375rem] text-ink"><span className="font-medium">What happens next.</span> <span className="text-subtle">The firm will follow up using your preferred contact method. Sending this request does not create a solicitor-client relationship.</span></p>
                </div>
                <A to="/" className="inline-flex items-center gap-2 text-[0.9375rem] font-medium text-burgundy no-underline"><span className="link-draw">Back to homepage</span> <ArrowRight size={16} aria-hidden="true" /></A>
              </div>
            ) : (
              <div className="mt-7">
                <p className="m-0 max-w-[42rem] text-[1rem] leading-relaxed text-subtle">{failed === 'network' ? 'The connection failed, so your details were not delivered. ' : failed === 'check' ? 'It could not be sent automatically. ' : 'This preview does not send messages directly. '}Copy the message below and email it to <strong className="font-medium text-ink">{firm.email}</strong>, or read it out when you call <a href={`tel:${firm.phoneTel}`} className="tnum link text-ink">{firm.phone}</a>.</p>
                <label htmlFor="prepared" className="sr-only">Prepared message</label>
                <textarea id="prepared" readOnly value={text} rows={14} className="mt-6 w-full border border-ink/20 bg-white/70 p-4 font-[inherit] text-[0.9375rem] leading-relaxed text-ink focus:border-burgundy focus:outline-none" />
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button type="button" className="btn" onClick={() => copy(text)}>Copy message</button>
                  <a href={mailto} className="btn btn-ghost">Open in email app</a>
                  <span role="status" className="text-[0.9375rem] text-subtle">{copied}</span>
                </div>
              </div>
            )}
            {BOOKING && (
              <p className="mt-8 max-w-[42rem] border-t border-hair pt-6 text-[0.9375rem] text-subtle">Would you rather choose a time yourself? <a href={BOOKING} className="link" target="_blank" rel="noopener noreferrer">Pick a consultation time<span className="sr-only"> (opens the firm's booking page in a new tab)</span></a>.</p>
            )}
          </motion.div>
        ) : (
          <motion.form key="form" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }} transition={transition} onSubmit={onSubmit} noValidate aria-label="Consultation request">
            <div className="mb-10">
              <ol className="m-0 hidden list-none gap-3 p-0 md:grid md:grid-cols-3" aria-label="Progress">
                {steps.map((s, i) => {
                  const state = i === step ? 'current' : i < step ? 'done' : 'todo'
                  return (
                    <li key={s.title} aria-current={i === step ? 'step' : undefined}>
                      <button type="button" onClick={() => { if (i < step) setStep(i) }} disabled={i > step} className={`group flex w-full items-start gap-4 border-t-2 pt-4 text-left transition-colors duration-300 ${state === 'current' ? 'border-burgundy' : state === 'done' ? 'border-burgundy/55' : 'border-hair'} ${i > step ? 'cursor-default' : 'cursor-pointer'}`}>
                        <span className={`inline-flex h-8 w-8 flex-none items-center justify-center border text-[0.75rem] tracking-[0.08em] transition-all duration-300 ${state === 'current' ? 'border-burgundy bg-burgundy text-ivory' : state === 'done' ? 'border-burgundy/40 bg-burgundy/5 text-burgundy' : 'border-hair text-subtle'}`}>
                          {state === 'done' ? <Check size={14} strokeWidth={1.8} aria-hidden="true" /> : s.n}
                        </span>
                        <span className="min-w-0">
                          <span className={`block text-[0.6875rem] font-medium tracking-[0.16em] uppercase ${state === 'todo' ? 'text-subtle/70' : 'text-subtle'}`}>Step {s.n}</span>
                          <span className={`mt-1 block text-[0.9375rem] ${state === 'current' ? 'text-ink' : state === 'done' ? 'text-ink/80' : 'text-subtle/70'}`}>{s.title}</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <div className="md:hidden">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="m-0 text-[0.75rem] font-medium tracking-[0.16em] text-subtle uppercase">Step {steps[step].n} of 03</p>
                  <p className="m-0 text-[0.9375rem] text-ink">{steps[step].title}</p>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2" aria-hidden="true">
                  {steps.map((s, i) => <span key={s.n} className={`h-[2px] transition-colors duration-300 ${i <= step ? 'bg-burgundy' : 'bg-hair'}`} />)}
                </div>
              </div>
            </div>

            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" {...register('website')} />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }} transition={transition}>
                <div className="mb-8 border-b border-hair pb-7">
                  <p className="m-0 text-[0.75rem] font-medium tracking-[0.16em] text-subtle uppercase">Step {steps[step].n} of 03</p>
                  <h2 ref={headingRef} tabIndex={-1} className="display m-0 mt-3 text-[clamp(2rem,3.6vw,3rem)] outline-none">{steps[step].title}</h2>
                  <p className="m-0 mt-3 max-w-[38rem] text-[0.9375rem] leading-relaxed text-subtle">
                    {step === 0 && 'About two minutes. Share only what helps the firm understand the matter. Submission does not establish a solicitor-client relationship.'}
                    {step === 1 && 'How the firm can reach you, and how you would prefer to connect.'}
                    {step === 2 && 'Review your details before sending. You can go back and edit anything.'}
                  </p>
                </div>

                {step === 0 && (
                  <div className="space-y-10">
                    <fieldset className="m-0 border-0 p-0" aria-describedby={errors.area ? 'e-area' : undefined}>
                      <legend className="m-0 text-[1.0625rem] font-medium text-ink">What is it about?</legend>
                      <p className="m-0 mt-2 text-[0.9375rem] text-subtle">Choose the closest match. This helps the firm prepare for your conversation.</p>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {choiceCards.map((opt) => {
                          const Icon = opt.icon
                          const selected = v.area === opt.id
                          return (
                            <label key={opt.id} className={`group relative flex min-h-[7.25rem] cursor-pointer items-start gap-4 border p-4 transition-all duration-300 focus-within:outline focus-within:outline-2 focus-within:outline-burgundy/35 focus-within:outline-offset-2 sm:p-5 ${selected ? 'border-burgundy bg-burgundy/[0.045] shadow-[0_0_0_1px_rgba(112,44,56,0.18)]' : 'border-hair bg-white/40 hover:border-ink/25 hover:bg-white/80'}`}>
                              <input type="radio" value={opt.id} {...register('area')} className="peer sr-only" />
                              <span className={`mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center border transition-colors duration-300 ${selected ? 'border-burgundy/30 bg-burgundy text-ivory' : 'border-hair bg-stone/70 text-subtle group-hover:text-ink'}`}>
                                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block font-serif text-[1.45rem] leading-[1.1] tracking-[-0.01em] text-ink">{opt.name}</span>
                                <span className="mt-2 block text-[0.875rem] leading-relaxed text-subtle">{opt.hint}</span>
                              </span>
                              <span aria-hidden="true" className={`mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border transition-all duration-300 ${selected ? 'border-burgundy bg-burgundy text-ivory' : 'border-ink/25 bg-transparent'}`}>
                                {selected && <span className="h-1.5 w-1.5 rounded-full bg-ivory" />}
                              </span>
                            </label>
                          )
                        })}
                      </div>
                      <Err id="e-area" msg={errors.area?.message} />
                    </fieldset>

                                        {v.area === 'not-sure' && (
                      <div className="border border-hair bg-stone/35 p-5">
                        <FieldLabel htmlFor="matterHint" optional>If you can, what kind of matter is it?</FieldLabel>
                        <p id="h-matterHint" className="m-0 mt-2 text-[0.9375rem] text-subtle">Optional. A few words is enough — for example, a contract, a family issue, or a court deadline. You can explain more in the description below.</p>
                        <input id="matterHint" value={matterHint} onChange={(e) => setMatterHint(e.target.value)} className="field mt-3" aria-describedby="h-matterHint" placeholder="A few words (optional)" maxLength={120} />
                      </div>
                    )}
<fieldset className="m-0 border-0 p-0" aria-describedby={errors.urgency ? 'e-urgency' : undefined}>
                      <legend className="m-0 text-[1.0625rem] font-medium text-ink">How soon does it matter?</legend>
                      <div className="mt-4 grid gap-3">
                        {urgencyOptions.map((opt) => {
                          const selected = v.urgency === opt.value
                          return (
                            <label key={opt.value} className={`flex cursor-pointer items-center gap-4 border px-4 py-4 transition-all duration-300 focus-within:outline focus-within:outline-2 focus-within:outline-burgundy/35 focus-within:outline-offset-2 ${selected ? 'border-burgundy bg-burgundy/[0.04]' : 'border-hair bg-white/40 hover:border-ink/25 hover:bg-white/80'}`}>
                              <input type="radio" value={opt.value} {...register('urgency')} className="peer sr-only" />
                              <span aria-hidden="true" className={`inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border transition-all duration-300 ${selected ? 'border-burgundy bg-burgundy' : 'border-ink/25 bg-transparent'}`}>
                                {selected && <span className="h-1.5 w-1.5 rounded-full bg-ivory" />}
                              </span>
                              <span className="text-[0.9375rem] text-ink">{opt.label}</span>
                            </label>
                          )
                        })}
                      </div>
                      <Err id="e-urgency" msg={errors.urgency?.message} />
                    </fieldset>

                    <div>
                      <FieldLabel htmlFor="summary">Briefly, what is going on?</FieldLabel>
                      <p id="h-summary" className="m-0 mt-2 max-w-[38rem] text-[0.9375rem] leading-relaxed text-subtle">A few sentences is enough. Please do not include account numbers or sensitive legal documents.</p>
                      <textarea id="summary" rows={6} className="mt-3 w-full border border-ink/20 bg-white/70 px-4 py-3 font-[inherit] text-[1rem] leading-relaxed text-ink transition-colors duration-200 placeholder:text-ink/35 focus:border-burgundy focus:outline-none" aria-invalid={!!errors.summary} aria-describedby={`h-summary${errors.summary ? ' e-summary' : ''}`} placeholder="For example: I need help understanding my options before a deadline." {...register('summary')} />
                      <Err id="e-summary" msg={errors.summary?.message} />
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="name">Full name</FieldLabel>
                        <input id="name" autoComplete="name" className="field mt-2" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} placeholder="Your name" {...register('name')} />
                        <Err id="e-name" msg={errors.name?.message} />
                      </div>
                      <div>
                        <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                        <input id="phone" type="tel" autoComplete="tel" inputMode="tel" className="field mt-2" aria-invalid={!!errors.phone} aria-describedby={`h-phone${errors.phone ? ' e-phone' : ''}`} placeholder="416-000-0000" {...register('phone')} />
                        <p id="h-phone" className="m-0 mt-2 text-[0.8125rem] text-subtle">Include the area code.</p>
                        <Err id="e-phone" msg={errors.phone?.message} />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="email">Email address</FieldLabel>
                        <input id="email" type="email" autoComplete="email" inputMode="email" className="field mt-2" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} placeholder="name@example.com" {...register('email')} />
                        <Err id="e-email" msg={errors.email?.message} />
                      </div>
                      <div>
                        <FieldLabel htmlFor="language">Preferred language</FieldLabel>
                        <div className="relative mt-2">
                          <select id="language" className="field appearance-none pr-10" {...register('language')}>
                            <option value="English">English</option>
                            <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                            <option value="Hindi">Hindi (हिन्दी)</option>
                          </select>
                          <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-subtle">▾</span>
                        </div>
                      </div>
                    </div>

                    <fieldset className="m-0 border-0 p-0">
                      <legend className="m-0 text-[0.9375rem] font-medium text-ink">Preferred contact method</legend>
                      <p className="m-0 mt-2 text-[0.9375rem] text-subtle">How should the firm follow up with you?</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {([
                          { value: 'phone', label: 'Phone call', icon: Phone, desc: 'Best for a quick response.' },
                          { value: 'email', label: 'Email', icon: Mail, desc: 'Best for a written reply.' },
                        ] as const).map((opt) => {
                          const Icon = opt.icon
                          const selected = v.contactMethod === opt.value
                          return (
                            <label key={opt.value} className={`flex cursor-pointer items-start gap-4 border px-4 py-4 transition-all duration-300 focus-within:outline focus-within:outline-2 focus-within:outline-burgundy/35 focus-within:outline-offset-2 ${selected ? 'border-burgundy bg-burgundy/[0.04]' : 'border-hair bg-white/40 hover:border-ink/25 hover:bg-white/80'}`}>
                              <input type="radio" value={opt.value} {...register('contactMethod')} className="peer sr-only" />
                              <span className={`mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center border transition-colors duration-300 ${selected ? 'border-burgundy/30 bg-burgundy text-ivory' : 'border-hair bg-stone/70 text-subtle'}`}><Icon size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[0.9375rem] font-medium text-ink">{opt.label}</span>
                                <span className="mt-1 block text-[0.875rem] text-subtle">{opt.desc}</span>
                              </span>
                              <span aria-hidden="true" className={`mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border transition-all duration-300 ${selected ? 'border-burgundy bg-burgundy' : 'border-ink/25 bg-transparent'}`}>{selected && <span className="h-1.5 w-1.5 rounded-full bg-ivory" />}</span>
                            </label>
                          )
                        })}
                      </div>
                    </fieldset>

                    <div className="border-t border-hair pt-8">
                      <p className="m-0 text-[1.0625rem] font-medium text-ink">Preferred consultation time <span className="font-normal text-subtle">(optional)</span></p>
                      <p className="m-0 mt-2 max-w-[38rem] text-[0.9375rem] leading-relaxed text-subtle">If you would like to suggest a time, choose a day and time of day. Office hours are {firm.hours.weekdays.toLowerCase()}; {firm.hours.weekend.toLowerCase()}. The firm will confirm availability.</p>
                      <div className="mt-5 grid gap-6 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="preferredDate">Preferred day</FieldLabel>
                          <input id="preferredDate" type="date" min={today()} className="field mt-2" aria-invalid={!!errors.preferredDate} aria-describedby={errors.preferredDate ? 'e-pdate' : undefined} {...register('preferredDate')} />
                          <Err id="e-pdate" msg={errors.preferredDate?.message} />
                        </div>
                        <div>
                          <FieldLabel htmlFor="preferredTime">Preferred time of day</FieldLabel>
                          <div className="relative mt-2">
                            <select id="preferredTime" className="field appearance-none pr-10" {...register('preferredTime')}>
                              {(Object.keys(timeLabel) as Values['preferredTime'][]).map((k) => <option key={k} value={k}>{timeLabel[k]}</option>)}
                            </select>
                            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-subtle">▾</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 grid gap-6 sm:grid-cols-2">
                        <div>
                          <FieldLabel htmlFor="meeting">Preferred meeting type</FieldLabel>
                          <div className="relative mt-2">
                            <select id="meeting" className="field appearance-none pr-10" {...register('meeting')}>
                              {(Object.keys(meetingLabel) as Values['meeting'][]).map((k) => <option key={k} value={k}>{meetingLabel[k]}</option>)}
                            </select>
                            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-subtle">▾</span>
                          </div>
                        </div>
                        <div>
                          <FieldLabel htmlFor="deadline" optional>Any date or deadline</FieldLabel>
                          <input id="deadline" className="field mt-2" placeholder="For example: a closing or court date" aria-describedby={errors.deadline ? 'e-deadline' : undefined} {...register('deadline')} />
                          <Err id="e-deadline" msg={errors.deadline?.message} />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-hair pt-8">
                      <label className="flex cursor-pointer items-start gap-4">
                        <input type="checkbox" className="mt-1 h-4 w-4 flex-none accent-[#702C38]" aria-describedby={`h-consent${errors.consent ? ' e-consent' : ''}`} aria-invalid={!!errors.consent} {...register('consent')} />
                        <span className="min-w-0">
                          <span className="block text-[0.9375rem] text-ink">I understand this request does not create a solicitor-client relationship.</span>
                          <span id="h-consent" className="mt-1 block text-[0.875rem] leading-relaxed text-subtle">Do not include confidential details yet. See the <A to="/legal-notice" className="link">legal notice</A> and <A to="/privacy" className="link">privacy policy</A>.</span>
                        </span>
                      </label>
                      <Err id="e-consent" msg={errors.consent?.message} />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-8">
                    <div className="grid gap-4 lg:grid-cols-2">
                      <Panel title="The matter">
                        <dl className="m-0 space-y-4">
                          <div>
                            <dt className="text-[0.8125rem] text-subtle">Area of law</dt>
                            <dd className="m-0 mt-1 text-[1rem] text-ink">{areaName}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.8125rem] text-subtle">Timing</dt>
                            <dd className="m-0 mt-1 text-[1rem] text-ink">{urgencyOptions.find((o) => o.value === v.urgency)?.label ?? '—'}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.8125rem] text-subtle">Brief description</dt>
                            <dd className="m-0 mt-1 whitespace-pre-wrap text-[1rem] leading-relaxed text-ink">{v.summary || '—'}</dd>
                          </div>
                        </dl>
                        <button type="button" onClick={() => setStep(0)} className="mt-5 inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-[0.875rem] text-burgundy underline decoration-burgundy/35 underline-offset-4 hover:decoration-burgundy">Edit matter</button>
                      </Panel>

                      <Panel title="Your details">
                        <dl className="m-0 space-y-4">
                          <div>
                            <dt className="text-[0.8125rem] text-subtle">Name</dt>
                            <dd className="m-0 mt-1 text-[1rem] text-ink">{v.name || '—'}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.8125rem] text-subtle">Contact</dt>
                            <dd className="m-0 mt-1 text-[1rem] text-ink">{[v.phone, v.email].filter(Boolean).join(' · ') || '—'}</dd>
                            <dd className="m-0 mt-1 text-[0.875rem] text-subtle">Preferred method: {v.contactMethod === 'phone' ? 'Phone call' : 'Email'}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.8125rem] text-subtle">Language & meeting</dt>
                            <dd className="m-0 mt-1 text-[1rem] text-ink">{v.language}</dd>
                            <dd className="m-0 mt-1 text-[0.875rem] text-subtle">{meetingLabel[v.meeting]}</dd>
                          </div>
                          <div>
                            <dt className="text-[0.8125rem] text-subtle">Preferred time</dt>
                            <dd className="m-0 mt-1 text-[1rem] text-ink">{[v.preferredDate, v.preferredTime !== 'any' ? timeLabel[v.preferredTime] : ''].filter(Boolean).join(', ') || 'No preference given'}</dd>
                            {v.deadline && <dd className="m-0 mt-1 text-[0.875rem] text-subtle">Date/deadline noted: {v.deadline}</dd>}
                          </div>
                        </dl>
                        <button type="button" onClick={() => setStep(1)} className="mt-5 inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-[0.875rem] text-burgundy underline decoration-burgundy/35 underline-offset-4 hover:decoration-burgundy">Edit details</button>
                      </Panel>
                    </div>

                    <div className="border border-hair bg-stone/35 p-5 md:p-6">
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center border border-burgundy/20 bg-burgundy/[0.05] text-burgundy"><ShieldCheck size={17} strokeWidth={1.6} aria-hidden="true" /></span>
                        <div className="min-w-0">
                          <p className="m-0 text-[0.9375rem] font-medium text-ink">Before you send</p>
                          <p className="m-0 mt-2 text-[0.9375rem] leading-relaxed text-subtle"><span className="text-ink">Confidentiality.</span> Do not include sensitive details or legal documents at this stage.</p>
                          <p className="m-0 mt-2 text-[0.9375rem] leading-relaxed text-subtle"><span className="text-ink">No solicitor-client relationship.</span> Sending this request does not make Vyas Law your lawyer.</p>
                          <p className="m-0 mt-3 text-[0.875rem] text-subtle">See the <A to="/legal-notice" className="link">legal notice</A> and <A to="/privacy" className="link">privacy policy</A>.</p>
                        </div>
                      </div>
                    </div>

                    <p className="m-0 text-[0.875rem] leading-relaxed text-subtle">{ENDPOINT ? 'When you send, your request is delivered securely to the firm.' : 'This preview will prepare your message so you can copy or email it.'}</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex flex-col-reverse gap-4 border-t border-hair pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} className={`inline-flex cursor-pointer items-center gap-2 self-start border-0 bg-transparent p-0 text-[0.9375rem] text-subtle transition-colors hover:text-ink ${step === 0 ? 'pointer-events-none invisible' : ''}`}>
                <span aria-hidden="true">←</span> Back
              </button>
              <div className="flex items-center gap-4">
                {step < 2 ? (
                  <button key="continue" type="button" onClick={next} className="btn w-full justify-center sm:w-auto">Continue <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></button>
                ) : (
                  <button key="submit" type="submit" disabled={isSubmitting} className="btn w-full justify-center disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                    {isSubmitting ? 'Sending…' : ENDPOINT ? 'Send consultation request' : 'Prepare my message'}
                    {!isSubmitting && <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />}
                  </button>
                )}
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Consultation() {
  const r = routes.find((x) => x.id === 'consultation')!
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <section className="bg-ivory" aria-labelledby="consult-page-h">
        <div className="wrap grid gap-12 pb-20 pt-10 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-16">
          <div className="md:col-span-4 lg:col-span-4">
            <p className="m-0 mb-5 flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.18em] text-subtle uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-burgundy/50" />
              Consultation
            </p>
            <h1 id="consult-page-h" className="display m-0 max-w-[10ch] text-[clamp(2.75rem,5.4vw,4.75rem)]">Tell us what is <em>going on.</em></h1>
            <p className="mt-7 max-w-[30rem] text-[1.0625rem] leading-relaxed text-subtle">
              Three short steps, then a review. It takes about two minutes. If it is urgent, call <a href={`tel:${firm.phoneTel}`} className="tnum inline-flex items-center gap-2 font-medium text-ink no-underline underline decoration-hair underline-offset-4 hover:decoration-burgundy">{firm.phone}</a>.
            </p>

            <div className="mt-10 space-y-6 border-t border-hair pt-7">
              <div className="flex gap-4">
                <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center border border-hair bg-white/60 text-burgundy"><ShieldCheck size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <p className="m-0 text-[0.9375rem] font-medium text-ink">Confidentiality</p>
                  <p className="m-0 mt-1.5 text-[0.9375rem] leading-relaxed text-subtle">Do not include sensitive details yet. Share only what helps the firm understand the matter.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center border border-hair bg-white/60 text-burgundy"><Clock3 size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <p className="m-0 text-[0.9375rem] font-medium text-ink">No solicitor-client relationship</p>
                  <p className="m-0 mt-1.5 text-[0.9375rem] leading-relaxed text-subtle">Sending this request does not make Vyas Law your lawyer.</p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-hair pt-7 text-[0.9375rem] text-subtle">
              <p className="m-0">Office hours: <span className="text-ink">{firm.hours.weekdays}</span>. {firm.hours.weekend}.</p>
              <p className="m-0 mt-3 flex flex-wrap gap-x-4 gap-y-2">
                <A to="/legal-notice" className="link">Legal notice</A>
                <A to="/privacy" className="link">Privacy policy</A>
              </p>
            </div>

            <div className="mt-10 hidden border border-hair bg-stone/35 p-6 md:block">
              <p className="m-0 font-serif text-[1.6rem] leading-[1.15] text-ink">A clear first conversation starts with the right details.</p>
              <p className="m-0 mt-3 text-[0.9375rem] leading-relaxed text-subtle">You do not need to have everything prepared. A few sentences is enough to begin.</p>
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-8">
            <div className="border border-hair bg-white/55 p-5 shadow-[0_24px_70px_rgba(32,35,33,0.05)] sm:p-7 md:p-10">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}




