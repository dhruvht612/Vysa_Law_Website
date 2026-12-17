// Run: node --experimental-strip-types scripts/check-closing-costs.ts
// Figures worked by hand from the published bands.
import assert from 'node:assert/strict'
import { bandTax, estimate, parseMoney, ONTARIO_BANDS, TORONTO_BANDS } from '../src/lib/closingCosts.ts'

assert.equal(bandTax(800_000, ONTARIO_BANDS).gross, 12_475)
assert.equal(bandTax(500_000, ONTARIO_BANDS).gross, 6_475)
assert.equal(bandTax(50_000, ONTARIO_BANDS).gross, 250)
assert.equal(bandTax(0, ONTARIO_BANDS).gross, 0)
assert.equal(bandTax(3_500_000, ONTARIO_BANDS).gross, 73_975)
assert.equal(bandTax(3_500_000, TORONTO_BANDS).gross, 78_975)

// First-time relief never goes below zero.
assert.equal(bandTax(300_000, ONTARIO_BANDS, 4_000).net, 0)
assert.equal(bandTax(800_000, ONTARIO_BANDS, 4_000).net, 8_475)

const t = estimate(800_000, { toronto: true, firstTime: true, other: [1_500, NaN, -5, 300] })
assert.equal(t.ontario.net, 8_475)
assert.equal(t.toronto?.net, 8_000)
assert.equal(t.other, 1_800)
assert.equal(t.total, 18_275)
assert.equal(estimate(800_000, { toronto: false, firstTime: false, other: [] }).toronto, null)

assert.equal(parseMoney('$1,234,500'), 1_234_500)
assert.equal(parseMoney(''), 0)
assert.ok(Number.isNaN(parseMoney('12abc')))

console.log('closing cost checks passed')
