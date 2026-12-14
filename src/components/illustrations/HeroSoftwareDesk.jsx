import { useTranslation } from 'react-i18next'
import Piece from './Piece'

/**
 * Companion to HeroWorkbench (same flat style and palette):
 * a custom business application dashboard, its source code and a passing release.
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

export default function HeroSoftwareDesk({ className = '', animated = true }) {
  const { t } = useTranslation('home')
  return (
    <svg viewBox="0 0 600 560" className={className} role="img" aria-labelledby="hs-t" fontFamily={F}>
      <title id="hs-t">{t('art.software.title')}</title>

      {/* Release card */}
      <Piece i={1} animated={animated} transform="translate(386 50) rotate(4)">
        <rect width="180" height="140" rx="16" fill="#fff" />
        <text x="20" y="34" fontSize="14" fontWeight="600" fill={C.ink}>{t('art.software.release')}</text>
        <rect x="118" y="20" width="44" height="20" rx="10" fill={C.sage} />
        <text x="140" y="34" fontSize="10" fontWeight="600" fill={C.forest} textAnchor="middle">{t('art.software.live')}</text>
        <line x1="20" y1="50" x2="160" y2="50" stroke={C.line} />
        <Check x={20} y={64} /><rect x="44" y="68" width="92" height="6" rx="3" fill={C.ink} opacity=".25" />
        <Check x={20} y={88} /><rect x="44" y="92" width="76" height="6" rx="3" fill={C.ink} opacity=".25" />
        <Check x={20} y={112} /><rect x="44" y="116" width="100" height="6" rx="3" fill={C.ink} opacity=".25" />
      </Piece>

      {/* Application dashboard (primary artefact) */}
      <Piece i={0} animated={animated} transform="translate(34 88) rotate(-4)">
        <rect width="350" height="300" rx="16" fill={C.ivory} />
        <circle cx="22" cy="22" r="5" fill={C.champ} /><circle cx="38" cy="22" r="5" fill={C.sage} /><circle cx="54" cy="22" r="5" fill={C.line} />
        <rect x="120" y="14" width="150" height="16" rx="8" fill="#fff" />
        <line x1="0" y1="42" x2="350" y2="42" stroke={C.line} />
        {/* sidebar */}
        <rect x="14" y="56" width="62" height="228" rx="10" fill="#fff" />
        <rect x="24" y="70" width="42" height="8" rx="4" fill={C.forest} />
        {[92, 110, 128, 146].map((y) => <rect key={y} x="24" y={y} width="34" height="6" rx="3" fill={C.ink} opacity=".2" />)}
        {/* KPI tiles */}
        {[0, 1, 2].map((k) => (
          <g key={k} transform={`translate(${88 + k * 86} 56)`}>
            <rect width="78" height="56" rx="10" fill="#fff" />
            <rect x="10" y="12" width="36" height="5" rx="2.5" fill={C.ink} opacity=".25" />
            <rect x="10" y="26" width={[48, 40, 54][k]} height="11" rx="4" fill={[C.forest, C.emerald, C.bronze][k]} opacity=".85" />
          </g>
        ))}
        {/* chart */}
        <rect x="88" y="122" width="250" height="162" rx="10" fill="#fff" />
        <text x="100" y="144" fontSize="11" fontWeight="600" fill={C.ink}>{t('art.software.orders')}</text>
        {[170, 200, 230, 260].map((y) => <line key={y} x1="100" y1={y} x2="326" y2={y} stroke={C.sage} />)}
        <path d="M100 262 L 132 250 L 164 254 L 196 228 L 228 234 L 260 206 L 292 210 L 326 178 L 326 272 L 100 272 Z" fill={C.mint} opacity=".35" />
        <polyline points="100,262 132,250 164,254 196,228 228,234 260,206 292,210 326,178" fill="none" stroke={C.emerald} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        {[[196, 228], [260, 206], [326, 178]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke={C.emerald} strokeWidth="2" />)}
      </Piece>

      {/* Code editor */}
      <Piece i={2} animated={animated} transform="translate(318 296) rotate(3)">
        <rect width="250" height="196" rx="16" fill={C.navy} />
        <circle cx="22" cy="22" r="5" fill={C.champ} /><circle cx="38" cy="22" r="5" fill={C.sage} opacity=".7" /><circle cx="54" cy="22" r="5" fill="#fff" opacity=".35" />
        <text x="172" y="26" fontSize="10.5" fill="#fff" opacity=".55">orders.ts</text>
        {[
          [0, [[0, 52, C.mint], [58, 64, '#fff']]],
          [1, [[16, 40, C.champ], [62, 86, '#fff']]],
          [2, [[16, 70, C.sage], [92, 38, C.champ]]],
          [3, [[32, 78, '#fff'], [116, 50, C.mint]]],
          [4, [[32, 48, C.champ], [86, 66, '#fff']]],
          [5, [[16, 34, C.sage]]],
          [6, [[0, 24, C.mint]]],
        ].map(([row, segs]) => (
          <g key={row} transform={`translate(0 ${50 + row * 19})`}>
            <rect x="20" y="0" width="10" height="6" rx="3" fill="#fff" opacity=".2" />
            {segs.map(([x, w, c], i) => <rect key={i} x={42 + x} y="0" width={w} height="6" rx="3" fill={c} opacity={c === '#fff' ? 0.55 : 0.9} />)}
          </g>
        ))}
      </Piece>

      {/* Platform tab */}
      <Piece i={3} animated={animated} transform="translate(62 456) rotate(-5)">
        <rect width="190" height="44" rx="22" fill={C.champ} />
        <path d="M22 16l-6 6 6 6M34 16l6 6-6 6" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
        <text x="52" y="27" fontSize="13.5" fontWeight="600" fill={C.ink}>{t('art.software.platform')}</text>
      </Piece>
    </svg>
  )
}
