// Run with `npm test` (Node's built-in test runner; no extra dependencies).
// Expected values are worked by hand from the rates in rules.js; the working is in each comment.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estimateSred, expenditureLimit, money, phaseFactor } from './calculate.js'

const near = (actual, expected, msg) => assert.ok(Math.abs(actual - expected) < 0.01, `${msg ?? ''} expected ${expected}, got ${actual}`)
const base = { corpType: 'ccpc', rules: 'new', qualifying: true, taxableCapital: 0, priorTaxableIncome: 0, salaries: 0, contractors: 0, materials: 0, capital: 0, assistance: 0 }

test('input sanitising: blanks, negatives, text and thousands separators', () => {
  assert.equal(money(''), 0)
  assert.equal(money('-500'), 0)
  assert.equal(money(-500), 0)
  assert.equal(money('abc'), 0)
  assert.equal(money(Infinity), 0)
  assert.equal(money('1,250,000'), 1_250_000)
  assert.equal(money('$ 2 000'), 2000)
  const r = estimateSred({ ...base, province: 'PE', salaries: -100_000, materials: 'x' })
  assert.equal(r.total, 0)
})

test('phase-out is straight-line across the band', () => {
  assert.equal(phaseFactor(0, { from: 10, to: 50 }), 1)
  assert.equal(phaseFactor(30, { from: 10, to: 50 }), 0.5)
  assert.equal(phaseFactor(80, { from: 10, to: 50 }), 0)
  // new rules: $6M reduced across $15M–$75M → $45M capital = half
  near(expenditureLimit({ corpType: 'ccpc', rules: 'new', measure: 45_000_000 }), 3_000_000)
  // old rules: $3M reduced across $10M–$50M → $30M capital = half
  near(expenditureLimit({ corpType: 'ccpc', rules: 'old', measure: 30_000_000 }), 1_500_000)
  // ECPCs only get the enhanced limit for tax years beginning after Dec 15, 2024
  near(expenditureLimit({ corpType: 'ecpc', rules: 'old', measure: 0 }), 0)
  near(expenditureLimit({ corpType: 'ecpc', rules: 'new', measure: 0 }), 6_000_000)
  near(expenditureLimit({ corpType: 'other', rules: 'new', measure: 0 }), 0)
})

test('PEI CCPC (no provincial credit): salaries + proxy at 35%, fully refundable', () => {
  // QE = 100,000 + 55% proxy 55,000 = 155,000 → 35% = 54,250
  const r = estimateSred({ ...base, province: 'PE', salaries: 100_000 })
  near(r.expenditures.qualified, 155_000)
  near(r.federal.total, 54_250)
  near(r.refundable, 54_250)
  near(r.provincial.total, 0)
})

test('contractors count at 80%, materials at 100%, assistance reduces the base', () => {
  // QE = 100,000 + 55,000 + 80% × 50,000 + 20,000 − 15,000 = 200,000 → 70,000
  const r = estimateSred({ ...base, province: 'PE', salaries: 100_000, contractors: 50_000, materials: 20_000, assistance: 15_000 })
  near(r.expenditures.contracts, 40_000)
  near(r.expenditures.qualified, 200_000)
  near(r.federal.total, 70_000)
  near(r.expenditures.totalEntered, 170_000)
})

test('capital: eligible (40% refundable) only for years beginning after Dec 15, 2024', () => {
  // new rules: 100,000 capital × 35% = 35,000, of which 40% refundable = 14,000
  const n = estimateSred({ ...base, province: 'PE', capital: 100_000 })
  near(n.federal.total, 35_000)
  near(n.federal.refundable, 14_000)
  // old rules: capital excluded entirely
  const o = estimateSred({ ...base, province: 'PE', rules: 'old', capital: 100_000 })
  near(o.total, 0)
  assert.ok(o.flags.includes('capitalExcluded'))
})

test('non-CCPC: 15% basic rate, non-refundable', () => {
  // 155,000 × 15% = 23,250, all non-refundable
  const r = estimateSred({ ...base, province: 'PE', corpType: 'other', salaries: 100_000 })
  near(r.federal.total, 23_250)
  near(r.refundable, 0)
  near(r.nonRefundable, 23_250)
})

test('Ontario CCPC: OITC 8% (refundable) + ORDTC 3.5% (non-refundable), both reduce the federal base', () => {
  // QE = 500,000 + 275,000 + 80,000 (80% of 100,000) + 50,000 = 905,000
  // OITC = 8% × 905,000 = 72,400 ; ORDTC = 3.5% × (905,000 − 72,400) = 29,141
  // Federal base = 905,000 − 72,400 − 29,141 = 803,459 → 35% = 281,210.65
  const r = estimateSred({ ...base, province: 'ON', salaries: 500_000, contractors: 100_000, materials: 50_000, priorTaxableIncome: 300_000, taxableCapital: 5_000_000 })
  near(r.expenditures.qualified, 905_000)
  near(r.provincial.lines.find((l) => l.id === 'oitc').amount, 72_400)
  near(r.provincial.lines.find((l) => l.id === 'ordtc').amount, 29_141)
  near(r.federal.qualified, 803_459)
  near(r.federal.total, 281_210.65)
  near(r.total, 382_751.65)
  near(r.refundable, 353_610.65)
  near(r.range.low, 353_610.65)
  near(r.range.high, 382_751.65)
})

test('Ontario OITC limit phases out with prior-year taxable income', () => {
  // income 650,000 → (800k − 650k) / 300k = 0.5 → limit 1,500,000 → OITC 120,000
  // QE = 2,000,000 × 1.55 = 3,100,000 ; ORDTC = 3.5% × (3,100,000 − 120,000) = 104,300
  const r = estimateSred({ ...base, province: 'ON', salaries: 2_000_000, priorTaxableIncome: 650_000 })
  near(r.provincial.lines.find((l) => l.id === 'oitc').amount, 120_000)
  near(r.provincial.lines.find((l) => l.id === 'ordtc').amount, 104_300)
})

test('Nova Scotia: spending above the $6M limit earns 15%, 40% refundable for a qualifying corporation', () => {
  // QE = 4M + 2.2M + 0.5M + 0.8M = 7.5M ; NS 15% = 1,125,000 (refundable)
  // Federal base 6,375,000: 35% × 6M = 2,100,000 + 15% × 375,000 = 56,250 (40% → 22,500 refundable)
  const r = estimateSred({ ...base, province: 'NS', salaries: 4_000_000, contractors: 1_000_000, materials: 500_000 })
  near(r.provincial.total, 1_125_000)
  near(r.federal.enhanced, 2_100_000)
  near(r.federal.basic, 56_250)
  near(r.federal.refundable, 2_122_500)
  near(r.total, 3_281_250)
  near(r.refundable, 3_247_500)
  // the same company, not a qualifying corporation: the basic-rate portion is not refundable
  const nq = estimateSred({ ...base, province: 'NS', qualifying: false, salaries: 4_000_000, contractors: 1_000_000, materials: 500_000 })
  near(nq.federal.refundable, 2_100_000)
})

test('British Columbia: 10% refundable for a CCPC within the limit', () => {
  // QE 1,550,000 → BC 155,000 ; federal 35% × 1,395,000 = 488,250
  const r = estimateSred({ ...base, province: 'BC', salaries: 1_000_000 })
  near(r.provincial.refundable, 155_000)
  near(r.federal.total, 488_250)
  near(r.total, 643_250)
})

test('Saskatchewan: refundable on the first $2M, non-refundable above', () => {
  // QE 3,100,000 → 10% × 2M = 200,000 refundable + 10% × 1.1M = 110,000 non-refundable
  // federal 35% × (3,100,000 − 310,000) = 976,500
  const r = estimateSred({ ...base, province: 'SK', salaries: 2_000_000 })
  near(r.provincial.refundable, 200_000)
  near(r.provincial.nonRefundable, 110_000)
  near(r.federal.total, 976_500)
})

test('Manitoba: 15%, half refundable', () => {
  // QE 155,000 → 23,250 (11,625 refundable) ; federal 35% × 131,750 = 46,112.50
  const r = estimateSred({ ...base, province: 'MB', salaries: 100_000 })
  near(r.provincial.total, 23_250)
  near(r.provincial.refundable, 11_625)
  near(r.federal.total, 46_112.5)
})

test('Alberta Innovation Employment Grant: 8% to the base level, 20% above it', () => {
  // QE 155,000, base 50,000 → 8% × 50,000 + 20% × 105,000 = 25,000 ; federal 35% × 130,000 = 45,500
  const r = estimateSred({ ...base, province: 'AB', salaries: 100_000, albertaBase: 50_000 })
  near(r.provincial.total, 25_000)
  near(r.federal.total, 45_500)
  // no prior-year figure: cautious case, 8% on everything, flagged
  const c = estimateSred({ ...base, province: 'AB', salaries: 100_000, albertaBase: null })
  near(c.provincial.total, 12_400)
  assert.ok(c.flags.includes('albertaBase'))
})

test('Quebec: provincial credit not estimated, flagged for confirmation', () => {
  const r = estimateSred({ ...base, province: 'QC', salaries: 100_000 })
  near(r.provincial.total, 0)
  near(r.federal.total, 54_250)
  assert.ok(r.flags.includes('quebec'))
})
