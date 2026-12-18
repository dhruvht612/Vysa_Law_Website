// Land transfer tax for a home in Ontario. Pure functions, no imports, so scripts/check-closing-costs.ts can run it with plain node.
// Rates as published by the Government of Ontario and the City of Toronto (Toronto's brackets over $3 million as shown
// on the City's MLTT page in December 2026; they changed again on April 1, 2026).
// The firm must confirm these before launch and whenever either government changes them.
// Sources: https://www.ontario.ca/document/land-transfer-tax and https://www.toronto.ca/services-payments/property-taxes-utilities/municipal-land-transfer-tax-mltt/

export const RATES_AS_OF = 'December 2026'

/** [upper limit of the band, rate]. Last band runs to Infinity. */
export type Band = readonly [number, number]

/** Ontario rates for land with one or two single-family residences. */
export const ONTARIO_BANDS: Band[] = [[55_000, 0.005], [250_000, 0.01], [400_000, 0.015], [2_000_000, 0.02], [Infinity, 0.025]]
export const TORONTO_BANDS: Band[] = [
  [55_000, 0.005], [250_000, 0.01], [400_000, 0.015], [2_000_000, 0.02], [3_000_000, 0.025],
  [4_000_000, 0.044], [5_000_000, 0.0545], [10_000_000, 0.065], [20_000_000, 0.0755], [Infinity, 0.086],
]
export const ONTARIO_FIRST_TIME_REFUND = 4_000
export const TORONTO_FIRST_TIME_REBATE = 4_475

export interface BandRow { from: number; to: number; rate: number; amount: number }
export interface TaxResult { rows: BandRow[]; gross: number; relief: number; net: number }

const cents = (n: number) => Math.round(n * 100) / 100

export function bandTax(price: number, bands: Band[], relief = 0): TaxResult {
  const rows: BandRow[] = []
  let from = 0
  for (const [to, rate] of bands) {
    if (price <= from) break
    const top = Math.min(price, to)
    rows.push({ from, to: top, rate, amount: cents((top - from) * rate) })
    from = to
  }
  const gross = cents(rows.reduce((s, r) => s + r.amount, 0))
  const applied = Math.min(relief, gross)
  return { rows, gross, relief: applied, net: cents(gross - applied) }
}

export interface Estimate { ontario: TaxResult; toronto: TaxResult | null; other: number; total: number }

export function estimate(price: number, opts: { toronto: boolean; firstTime: boolean; other: number[] }): Estimate {
  const ontario = bandTax(price, ONTARIO_BANDS, opts.firstTime ? ONTARIO_FIRST_TIME_REFUND : 0)
  const toronto = opts.toronto ? bandTax(price, TORONTO_BANDS, opts.firstTime ? TORONTO_FIRST_TIME_REBATE : 0) : null
  const other = cents(opts.other.filter((n) => Number.isFinite(n) && n > 0).reduce((s, n) => s + n, 0))
  return { ontario, toronto, other, total: cents(ontario.net + (toronto?.net ?? 0) + other) }
}

/** "$1,234,500" or "1234500" -> 1234500; anything unreadable -> NaN. Empty -> 0. */
export function parseMoney(s: string): number {
  const t = s.replace(/[$,\s]/g, '')
  if (t === '') return 0
  return /^\d+(\.\d{1,2})?$/.test(t) ? Number(t) : NaN
}
