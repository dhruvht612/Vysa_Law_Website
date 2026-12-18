import { useEffect, useRef, useState } from 'react'
import { useForm, type FieldPath } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { routes } from '../data/routes'
import { Arrow } from '../components/ui'
import { Check } from 'lucide-react'
import { track } from '../lib/analytics'
import { meetingLabel, timeLabel, today } from '../data/consultation'

const areaIds = [...areas.map((a) => a.id), 'not-sure'] as unknown as [string, ...string[]]

const schema = z.object({
  area: z.enum(areaIds, { message: 'Choose the closest match, or Not sure.' }),
  urgency: z.enum(['deadline', 'month', 'none'], { message: 'Choose one.' }),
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
  website: z.string().max(0), // honeypot: real people leave it empty
})
type Values = z.infer<typeof schema>

const urgencyLabel: Record<Values['urgency'], string> = { deadline: 'There is a date in the next two weeks', month: 'Within the next month', none: 'No fixed date' }
const steps: { title: string; fields: FieldPath<Values>[] }[] = [
  { title: 'The matter', fields: ['area', 'urgency', 'summary'] },
  { title: 'Your details', fields: ['name', 'phone', 'email', 'contactMethod', 'language', 'meeting', 'preferredDate', 'preferredTime', 'deadline', 'consent'] },
  { title: 'Review & send', fields: [] },
]
const empty: Values = { area: undefined as never, urgency: undefined as never, summary: '', deadline: '', language: 'English', meeting: 'any', preferredDate: '', preferredTime: 'any', name: '', phone: '', email: '', contactMethod: 'phone', consent: false, website: '' }
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT
// Optional link to the firm's own scheduling page (Cal.com, Calendly, Microsoft Bookings...). Only https links are used.
const BOOKING = /^https:\/\//.test(import.meta.env.VITE_BOOKING_URL ?? '') ? import.meta.env.VITE_BOOKING_URL! : ''
const MIN_FILL_MS = 5000 // four steps cannot be filled by a person this fast; bots usually do it at once

function Err({ id, msg }: { id: string; msg?: string }) {
  return <p id={id} role="alert" className="m-0 mt-2 min-h-[1.5rem] text-[0.9375rem] text-[#9B1C2E]">{msg ?? ''}</p>
}


export function ConsultationForm({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState<null | 'sent' | 'prepared'>(null)
  const [failed, setFailed] = useState<'' | 'network' | 'check'>('')
  const [copied, setCopied] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const startedAt = useRef(Date.now())
  const { register, trigger, getValues, setError, handleSubmit, formState: { errors, isSubmitting }, reset, watch } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: empty, mode: 'onTouched' })

  useEffect(() => {
    const hot = (self as unknown as { claude?: { hot?: { snapshot?: (f: () => unknown) => void; ready?: (cb: (d: { form?: Values; step?: number }) => void) => void } } }).claude?.hot
    try {
      hot?.ready?.((d) => { if (d?.form) { reset({ ...empty, ...d.form, website: '' }); setStep(d.step ?? 0) } })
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
      const v = getValues()
      if (!v.phone && !v.email) { setError('phone', { message: 'Give a phone number or an email so we can reply.' }); return }
      if (v.contactMethod === 'phone' && !v.phone) { setError('phone', { message: 'You chose phone, so please add a number, or switch to email.' }); return }
      if (v.contactMethod === 'email' && !v.email) { setError('email', { message: 'You chose email, so please add an address, or switch to phone.' }); return }
    }
    if (ok) { track('Consultation step', { step: step + 2 }); setStep((s) => s + 1) }
  }

  const message = (v: Values) => [
    [
      `Consultation request for ${firm.name}`,
      `Matter: ${v.area === 'not-sure' ? 'Not sure' : areas.find((a) => a.id === v.area)?.name}`,
      `Timing: ${urgencyLabel[v.urgency]}`,
      v.deadline ? `Date or deadline: ${v.deadline}` : '',
      `Preferred language: ${v.language}`,
      `Meeting: ${meetingLabel[v.meeting]}`,
      v.preferredDate || v.preferredTime !== 'any' ? `Preferred time: ${[v.preferredDate, timeLabel[v.preferredTime]].filter(Boolean).join(', ')}` : '',
    ],
    ['What is going on:', v.summary],
    [
      `Name: ${v.name}`,
      v.phone ? `Phone: ${v.phone}` : '',
      v.email ? `Email: ${v.email}` : '',
      `Prefer to be contacted by: ${v.contactMethod}`,
    ],
  ].map((block) => block.filter(Boolean).join('\n')).join('\n\n')

  const onSubmit = handleSubmit(async (v) => {
    if (v.website || Date.now() - startedAt.current < MIN_FILL_MS) { setFailed('check'); setDone('prepared'); return }
    if (!ENDPOINT) { track('Consultation prepared'); setDone('prepared'); return }
    try {
      const { website: _w, ...payload } = v; void _w
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
      if (!res.ok) throw new Error(String(res.status))
      track('Consultation sent')
      setDone('sent')
    } catch { setFailed('network'); setDone('prepared') }
  })

  const v = watch()
  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied('Copied.') } catch { setCopied('Select the text and copy it.') }
  }
  const text = done === 'prepared' ? message(getValues()) : ''
  const mailto = `mailto:${firm.email}?subject=${encodeURIComponent('Consultation request')}&body=${encodeURIComponent(text)}`

  return (
    <div className={compact ? '' : ''}>
      {done ? (
        <div aria-live="polite">
          <h2 ref={headingRef} tabIndex={-1} className="display m-0 text-[clamp(2rem,4vw,3rem)]">{done === 'sent' ? 'Your enquiry has been sent.' : failed ? 'We could not send it. Here is your message.' : 'Your message is ready.'}</h2>
          {done === 'sent' ? (
            <p className="mt-4 max-w-[52ch]">The firm will reply during office hours: {firm.hours.weekdays}. If it is urgent, call <a href={`tel:${firm.phoneTel}`} className="tnum link">{firm.phone}</a>.</p>
          ) : (
            <>
              <p className="mt-4 max-w-[56ch]">{failed === 'network' ? 'The connection failed. ' : failed === 'check' ? 'It was not sent automatically. ' : 'This preview does not send messages. '}Copy the text below into an email to <strong>{firm.email}</strong>, or read it out when you call <span className="tnum">{firm.phone}</span>.</p>
              <label htmlFor="prepared" className="sr-only">Prepared message</label>
              <textarea id="prepared" readOnly value={text} rows={14} className="field mt-6 border border-ink p-4 font-[inherit] text-[1rem] leading-relaxed" />
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button type="button" className="btn" onClick={() => copy(text)}>Copy message</button>
                <a href={mailto} className="btn btn-ghost">Open in email app</a>
                <span role="status" className="text-[0.9375rem] text-subtle">{copied}</span>
              </div>
            </>
          )}
          {BOOKING && (
            <p className="mt-8 max-w-[56ch] border-t border-hair pt-6">Would you rather choose a time yourself? <a href={BOOKING} className="link" target="_blank" rel="noopener noreferrer">Pick a consultation time<span className="sr-only"> (opens the firm's booking page in a new tab)</span></a>.</p>
          )}
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate aria-label="Consultation request">
          <ol className="m-0 mb-10 flex list-none gap-2 p-0" aria-label="Progress">
            {steps.map((s, i) => (
              <li key={s.title} aria-current={i === step ? 'step' : undefined} className={`flex-1 border-t-2 pt-3 text-[0.875rem] transition-colors duration-500 ${i <= step ? 'border-burgundy text-ink' : 'border-hair text-subtle'}`}>
                <span className="flex items-center gap-1.5">{i < step && <Check size={14} strokeWidth={2} aria-hidden="true" />}<span className="hidden sm:inline">{s.title}</span><span className="sm:hidden">{i + 1}</span></span>
              </li>
            ))}
          </ol>
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" {...register('website')} />
          <h2 ref={headingRef} tabIndex={-1} className="display m-0 mb-8 text-[clamp(1.75rem,3vw,2.5rem)]">{steps[step].title}</h2>
          <p className="m-0 -mt-4 mb-8 text-[0.9375rem] text-subtle">Step {step + 1} of {steps.length}. About two minutes. Submission does not establish a solicitor-client relationship.</p>

          {step === 0 && (
            <div className="grid gap-10">
              <fieldset className="m-0 border-0 p-0" aria-describedby="e-area">
                <legend className="mb-3 p-0 text-[1.0625rem] font-medium">What is it about?</legend>
                {[...areas.map((a) => [a.id, a.name, a.say] as const), ['not-sure', 'Not sure yet', 'Describe it in a few words below.'] as const].map(([id, name, say]) => (
                  <label key={id} className="choice"><input type="radio" value={id} {...register('area')} /><span><span className="block font-serif text-[1.5rem] leading-tight">{name}</span><span className="text-[0.9375rem] text-subtle">{say}</span></span></label>
                ))}
                <Err id="e-area" msg={errors.area?.message} />
              </fieldset>
              <fieldset className="m-0 border-0 p-0" aria-describedby="e-urg">
                <legend className="mb-3 p-0 text-[1.0625rem] font-medium">How soon does it matter?</legend>
                {(Object.keys(urgencyLabel) as Values['urgency'][]).map((k) => (
                  <label key={k} className="choice"><input type="radio" value={k} {...register('urgency')} /><span>{urgencyLabel[k]}</span></label>
                ))}
                <Err id="e-urg" msg={errors.urgency?.message} />
              </fieldset>
              <div>
                <label htmlFor="summary" className="block text-[1.0625rem] font-medium">Briefly, what is going on?</label>
                <p id="h-summary" className="m-0 mt-1 text-[0.9375rem] text-subtle">A few sentences is enough. Please do not include account numbers or sensitive legal documents.</p>
                <textarea id="summary" rows={5} className="field mt-2 border border-ink p-3" aria-invalid={!!errors.summary} aria-describedby="h-summary e-summary" {...register('summary')} />
                <Err id="e-summary" msg={errors.summary?.message} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-6">
              <div>
                <label htmlFor="name" className="block text-[1.0625rem] font-medium">Your name</label>
                <input id="name" autoComplete="name" className="field" aria-invalid={!!errors.name} aria-describedby="e-name" {...register('name')} />
                <Err id="e-name" msg={errors.name?.message} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="block text-[1.0625rem] font-medium">Phone</label>
                  <input id="phone" type="tel" autoComplete="tel" className="field" aria-invalid={!!errors.phone} aria-describedby="e-phone" {...register('phone')} />
                  <Err id="e-phone" msg={errors.phone?.message} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[1.0625rem] font-medium">Email</label>
                  <input id="email" type="email" autoComplete="email" className="field" aria-invalid={!!errors.email} aria-describedby="e-email" {...register('email')} />
                  <Err id="e-email" msg={errors.email?.message} />
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="language" className="block text-[1.0625rem] font-medium">Preferred language</label>
                  <select id="language" className="field" {...register('language')}>
                    <option>English</option><option>Gujarati</option><option>Hindi</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="meeting" className="block text-[1.0625rem] font-medium">Preferred meeting type</label>
                  <select id="meeting" className="field" {...register('meeting')}>
                    {(Object.keys(meetingLabel) as Values['meeting'][]).map((k) => <option key={k} value={k}>{meetingLabel[k]}</option>)}
                  </select>
                </div>
              </div>
              <fieldset className="m-0 border-0 p-0">
                <legend className="mb-2 p-0 text-[1.0625rem] font-medium">Preferred contact method</legend>
                <div className="flex gap-8">
                  <label className="flex items-center gap-2"><input type="radio" value="phone" className="h-4 w-4 accent-burgundy" {...register('contactMethod')} />Phone</label>
                  <label className="flex items-center gap-2"><input type="radio" value="email" className="h-4 w-4 accent-burgundy" {...register('contactMethod')} />Email</label>
                </div>
              </fieldset>
              <div className="grid gap-6 border-t border-hair pt-6">
                <div>
                  <p className="m-0 text-[1.0625rem] font-medium">Preferred consultation time <span className="font-normal text-subtle">(optional)</span></p>
                  <p className="m-0 mt-1 text-[0.9375rem] text-subtle">Office hours are {firm.hours.weekdays.toLowerCase()}; {firm.hours.weekend.toLowerCase()}. The firm will confirm a time.</p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="preferredDate" className="block text-[1.0625rem] font-medium">Preferred day</label>
                    <input id="preferredDate" type="date" min={today()} className="field" aria-invalid={!!errors.preferredDate} aria-describedby="e-pdate" {...register('preferredDate')} />
                    <Err id="e-pdate" msg={errors.preferredDate?.message} />
                  </div>
                  <div>
                    <label htmlFor="preferredTime" className="block text-[1.0625rem] font-medium">Time of day</label>
                    <select id="preferredTime" className="field" {...register('preferredTime')}>
                      {(Object.keys(timeLabel) as Values['preferredTime'][]).map((k) => <option key={k} value={k}>{timeLabel[k]}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="deadline" className="block text-[1.0625rem] font-medium">Any date or deadline we should know about? <span className="font-normal text-subtle">(optional)</span></label>
                  <input id="deadline" className="field" placeholder="For example: closing date or court date" aria-describedby="e-deadline" {...register('deadline')} />
                  <Err id="e-deadline" msg={errors.deadline?.message} />
                </div>
              </div>
              <div>
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" className="tick" aria-describedby="e-consent" aria-invalid={!!errors.consent} {...register('consent')} />
                  <span className="text-[0.9375rem]">I understand that sending this does not make Vyas Law my lawyer, and that I should not include confidential details yet. See the <A to="/privacy" className="link">privacy policy</A>.</span>
                </label>
                <Err id="e-consent" msg={errors.consent?.message} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <dl className="m-0 border-t border-ink/25">
                {([
                  ['Matter', v.area === 'not-sure' ? 'Not sure yet' : areas.find((a) => a.id === v.area)?.name, 0],
                  ['Timing', v.urgency ? urgencyLabel[v.urgency] : '', 0],
                  ['Details', v.summary, 0],
                  ['Name', v.name, 1],
                  ['Contact', [v.phone, v.email].filter(Boolean).join(', ') + ` (prefers ${v.contactMethod})`, 1],
                  ['Language', v.language, 1],
                  ['Meeting', [meetingLabel[v.meeting], v.preferredDate, v.preferredTime !== 'any' ? timeLabel[v.preferredTime] : ''].filter(Boolean).join(', '), 1],
                  ['Date/deadline', v.deadline || 'None given', 1],
                ] as [string, string | undefined, number][]).map(([k, val, s]) => (
                  <div key={k} className="grid gap-1 border-b border-ink/25 py-4 sm:grid-cols-[8rem_1fr_auto] sm:gap-6">
                    <dt className="text-[0.9375rem] text-subtle">{k}</dt>
                    <dd className="m-0 whitespace-pre-wrap break-words">{val}</dd>
                    <dd className="m-0"><button type="button" onClick={() => setStep(s)} className="link cursor-pointer bg-transparent p-0 text-[0.9375rem] text-burgundy">Edit<span className="sr-only"> {k}</span></button></dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-[56ch] text-[0.9375rem] text-subtle">{ENDPOINT ? 'The enquiry is sent to the firm over a secure connection.' : 'This preview does not send messages. The next screen gives you the text to copy and email.'}</p>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-hair pt-6">
            <button type="button" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className="link cursor-pointer bg-transparent p-0 disabled:invisible">Back</button>
            {step < 2
              ? <button key="continue" type="button" onClick={next} className="btn">Continue <Arrow /></button>
              : <button key="submit" type="submit" disabled={isSubmitting} className="btn">{ENDPOINT ? 'Send enquiry' : 'Prepare my message'} <Arrow /></button>}
          </div>
        </form>
      )}
    </div>
  )
}
export default function Consultation() {
  const r = routes.find((x) => x.id === 'consultation')!
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <div className="wrap grid gap-12 pb-24 pt-10 md:grid-cols-12 md:pt-16">
        <div className="md:col-span-4">
          <p className="m-0 mb-5 flex items-center gap-4 text-[0.8125rem] font-medium tracking-[0.18em] text-subtle uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-burgundy/50" />
            Consultation
          </p>
          <h1 className="display m-0 text-[clamp(2.75rem,5.4vw,4.5rem)]">Tell us what is going on.</h1>
          <p className="mt-6 max-w-[34ch] text-subtle">Three short steps, then a review. It takes about two minutes. If it is urgent, call <a href={`tel:${firm.phoneTel}`} className="tnum link">{firm.phone}</a>.</p>
          <div className="mt-8 space-y-4 border-t border-hair pt-6 text-[0.9375rem] text-subtle">
            <p className="m-0"><span className="font-medium text-ink">Confidentiality.</span> Do not include sensitive details yet. Share only what helps the firm understand the matter.</p>
            <p className="m-0"><span className="font-medium text-ink">No solicitor-client relationship.</span> Sending this request does not make Vyas Law your lawyer.</p>
            <p className="m-0">See the <A to="/legal-notice" className="link">legal notice</A> and <A to="/privacy" className="link">privacy policy</A>.</p>
          </div>
        </div>
        <div className="md:col-span-8">
          <ConsultationForm />
        </div>
      </div>
    </>
  )
}
