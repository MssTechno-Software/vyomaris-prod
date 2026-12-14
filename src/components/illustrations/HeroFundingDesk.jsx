import { useTranslation } from 'react-i18next'
import Piece from './Piece'

/**
 * Companion to HeroWorkbench (same flat, desk-of-documents style and palette):
 * a funding application in progress, its eligibility checklist and project budget.
 */
const F = "'Geist Variable', system-ui, sans-serif"
const C = { ink: '#202c30', muted: '#52605c', ivory: '#f8f5ed', sage: '#e6eee8', line: '#dcd7cb', forest: '#174b43', emerald: '#397d68', navy: '#243747', champ: '#d8bc8a', champSoft: '#f1e6d1', bronze: '#7a5a28', mint: '#8fc9b4' }

function Check({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="14" height="14" rx="4" fill={C.forest} />
      <path d="M3.5 7.2l2.4 2.4 4.6-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

export default function HeroFundingDesk({ className = '', animated = true }) {
  const { t } = useTranslation('home')
  return (
    <svg viewBox="0 0 600 560" className={className} role="img" aria-labelledby="hf-t" fontFamily={F}>
      <title id="hf-t">{t('art.funding.title')}</title>

      {/* Eligibility checklist */}
      <Piece i={1} animated={animated} transform="translate(352 58) rotate(4)">
        <rect width="212" height="196" rx="16" fill={C.ivory} />
        <text x="22" y="38" fontSize="14.5" fontWeight="600" fill={C.ink}>{t('art.funding.eligibility')}</text>
        <text x="22" y="56" fontSize="11" fill={C.muted}>{t('art.funding.program')}</text>
        <line x1="22" y1="70" x2="190" y2="70" stroke={C.line} />
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(0 ${88 + r * 28})`}>
            <Check x={22} y={0} />
            <rect x="46" y="4" width={[120, 96, 132][r]} height="6" rx="3" fill={C.ink} opacity=".25" />
          </g>
        ))}
        <g transform="translate(22 172)">
          <rect width="14" height="14" rx="4" fill="none" stroke={C.emerald} strokeWidth="1.6" />
          <rect x="24" y="4" width="104" height="6" rx="3" fill={C.ink} opacity=".15" />
        </g>
      </Piece>

      {/* Funding application (primary artefact) */}
      <Piece i={0} animated={animated} transform="translate(36 96) rotate(-4)">
        <rect width="320" height="330" rx="16" fill="#fff" />
        <path d="M16 0h288a16 16 0 0 1 16 16v34H0V16A16 16 0 0 1 16 0z" fill={C.champ} />
        <text x="22" y="32" fontSize="15" fontWeight="600" fill={C.ink}>{t('art.funding.application')}</text>
        <text x="22" y="80" fontSize="11" fontWeight="600" fill={C.bronze}>{t('art.funding.summary')}</text>
        <rect x="22" y="90" width="276" height="54" rx="9" fill={C.champSoft} />
        <rect x="36" y="105" width="210" height="6" rx="3" fill={C.bronze} opacity=".35" />
        <rect x="36" y="121" width="150" height="6" rx="3" fill={C.bronze} opacity=".35" />
        <rect x="22" y="162" width="78" height="6" rx="3" fill={C.ink} opacity=".4" />
        <rect x="22" y="174" width="132" height="26" rx="7" fill={C.ivory} stroke={C.line} />
        <rect x="34" y="184" width="70" height="6" rx="3" fill={C.ink} opacity=".3" />
        <rect x="166" y="162" width="62" height="6" rx="3" fill={C.ink} opacity=".4" />
        <rect x="166" y="174" width="132" height="26" rx="7" fill={C.ivory} stroke={C.line} />
        <rect x="178" y="184" width="58" height="6" rx="3" fill={C.ink} opacity=".3" />
        <rect x="22" y="216" width="94" height="6" rx="3" fill={C.ink} opacity=".4" />
        <rect x="22" y="228" width="276" height="26" rx="7" fill={C.ivory} stroke={C.line} />
        <rect x="34" y="238" width="150" height="6" rx="3" fill={C.ink} opacity=".3" />
        <text x="22" y="284" fontSize="11" fill={C.muted}>{t('art.funding.section')}</text>
        <rect x="22" y="294" width="210" height="8" rx="4" fill={C.sage} />
        <rect x="22" y="294" width="168" height="8" rx="4" fill={C.emerald} />
        <rect x="250" y="282" width="48" height="28" rx="14" fill={C.forest} />
        <path d="M266 296l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Piece>

      {/* Project budget */}
      <Piece i={2} animated={animated} transform="translate(322 300) rotate(-2.5)">
        <rect width="240" height="190" rx="16" fill={C.navy} />
        <text x="22" y="36" fontSize="14" fontWeight="600" fill="#fff">{t('art.funding.budget')}</text>
        <text x="22" y="54" fontSize="10.5" fill="#fff" opacity=".6">{t('art.funding.costs')}</text>
        {[[0, 52, 30], [1, 74, 40], [2, 96, 48], [3, 82, 44]].map(([q, total, share]) => (
          <g key={q} transform={`translate(${30 + q * 50} 0)`}>
            <rect x="0" y={160 - total} width="26" height={total} rx="5" fill={C.emerald} />
            <rect x="0" y={160 - total} width="26" height={share} rx="5" fill={C.champ} />
          </g>
        ))}
        <line x1="22" y1="162" x2="218" y2="162" stroke="#fff" strokeOpacity=".2" />
        <circle cx="28" cy="176" r="4" fill={C.champ} /><text x="38" y="180" fontSize="10" fill="#fff" opacity=".7">{t('art.funding.programShare')}</text>
        <circle cx="128" cy="176" r="4" fill={C.emerald} /><text x="138" y="180" fontSize="10" fill="#fff" opacity=".7">{t('art.funding.yourShare')}</text>
      </Piece>

      {/* Shortlist tab */}
      <Piece i={3} animated={animated} transform="translate(62 462) rotate(-5)">
        <rect width="196" height="44" rx="22" fill={C.champ} />
        <circle cx="30" cy="22" r="8" fill="none" stroke={C.ink} strokeWidth="2" opacity=".85" />
        <path d="M27 22l2.4 2.4 4-4.6" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
        <text x="50" y="27" fontSize="13.5" fontWeight="600" fill={C.ink}>{t('art.funding.shortlist')}</text>
      </Piece>
    </svg>
  )
}
