import { useMemo, useState } from 'react'
import { A } from '../lib/router'
import { Seo, breadcrumbLd } from '../lib/seo'
import { routes } from '../data/routes'
import { CtaBand, PageHead } from '../components/blocks'
import { estimate, parseMoney, RATES_AS_OF, ONTARIO_FIRST_TIME_REFUND, TORONTO_FIRST_TIME_REBATE, type TaxResult } from '../lib/closingCosts'

const fmt = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 0, maximumFractionDigits: 2 })
const money = (n: number) => fmt.format(n)
const pct = (r: number) => `${+(r * 100).toFixed(2)}%`
const others = [
  ['legal', 'Legal fees and disbursements', 'Ask the lawyer for a written quote.'],
  ['title', 'Title insurance', 'Usually arranged through your lawyer.'],
  ['adjust', 'Adjustments', 'Property tax or condo fees the seller has prepaid. They appear on the statement of adjustments.'],
  ['misc', 'Anything else', 'For example an inspection, an appraisal or moving.'],
] as const
type OtherKey = (typeof others)[number][0]

export default function ClosingCosts() {
  const r = routes.find((x) => x.id === 'closing-costs')!
  const ld = useMemo(() => [breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Resources', path: '/resources' }, { name: 'Closing cost estimator', path: r.path }])], [r.path])
  const [price, setPrice] = useState('')
  const [toronto, setToronto] = useState(false)
  const [firstTime, setFirstTime] = useState(false)
  const [extra, setExtra] = useState<Partial<Record<OtherKey, string>>>({})

  const p = parseMoney(price)
  const priceErr = Number.isNaN(p) ? 'Enter the price in dollars, for example 850,000.' : p > 100_000_000 ? 'Enter a price under $100 million.' : ''
  const extraVals = others.map(([k]) => parseMoney(extra[k] ?? ''))
  const result = !priceErr && p > 0 ? estimate(p, { toronto, firstTime, other: extraVals }) : null

  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} jsonLd={ld} />
      <PageHead title="What closing will cost." crumbs={[{ to: '/resources', label: 'Resources' }, { label: 'Closing cost estimator' }]}>
        <p className="lede m-0">Land transfer tax is usually the largest cost on top of the price. Enter the price to see it worked out band by band, then add your other costs if you know them.</p>
      </PageHead>

      <div className="wrap grid gap-12 pb-20 md:grid-cols-12 md:gap-10 md:pb-28">
        <form className="grid content-start gap-8 md:col-span-5" onSubmit={(e) => e.preventDefault()} aria-label="Closing cost estimator" noValidate>
          <div>
            <label htmlFor="cc-price" className="block text-[1.0625rem] font-medium">Purchase price</label>
            <div className="flex items-baseline gap-2"><span aria-hidden="true" className="text-[1.25rem]">$</span>
              <input id="cc-price" inputMode="decimal" autoComplete="off" className="field text-[1.25rem]" placeholder="850,000" value={price} onChange={(e) => setPrice(e.target.value)} aria-invalid={!!priceErr} aria-describedby="cc-price-e" />
            </div>
            <p id="cc-price-e" role="alert" className="m-0 mt-2 min-h-[1.5rem] text-[0.9375rem] text-[#9B1C2E]">{priceErr}</p>
          </div>

          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2 p-0 text-[1.0625rem] font-medium">Where is the home?</legend>
            <div className="grid gap-2">
              <label className="flex items-center gap-3"><input type="radio" name="cc-where" className="h-4 w-4 accent-burgundy" checked={!toronto} onChange={() => setToronto(false)} />Brampton, or elsewhere in Ontario</label>
              <label className="flex items-center gap-3"><input type="radio" name="cc-where" className="h-4 w-4 accent-burgundy" checked={toronto} onChange={() => setToronto(true)} />City of Toronto (adds the municipal tax)</label>
            </div>
          </fieldset>

          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" className="mt-1 h-4 w-4 flex-none accent-burgundy" checked={firstTime} onChange={(e) => setFirstTime(e.target.checked)} aria-describedby="cc-ftb" />
            <span>
              <span className="block">I am a first-time buyer</span>
              <span id="cc-ftb" className="block text-[0.9375rem] text-subtle">Generally this means you have never owned a home anywhere in the world, and neither has your spouse. Other conditions apply.</span>
            </span>
          </label>

          <fieldset className="m-0 border-0 border-t border-hair p-0 pt-6">
            <legend className="float-left mb-1 w-full p-0 text-[1.0625rem] font-medium">Your other costs <span className="font-normal text-subtle">(optional)</span></legend>
            <p className="clear-both m-0 mb-4 text-[0.9375rem] text-subtle">Leave blank anything you do not know yet. Nothing is filled in for you.</p>
            <div className="grid gap-5">
              {others.map(([k, label, hint], i) => {
                const bad = Number.isNaN(extraVals[i])
                return (
                  <div key={k}>
                    <label htmlFor={`cc-${k}`} className="block">{label}</label>
                    <p id={`cc-${k}-h`} className="m-0 text-[0.875rem] text-subtle">{hint}</p>
                    <input id={`cc-${k}`} inputMode="decimal" autoComplete="off" className="field" value={extra[k] ?? ''} onChange={(e) => setExtra({ ...extra, [k]: e.target.value })} aria-invalid={bad} aria-describedby={`cc-${k}-h cc-${k}-e`} />
                    <p id={`cc-${k}-e`} role="alert" className="m-0 mt-1 min-h-[1.25rem] text-[0.875rem] text-[#9B1C2E]">{bad ? 'Enter an amount in dollars.' : ''}</p>
                  </div>
                )
              })}
            </div>
          </fieldset>
        </form>

        <section className="md:col-span-7 md:sticky md:top-28 md:self-start" aria-labelledby="cc-res-h" aria-live="polite">
          <h2 id="cc-res-h" className="sr-only">Estimate</h2>
          {!result ? (
            <div className="border-y border-ink/25 py-12">
              <p className="m-0 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">Enter a purchase price to see the estimate.</p>
              <p className="m-0 mt-3 text-subtle">The working is shown in full, so you can check every line.</p>
            </div>
          ) : (
            <div className="grid gap-10">
              <div className="on-dark bg-burgundy p-6 text-ivory md:p-8">
                <p className="m-0 text-[0.9375rem] text-ivory/80">Estimated closing costs, on top of the price and your down payment</p>
                <p className="tnum m-0 mt-2 font-serif text-[clamp(2.75rem,6vw,4.5rem)] leading-none">{money(result.total)}</p>
              </div>
              <TaxTable caption="Ontario land transfer tax" t={result.ontario} reliefLabel={`First-time buyer refund (up to ${money(ONTARIO_FIRST_TIME_REFUND)})`} />
              {result.toronto && <TaxTable caption="Toronto municipal land transfer tax" t={result.toronto} reliefLabel={`First-time buyer rebate (up to ${money(TORONTO_FIRST_TIME_REBATE)})`} />}
              <dl className="m-0 border-t border-ink">
                <div className="flex justify-between gap-6 border-b border-ink/15 py-3"><dt>Your other costs</dt><dd className="tnum m-0">{money(result.other)}</dd></div>
                <div className="flex justify-between gap-6 py-3 font-medium"><dt>Total</dt><dd className="tnum m-0">{money(result.total)}</dd></div>
              </dl>
            </div>
          )}

          <div className="mt-10 grid gap-3 text-[0.9375rem] text-subtle">
            <p className="m-0"><strong className="font-medium text-ink">An estimate, not advice.</strong> It uses the rates published as of {RATES_AS_OF} for a home with one or two single-family residences, and assumes you qualify for any relief you tick. It is general information, not legal or tax advice, and using it does not make Vyas Law your lawyer. The firm will confirm the figures for your purchase.</p>
            <p className="m-0">Not included: the down payment, HST on a newly built home, and the mortgage default insurance premium (usually added to the mortgage). If your mortgage is insured, Ontario charges 8% sales tax on that premium, payable on closing.</p>
            <p className="m-0">Sources: <a href="https://www.ontario.ca/document/land-transfer-tax" className="link" target="_blank" rel="noopener noreferrer">Ontario land transfer tax</a> and <a href="https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/" className="link" target="_blank" rel="noopener noreferrer">Toronto municipal land transfer tax</a>. See also <A to="/insights/costs-of-buying-a-home-in-brampton" className="link">what buying a home in Brampton costs</A>.</p>
          </div>
        </section>
      </div>

      <CtaBand heading="Have the agreement read before it is firm." />
    </>
  )
}

function TaxTable({ caption, t, reliefLabel }: { caption: string; t: TaxResult; reliefLabel: string }) {
  return (
    <table className="w-full border-collapse text-left text-[0.9375rem] [font-variant-numeric:tabular-nums]">
      <caption className="mb-3 text-left font-serif text-[1.5rem] leading-tight">{caption}</caption>
      <thead>
        <tr className="text-[0.8125rem] text-subtle">
          <th scope="col" className="pb-2 font-normal">Portion of the price</th>
          <th scope="col" className="pb-2 font-normal">Rate</th>
          <th scope="col" className="pb-2 text-right font-normal">Tax</th>
        </tr>
      </thead>
      <tbody>
        {t.rows.map((r) => (
          <tr key={r.from} className="border-t border-ink/15">
            <td className="py-2 pr-4">{money(r.from)} to {money(r.to)}</td>
            <td className="py-2 pr-4">{pct(r.rate)}</td>
            <td className="py-2 text-right">{money(r.amount)}</td>
          </tr>
        ))}
        {t.relief > 0 && (
          <tr className="border-t border-ink/15">
            <td colSpan={2} className="py-2 pr-4">{reliefLabel}</td>
            <td className="py-2 text-right">−{money(t.relief)}</td>
          </tr>
        )}
        <tr className="border-t border-ink font-medium">
          <th scope="row" colSpan={2} className="py-2 font-medium">Tax payable</th>
          <td className="py-2 text-right">{money(t.net)}</td>
        </tr>
      </tbody>
    </table>
  )
}
