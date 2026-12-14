/*
 * SR&ED rules used by the estimator. Every figure here was read from an official source on
 * 2026-12-14 (URLs below). Anything that could not be confirmed carries `confirm: true` and is
 * shown to the visitor as "requires confirmation" instead of being presented as settled.
 *
 * To update a rate: change it here, update `source`/`checked`, and re-run `npm test`.
 */

const CRA = 'https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program'
const PROV = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/provincial-territorial-corporation-tax'

export const CHECKED = '2026-12-14'

/* Tax years beginning after this date use the Budget 2025 rules (Bill C-15, Royal Assent March 26, 2026). */
export const NEW_RULES_FROM = '2024-12-16'

export const FEDERAL = {
  source: `${CRA}/sred-claim/investment-tax-credit.html`,
  enhancedRate: 0.35, // CCPCs (and ECPCs for new-rule years) on qualified expenditures up to the expenditure limit
  basicRate: 0.15, // above the limit, and for all other corporations
  refund: {
    enhancedCurrent: 1, // 100% refundable: current expenditures within the limit
    enhancedCapital: 0.4, // 40% refundable: capital expenditures within the limit
    basicQualifying: 0.4, // 40% refundable: basic-rate ITC of a qualifying corporation
  },
  // Expenditure limit and its taxable-capital (CCPC) or average-revenue (ECPC) phase-out band.
  limits: {
    old: { limit: 3_000_000, from: 10_000_000, to: 50_000_000 },
    new: { limit: 6_000_000, from: 15_000_000, to: 75_000_000 },
  },
  // The CRA pages state the thresholds but not the formula; a straight-line reduction across the
  // band is assumed (as in s.127(10.2) of the Income Tax Act).
  phaseOutConfirm: true,
  proxyRate: 0.55, // prescribed proxy amount: 55% of the salary base (since 2014)
  proxySource: `${CRA}/prescribed-proxy-amount-policy.html`,
  // 80% of arm's-length contract payments count (enacted Dec 14, 2012). The current CRA policy page
  // quotes it only in its revision history, so it is shown as requiring confirmation.
  contractShare: 0.8,
  contractConfirm: true,
  contractSource: `${CRA}/assistance-contract-payments-policy.html`,
}

/*
 * Provincial and territorial credits. `kind`:
 *   'flat'    – one rate; `refundable` share (1 = fully, 0.5 = half)
 *   'limited' – refundable up to a limit for eligible corporation types, non-refundable above it
 *   'ontario' – OITC (refundable, limited) + ORDTC (non-refundable)
 *   'alberta' – Innovation Employment Grant (a grant, not a tax credit)
 *   'unverified' – a credit exists but its rules could not be confirmed
 *   'none'    – no SR&ED-type credit
 */
export const PROVINCES = {
  AB: {
    kind: 'alberta',
    source: 'https://www.alberta.ca/innovation-employment-grant',
    baseRate: 0.08, // on spending up to the base level (average of the previous two years)
    incrementalRate: 0.2, // on spending above the base level
    cap: 4_000_000, // benefits apply to up to $4M of annual R&D spending
    phaseOut: { from: 10_000_000, to: 50_000_000 }, // taxable capital
    phaseOutConfirm: true,
  },
  BC: {
    kind: 'limited',
    source: `${PROV}/british-columbia-provincial-corporation-tax/british-columbia-scientific-research-experimental-development-tax-credit.html`,
    rate: 0.1,
    // Refundable for CCPCs (and ECPCs for new-rule years) up to the expenditure limit, which BC
    // aligns with the federal limit; the page does not print the amount, so this needs confirmation.
    refundableFor: ['ccpc', 'ecpc'],
    limit: 'federal',
    limitConfirm: true,
  },
  MB: {
    kind: 'flat',
    source: `${PROV}/manitoba-provincial-corporation-tax/manitoba-research-development-tax-credit.html`,
    rate: 0.15,
    refundable: 0.5, // 50% refundable (fully refundable only for eligible research-institute contracts)
  },
  NB: { kind: 'flat', source: `${PROV}/new-brunswick-provincial-corporation-tax/new-brunswick-research-development-tax-credit.html`, rate: 0.15, refundable: 1 },
  NL: { kind: 'flat', source: `${PROV}/newfoundland-labrador-provincial-corporation-tax/newfoundland-labrador-research-development-tax-credit.html`, rate: 0.15, refundable: 1 },
  NS: { kind: 'flat', source: `${PROV}/nova-scotia-provincial-corporation-tax/nova-scotia-research-development-tax-credit.html`, rate: 0.15, refundable: 1 },
  NT: { kind: 'none', source: `${PROV}/northwest-territories-territorial-corporation-tax.html` },
  NU: { kind: 'none', source: `${PROV}/nunavut-territorial-corporation-tax.html` },
  ON: {
    kind: 'ontario',
    oitc: {
      source: `${PROV}/ontario-provincial-corporation-tax/ontario-innovation-tax-credit.html`,
      rate: 0.08,
      limit: 3_000_000,
      income: { from: 500_000, to: 800_000 }, // previous-year taxable income (with associated corporations)
      capital: { from: 25_000_000, to: 50_000_000 }, // previous-year specified capital
      phaseOutConfirm: true, // both reductions assumed straight-line and combined by multiplication
    },
    ordtc: {
      source: `${PROV}/ontario-provincial-corporation-tax/ontario-research-development-tax-credit.html`,
      rate: 0.035,
    },
  },
  PE: { kind: 'none', source: `${PROV}/prince-edward-island-provincial-corporation-tax.html` },
  QC: { kind: 'unverified', source: 'https://www.revenuquebec.ca/en/businesses/tax-credits/research-and-development-salary-tax-credit/' },
  SK: {
    kind: 'limited',
    source: `${PROV}/saskatchewan-provincial-corporation-tax/saskatchewan-research-development-tax-credit.html`,
    rate: 0.1,
    refundableFor: ['ccpc'],
    limit: { old: 1_000_000, new: 2_000_000 }, // refundable portion: first $1M / $2M (2026 budget, retroactive)
    limitConfirm: true, // the CRA page still also states a $1M combined yearly maximum
  },
  YT: {
    kind: 'flat',
    source: `${PROV}/yukon-territorial-corporation-tax/yukon-research-development-tax-credit.html`,
    rate: 0.15,
    refundable: 1, // a further 5% on amounts paid to Yukon University is not modelled
  },
}

export const PROVINCE_CODES = ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT']
