import { FEDERAL, PROVINCES } from './rules.js'

/*
 * SR&ED estimate engine (pure: no UI, no i18n). Order of operations:
 *   1. Qualified expenditures: salaries + proxy amount (55% of salaries) + materials
 *      + 80% of arm's-length contracts + capital (new-rule years only) − assistance received.
 *   2. Provincial / territorial credit on those qualified expenditures.
 *   3. Provincial credits are government assistance, so they reduce the federal base.
 *   4. Federal ITC: 35% (eligible corporations, up to the expenditure limit) and 15% above it,
 *      split into refundable and non-refundable portions.
 * Everything returned is an estimate; `flags` lists the assumptions that apply to this result.
 */

/** Non-negative finite number, else 0. Empty strings, NaN, negatives and Infinity become 0. */
export const money = (v) => {
  const n = typeof v === 'string' ? Number(v.replace(/[\s,$]/g, '')) : Number(v)
  return Number.isFinite(n) && n > 0 ? n : 0
}

const clamp01 = (x) => Math.min(1, Math.max(0, x))
/** Straight-line reduction: 1 at or below `from`, 0 at or above `to`. */
export const phaseFactor = (value, { from, to }) => clamp01((to - value) / (to - from))
const round = (n) => Math.round(n * 100) / 100

/** Federal expenditure limit for the corporation, after the taxable-capital / revenue phase-out. */
export function expenditureLimit({ corpType, rules, measure }) {
  const enhanced = corpType === 'ccpc' || (corpType === 'ecpc' && rules === 'new')
  if (!enhanced) return 0
  const band = FEDERAL.limits[rules]
  return band.limit * phaseFactor(money(measure), band)
}

/** Split an amount across current and capital in proportion, keeping current-first where asked. */
const proRata = (amount, current, capital) => {
  const total = current + capital
  if (total <= 0) return { current: 0, capital: 0 }
  return { current: (amount * current) / total, capital: (amount * capital) / total }
}

function provincial(code, { qualified, corpType, rules, limit, taxableCapital, priorTaxableIncome, albertaBase }) {
  const p = PROVINCES[code]
  const out = { code, kind: p?.kind ?? 'none', lines: [], confirm: [] }
  if (!p || p.kind === 'none' || p.kind === 'unverified' || qualified <= 0) {
    if (p?.kind === 'unverified') out.confirm.push('quebec')
    return finish(out)
  }

  if (p.kind === 'flat') {
    const credit = p.rate * qualified
    out.lines.push({ id: 'provincial', rate: p.rate, base: qualified, amount: credit, refundable: credit * p.refundable })
  }

  if (p.kind === 'limited') {
    const eligible = p.refundableFor.includes(corpType) && !(corpType === 'ecpc' && rules !== 'new')
    const cap = p.limit === 'federal' ? limit : p.limit[rules]
    const refBase = eligible ? Math.min(qualified, cap) : 0
    out.lines.push({ id: 'provincialRefundable', rate: p.rate, base: refBase, amount: p.rate * refBase, refundable: p.rate * refBase })
    const rest = qualified - refBase
    if (rest > 0) out.lines.push({ id: 'provincialNonRefundable', rate: p.rate, base: rest, amount: p.rate * rest, refundable: 0 })
    if (p.limitConfirm) out.confirm.push(code === 'BC' ? 'bcLimit' : 'skLimit')
  }

  if (p.kind === 'ontario') {
    const { oitc, ordtc } = p
    const oLimit = oitc.limit * phaseFactor(money(priorTaxableIncome), oitc.income) * phaseFactor(money(taxableCapital), oitc.capital)
    const oBase = Math.min(qualified, oLimit)
    const oAmount = oitc.rate * oBase
    out.lines.push({ id: 'oitc', rate: oitc.rate, base: oBase, amount: oAmount, refundable: oAmount })
    // The OITC is itself assistance, so it reduces the ORDTC base.
    const rBase = Math.max(0, qualified - oAmount)
    out.lines.push({ id: 'ordtc', rate: ordtc.rate, base: rBase, amount: ordtc.rate * rBase, refundable: 0 })
    out.confirm.push('ontarioPhaseOut')
  }

  if (p.kind === 'alberta') {
    const spend = Math.min(qualified, p.cap)
    // No prior-year figure: assume the base equals this year's spending (8% on all of it: the cautious case).
    const base = albertaBase === null || albertaBase === undefined || albertaBase === '' ? spend : money(albertaBase)
    const atBase = Math.min(spend, base)
    const above = spend - atBase
    const factor = phaseFactor(money(taxableCapital), p.phaseOut)
    const grant = (p.baseRate * atBase + p.incrementalRate * above) * factor
    out.lines.push({ id: 'albertaGrant', rate: null, base: spend, amount: grant, refundable: grant })
    out.confirm.push('albertaPhaseOut')
    if (base === spend && (albertaBase === null || albertaBase === undefined || albertaBase === '')) out.confirm.push('albertaBase')
  }
  return finish(out)
}

function finish(out) {
  out.total = out.lines.reduce((s, l) => s + l.amount, 0)
  out.refundable = out.lines.reduce((s, l) => s + l.refundable, 0)
  out.nonRefundable = out.total - out.refundable
  return out
}

/**
 * @param {object} input
 * @param {string} input.province          two-letter code (see PROVINCE_CODES)
 * @param {'ccpc'|'ecpc'|'other'} input.corpType
 * @param {'new'|'old'} input.rules        tax year began after Dec 15, 2024 ('new') or before ('old')
 * @param {boolean} input.qualifying       CCPC whose prior-year taxable income was within its qualifying income limit
 * @param {number} input.taxableCapital    prior-year taxable capital employed in Canada (ECPC: 3-year average revenue)
 * @param {number} input.priorTaxableIncome  prior-year taxable income incl. associated corporations (Ontario OITC)
 * @param {number|null} input.albertaBase  average qualifying R&D spending over the previous two years (Alberta)
 * @param {number} input.salaries          SR&ED salaries of employees directly engaged (no bonuses or taxable benefits)
 * @param {number} input.contractors       arm's-length Canadian contractor payments for SR&ED
 * @param {number} input.materials         materials consumed or transformed in SR&ED
 * @param {number} input.capital           SR&ED capital expenditures (depreciable property, available for use)
 * @param {number} input.assistance        government and non-government assistance received for this work
 */
export function estimateSred(input) {
  const corpType = ['ccpc', 'ecpc', 'other'].includes(input.corpType) ? input.corpType : 'ccpc'
  const rules = input.rules === 'old' ? 'old' : 'new'
  const salaries = money(input.salaries)
  const contractorsEntered = money(input.contractors)
  const materials = money(input.materials)
  const capitalEntered = money(input.capital)
  const assistance = money(input.assistance)
  const qualifying = corpType === 'ccpc' && input.qualifying !== false

  // 1 ─ Qualified expenditures
  const proxy = FEDERAL.proxyRate * salaries
  const contracts = FEDERAL.contractShare * contractorsEntered
  const capital = rules === 'new' ? capitalEntered : 0 // capital is eligible again only after Dec 15, 2024
  const currentGross = salaries + proxy + materials + contracts
  const gross = currentGross + capital
  const assist = proRata(Math.min(assistance, gross), currentGross, capital)
  const current = currentGross - assist.current
  const capitalNet = capital - assist.capital
  const qualified = current + capitalNet

  // 2 ─ Provincial
  const limit = expenditureLimit({ corpType, rules, measure: input.taxableCapital })
  const prov = provincial(input.province, {
    qualified, corpType, rules, limit,
    taxableCapital: input.taxableCapital, priorTaxableIncome: input.priorTaxableIncome, albertaBase: input.albertaBase,
  })

  // 3 ─ Provincial credits reduce the federal base
  const provCut = proRata(Math.min(prov.total, qualified), current, capitalNet)
  const fedCurrent = current - provCut.current
  const fedCapital = capitalNet - provCut.capital
  const fedQualified = fedCurrent + fedCapital

  // 4 ─ Federal ITC. The limit is applied to current expenditures first (the more refundable kind).
  const enhCurrent = Math.min(fedCurrent, limit)
  const enhCapital = Math.min(fedCapital, limit - enhCurrent)
  const basicCurrent = fedCurrent - enhCurrent
  const basicCapital = fedCapital - enhCapital
  const enhanced = FEDERAL.enhancedRate * (enhCurrent + enhCapital)
  const enhancedRefundable = FEDERAL.enhancedRate * (enhCurrent * FEDERAL.refund.enhancedCurrent + enhCapital * FEDERAL.refund.enhancedCapital)
  const basic = FEDERAL.basicRate * (basicCurrent + basicCapital)
  const basicRefundable = qualifying ? basic * FEDERAL.refund.basicQualifying : 0
  const fedTotal = enhanced + basic
  const fedRefundable = enhancedRefundable + basicRefundable

  const flags = ['proxy', 'contract', 'provincialAssistance', 'singleProvince', 'associated']
  if (FEDERAL.phaseOutConfirm && limit > 0 && money(input.taxableCapital) > FEDERAL.limits[rules].from) flags.push('phaseOut')
  if (rules === 'old' && capitalEntered > 0) flags.push('capitalExcluded')
  if (corpType === 'ecpc' && rules === 'old') flags.push('ecpcOldRules')
  if (corpType === 'other') flags.push('nonRefundable')
  flags.push(...prov.confirm)

  const total = fedTotal + prov.total
  const refundable = fedRefundable + prov.refundable
  return {
    corpType, rules, province: input.province,
    expenditures: {
      salaries, proxy, materials, contractorsEntered, contracts, capitalEntered, capital, assistance: assist.current + assist.capital,
      totalEntered: salaries + contractorsEntered + materials + capitalEntered,
      qualified: round(qualified),
    },
    federal: {
      limit: round(limit), qualified: round(fedQualified),
      enhancedBase: round(enhCurrent + enhCapital), basicBase: round(basicCurrent + basicCapital),
      enhanced: round(enhanced), basic: round(basic),
      total: round(fedTotal), refundable: round(fedRefundable), nonRefundable: round(fedTotal - fedRefundable),
    },
    provincial: {
      kind: prov.kind,
      lines: prov.lines.map((l) => ({ ...l, base: round(l.base), amount: round(l.amount), refundable: round(l.refundable) })),
      total: round(prov.total), refundable: round(prov.refundable), nonRefundable: round(prov.nonRefundable),
    },
    total: round(total),
    refundable: round(refundable),
    nonRefundable: round(total - refundable),
    // The cash-refund figure is the low end; the high end adds credits that only reduce tax payable.
    range: { low: round(refundable), high: round(total) },
    flags,
  }
}
