/**
 * Funding programmes shown on /services/startup-grants-funding.
 *
 * Language-neutral facts only. Names, descriptions, eligibility, repayment and source notes are
 * translated: `funding` namespace, `items.<id>`. A backend can replace this array by returning the
 * same shape.
 *
 * TO UPDATE A PROGRAMME: re-read its official page, change the fields that moved (and the matching
 * text in both locales), then set `lastVerified` to the day you checked. Never fill a gap with a
 * guess: use null, and the page says "Not published".
 *
 * fundingType        'grant' | 'loan' | 'repayable' (repayable contribution) | 'equity'
 * fundingAmount      { max, min? } in `currency`, or null when no figure is officially published
 * startupStages      our reading of the published criteria, for filtering only
 * industries         'all', or 'tech' where the provider limits the programme to technology
 * location           'CA' (all of Canada) | 'ON' | 'AB'
 * applicationStatus  'open'    the provider states it is accepting applications
 *                    'local'   accepted by local centres or lenders, so timing varies
 *                    'confirm' the provider publishes no explicit open/closed status
 *                    'closed'  the provider states it is closed
 *                    'indirect' invests through funds: startups do not apply to it
 * deadline           ISO date, or null when none is published
 * verification       'official' read on the provider's own page
 *                    'partial'  the main official page could not be read in full; see sourceNotes
 */
export const fundingProgrammes = [
  {
    id: 'nrc-irap',
    fundingType: 'grant',
    fundingAmount: null,
    currency: 'CAD',
    startupStages: ['seed', 'early', 'expansion'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'confirm',
    deadline: null,
    officialUrl: 'https://nrc.canada.ca/en/support-technology-innovation/financial-support-technology-innovation',
    lastVerified: '2026-12-18',
    verification: 'partial',
  },
  {
    id: 'starter-company-plus',
    fundingType: 'grant',
    fundingAmount: { max: 5000 },
    currency: 'CAD',
    startupStages: ['idea', 'preseed', 'seed'],
    industries: 'all',
    location: 'ON',
    applicationStatus: 'local',
    deadline: null,
    officialUrl: 'https://www.ontario.ca/page/starter-company-plus',
    lastVerified: '2026-12-18',
    verification: 'partial',
  },
  {
    id: 'alberta-venture-development',
    fundingType: 'grant',
    fundingAmount: { max: 150000 },
    currency: 'CAD',
    startupStages: ['seed', 'early'],
    industries: 'tech',
    location: 'AB',
    applicationStatus: 'open',
    deadline: null,
    officialUrl: 'https://albertainnovates.ca/funding/venture-development-grant',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'canexport-smes',
    fundingType: 'grant',
    fundingAmount: { max: 50000 },
    currency: 'CAD',
    startupStages: ['early', 'expansion'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'closed',
    deadline: null,
    officialUrl: 'https://www.tradecommissioner.gc.ca/en/our-solutions/funding-financing-international-business/canexport-smes.html',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'csbfp',
    fundingType: 'loan',
    fundingAmount: { max: 1150000 },
    currency: 'CAD',
    startupStages: ['preseed', 'seed', 'early', 'expansion'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'local',
    deadline: null,
    officialUrl: 'https://ised-isde.canada.ca/site/canada-small-business-financing-program/en',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'futurpreneur',
    fundingType: 'loan',
    fundingAmount: { max: 75000 },
    currency: 'CAD',
    startupStages: ['idea', 'preseed', 'seed', 'early'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'confirm',
    deadline: null,
    officialUrl: 'https://futurpreneur.ca/en/offering/core-startup/',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'women-loan-fund',
    fundingType: 'loan',
    fundingAmount: { max: 50000 },
    currency: 'CAD',
    startupStages: ['preseed', 'seed', 'early', 'expansion'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'open',
    deadline: null,
    officialUrl: 'https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/women-entrepreneurship-strategy/women-entrepreneurship-loan-fund',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'bdc-startup',
    fundingType: 'loan',
    fundingAmount: { max: 150000 },
    currency: 'CAD',
    startupStages: ['seed', 'early'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'confirm',
    deadline: null,
    officialUrl: 'https://www.bdc.ca/en/financing/starting-business-loan',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'bdc-small-business',
    fundingType: 'loan',
    fundingAmount: { max: 350000 },
    currency: 'CAD',
    startupStages: ['early', 'expansion'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'confirm',
    deadline: null,
    officialUrl: 'https://www.bdc.ca/en/financing/small-business-loan',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'feddev-ontario',
    fundingType: 'repayable',
    fundingAmount: { min: 125000, max: 10000000 },
    currency: 'CAD',
    startupStages: ['expansion'],
    industries: 'all',
    location: 'ON',
    applicationStatus: 'open',
    deadline: null,
    officialUrl: 'https://feddev-ontario.canada.ca/en/funding-southern-ontario/funding-businesses-southern-ontario-what-we-support',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'bdc-capital',
    fundingType: 'equity',
    fundingAmount: null,
    currency: 'CAD',
    startupStages: ['seed', 'early', 'expansion'],
    industries: 'tech',
    location: 'CA',
    applicationStatus: 'confirm',
    deadline: null,
    officialUrl: 'https://www.bdc.ca/en/bdc-capital/venture-capital',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
  {
    id: 'early-growth-strategy',
    fundingType: 'equity',
    fundingAmount: null,
    currency: 'CAD',
    startupStages: ['preseed', 'seed', 'early', 'expansion'],
    industries: 'all',
    location: 'CA',
    applicationStatus: 'indirect',
    deadline: null,
    officialUrl: 'https://ised-isde.canada.ca/site/ised/en/programs-and-initiatives/canadas-early-and-growth-stage-investment-strategy',
    lastVerified: '2026-12-18',
    verification: 'official',
  },
]

/** Filter vocabulary, in display order. Labels: `funding` namespace, `finder.options.<filter>.<value>`. */
export const fundingFilters = {
  type: ['grant', 'loan', 'repayable', 'equity'],
  stage: ['idea', 'preseed', 'seed', 'early', 'expansion'],
  location: ['ON', 'AB', 'other'],
  amount: ['upTo50k', 'upTo350k', 'over350k', 'unpublished'],
  status: ['open', 'local', 'confirm', 'closed', 'indirect'],
}

const amountBand = ({ fundingAmount: a }) =>
  !a ? 'unpublished' : a.max <= 50000 ? 'upTo50k' : a.max <= 350000 ? 'upTo350k' : 'over350k'

const tests = {
  type: (p, v) => p.fundingType === v,
  stage: (p, v) => p.startupStages.includes(v),
  // National programmes apply everywhere; 'other' means a province or territory with no entry of its own yet.
  location: (p, v) => p.location === 'CA' || p.location === v,
  amount: (p, v) => amountBand(p) === v,
  status: (p, v) => p.applicationStatus === v,
}

/** Programmes matching every active filter, those open to applications first. Empty values are ignored. */
export function filterProgrammes(programmes, filters = {}) {
  const active = Object.entries(filters).filter(([k, v]) => v && tests[k])
  const rank = (p) => fundingFilters.status.indexOf(p.applicationStatus)
  return programmes.filter((p) => active.every(([k, v]) => tests[k](p, v))).sort((a, b) => rank(a) - rank(b))
}
