import { useTranslation } from 'react-i18next'
import Piece from './Piece'

/**
 * Companion to HeroWorkbench and HeroFundingDesk (same flat, desk-of-documents style and palette):
 * a financial model, the capital plan it supports and a valuation range.
 */
const F = "'Geist Variable', system-ui, sans-serif"
const C = { ink: '#202c30', muted: '#52605c', ivory: '#f8f5ed', sage: '#e6eee8', line: '#dcd7cb', forest: '#174b43', emerald: '#397d68', champ: '#d8bc8a', champSoft: '#f1e6d1', bronze: '#7a5a28' }

// Capital mix as shares of one ring (they add up to 1)
const MIX = [[0.5, C.forest], [0.3, C.emerald], [0.2, C.champ]]
const R = 34
const RING = 2 * Math.PI * R

export default function HeroFinanceDesk({ className = '', animated = true }) {
  const { t } = useTranslation('home')
  const mix = t('art.finance.mix', { returnObjects: true })
  let offset = 0
  return (
    <svg viewBox="0 0 600 560" className={className} role="img" aria-labelledby="hfi-t" fontFamily={F}>
      <title id="hfi-t">{t('art.finance.title')}</title>

      {/* Capital plan */}
      <Piece i={1} animated={animated} transform="translate(344 62) rotate(4)">
        <rect width="222" height="204" rx="16" fill={C.ivory} />
        <text x="22" y="38" fontSize="14.5" fontWeight="600" fill={C.ink}>{t('art.finance.capital')}</text>
        <line x1="22" y1="52" x2="200" y2="52" stroke={C.line} />
        <g transform="translate(66 126) rotate(-90)">
          {MIX.map(([share, color]) => {
            const ring = <circle key={color} r={R} fill="none" stroke={color} strokeWidth="18" strokeDasharray={`${share * RING - 3} ${RING}`} strokeDashoffset={-offset * RING} />
            offset += share
            return ring
          })}
        </g>
        {mix.map((label, i) => (
          <g key={label} transform={`translate(124 ${96 + i * 28})`}>
            <circle r="4.5" fill={MIX[i][1]} />
            <text x="11" y="4" fontSize="10.5" fill={C.ink}>{label}</text>
          </g>
        ))}
      </Piece>

      {/* Financial model (primary artefact) */}
      <Piece i={0} animated={animated} transform="translate(36 96) rotate(-4)">
        <rect width="320" height="330" rx="16" fill="#fff" />
        <path d="M16 0h288a16 16 0 0 1 16 16v34H0V16A16 16 0 0 1 16 0z" fill={C.forest} />
        <text x="22" y="32" fontSize="15" fontWeight="600" fill="#fff">{t('art.finance.model')}</text>
        <text x="22" y="78" fontSize="11" fontWeight="600" fill={C.bronze}>{t('art.finance.scenario')}</text>
        <rect x="22" y="90" width="276" height="122" rx="9" fill={C.ivory} />
        {[118, 146, 174].map((y) => <line key={y} x1="36" y1={y} x2="284" y2={y} stroke={C.line} />)}
        {[34, 46, 58, 72, 88].map((h, i) => <rect key={h} x={44 + i * 50} y={202 - h} width="26" height={h} rx="5" fill={i === 4 ? C.champ : C.sage} />)}
        <polyline points="57,178 107,168 157,150 207,136 257,108" fill="none" stroke={C.emerald} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="257" cy="108" r="4.5" fill="#fff" stroke={C.emerald} strokeWidth="2.2" />
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(22 ${232 + r * 28})`}>
            <rect width={[84, 66, 96][r]} height="6" rx="3" fill={C.ink} opacity=".4" />
            {[0, 1, 2].map((c) => <rect key={c} x={134 + c * 50} width="34" height="6" rx="3" fill={r === 2 ? C.emerald : C.ink} opacity={r === 2 ? 0.9 : 0.2} />)}
            <line y1="17" x2="276" y2="17" stroke={C.sage} />
          </g>
        ))}
      </Piece>

      {/* Valuation range */}
      <Piece i={2} animated={animated} transform="translate(306 316) rotate(-2.5)">
        <rect width="258" height="158" rx="16" fill="#fff" />
        <path d="M16 0h226a16 16 0 0 1 16 16v30H0V16A16 16 0 0 1 16 0z" fill={C.champ} />
        <text x="20" y="29" fontSize="14" fontWeight="600" fill={C.ink}>{t('art.finance.valuation')}</text>
        {[[30, 120], [62, 138], [46, 104]].map(([x, w], i) => (
          <g key={x} transform={`translate(20 ${64 + i * 20})`}>
            <rect width="218" height="8" rx="4" fill={C.sage} />
            <rect x={x} width={w} height="8" rx="4" fill={[C.emerald, C.forest, C.champ][i]} />
          </g>
        ))}
        <line x1="132" y1="56" x2="132" y2="122" stroke={C.bronze} strokeDasharray="3 4" />
        <text x="20" y="142" fontSize="10.5" fill={C.muted}>{t('art.finance.low')}</text>
        <text x="238" y="142" fontSize="10.5" fill={C.muted} textAnchor="end">{t('art.finance.high')}</text>
      </Piece>

      {/* Summary tab */}
      <Piece i={3} animated={animated} transform="translate(62 462) rotate(-5)">
        <rect width="206" height="44" rx="22" fill={C.champ} />
        <path d="M22 29V21M30 29V15M38 29V19" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" opacity=".85" />
        <text x="54" y="27" fontSize="13" fontWeight="600" fill={C.ink}>{t('art.finance.ready')}</text>
      </Piece>
    </svg>
  )
}
