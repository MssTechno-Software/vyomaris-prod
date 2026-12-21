import { useTranslation } from 'react-i18next'
/**
 * Editorial hero illustration: the three artefacts Vyomaris works with,
 * laid on a desk — an R&D experiment log, a code editor and a funding
 * application — plus the SR&ED claim file they lead to. Flat, no 3D.
 */
import Piece from './Piece'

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

export default function HeroWorkbench({ className = '', animated = false }) {
  const { t } = useTranslation('home')
  return (
    <svg viewBox="0 0 600 560" className={className} role="img" aria-labelledby="hw-t hw-d" fontFamily={F}>
      <title id="hw-t">{t('art.workbench.title')}</title>
      <desc id="hw-d">{t('art.workbench.desc')}</desc>

      {/* Experiment log */}
      <Piece i={0} animated={animated} transform="translate(40 92) rotate(-5)">
        <rect width="300" height="368" rx="16" fill={C.ivory} />
        <text x="24" y="42" fontSize="16" fontWeight="600" fill={C.ink}>{t('art.workbench.log')}</text>
        <text x="24" y="62" fontSize="11.5" fill={C.muted}>{t('art.workbench.project')}</text>
        <line x1="24" y1="78" x2="276" y2="78" stroke={C.line} />
        <text x="24" y="104" fontSize="11" fontWeight="600" fill={C.bronze}>{t('art.workbench.hypothesis')}</text>
        <rect x="24" y="114" width="252" height="56" rx="9" fill={C.champSoft} />
        <rect x="38" y="130" width="196" height="6" rx="3" fill={C.bronze} opacity=".35" />
        <rect x="38" y="146" width="140" height="6" rx="3" fill={C.bronze} opacity=".35" />
        <text x="24" y="196" fontSize="11" fontWeight="600" fill={C.bronze}>{t('art.workbench.results')}</text>
        <rect x="24" y="206" width="252" height="96" rx="9" fill="#fff" />
        {[230, 254, 278].map((y) => <line key={y} x1="36" y1={y} x2="264" y2={y} stroke={C.sage} />)}
        <line x1="36" y1="222" x2="264" y2="222" stroke={C.emerald} strokeDasharray="4 5" opacity=".6" />
        <polyline points="38,288 72,280 106,284 140,262 174,268 208,244 242,248 262,232" fill="none" stroke={C.emerald} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        {[[140, 262], [208, 244], [262, 232]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke={C.emerald} strokeWidth="2" />)}
        <Check x={24} y={322} /><rect x="48" y="326" width="150" height="6" rx="3" fill={C.ink} opacity=".25" />
        <Check x={24} y={344} /><rect x="48" y="348" width="118" height="6" rx="3" fill={C.ink} opacity=".25" />
      </Piece>

      {/* Code editor */}
      <Piece i={1} animated={animated} transform="translate(300 52) rotate(4)">
        <rect width="262" height="196" rx="16" fill={C.navy} />
        <circle cx="22" cy="22" r="5" fill={C.champ} /><circle cx="38" cy="22" r="5" fill={C.sage} opacity=".7" /><circle cx="54" cy="22" r="5" fill="#fff" opacity=".35" />
        <text x="196" y="26" fontSize="10.5" fill="#fff" opacity=".55">match.ts</text>
        {[
          [0, [[0, 46, C.mint], [52, 70, '#fff']]],
          [1, [[16, 38, C.champ], [60, 96, '#fff']]],
          [2, [[16, 60, C.sage], [82, 40, C.champ]]],
          [3, [[32, 84, '#fff'], [122, 54, C.mint]]],
          [4, [[32, 52, C.champ], [90, 70, '#fff']]],
          [5, [[16, 30, C.sage]]],
          [6, [[0, 24, C.mint]]],
        ].map(([row, segs]) => (
          <g key={row} transform={`translate(0 ${50 + row * 19})`}>
            <rect x="20" y="0" width="10" height="6" rx="3" fill="#fff" opacity=".2" />
            {segs.map(([x, w, c], i) => <rect key={i} x={42 + x} y="0" width={w} height="6" rx="3" fill={c} opacity={c === '#fff' ? 0.55 : 0.9} />)}
          </g>
        ))}
      </Piece>

      {/* Funding application */}
      <Piece i={2} animated={animated} transform="translate(262 296) rotate(-2.5)">
        <rect width="300" height="226" rx="16" fill="#fff" />
        <path d="M16 0h268a16 16 0 0 1 16 16v32H0V16A16 16 0 0 1 16 0z" fill={C.champ} />
        <text x="20" y="30" fontSize="14.5" fontWeight="600" fill={C.ink}>{t('art.workbench.application')}</text>
        <rect x="20" y="66" width="86" height="6" rx="3" fill={C.ink} opacity=".4" />
        <rect x="20" y="78" width="260" height="24" rx="7" fill={C.ivory} stroke={C.line} />
        <rect x="32" y="87" width="120" height="6" rx="3" fill={C.ink} opacity=".3" />
        <rect x="20" y="116" width="64" height="6" rx="3" fill={C.ink} opacity=".4" />
        <rect x="20" y="128" width="124" height="24" rx="7" fill={C.ivory} stroke={C.line} />
        <rect x="156" y="116" width="54" height="6" rx="3" fill={C.ink} opacity=".4" />
        <rect x="156" y="128" width="124" height="24" rx="7" fill={C.ivory} stroke={C.line} />
        <text x="20" y="180" fontSize="11" fill={C.muted}>{t('art.workbench.section')}</text>
        <rect x="20" y="190" width="196" height="8" rx="4" fill={C.sage} />
        <rect x="20" y="190" width="156" height="8" rx="4" fill={C.emerald} />
        <rect x="232" y="180" width="48" height="28" rx="14" fill={C.forest} />
        <path d="M248 194l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Piece>

      {/* Claim file tab */}
      <Piece i={3} animated={animated} transform="translate(70 470) rotate(-5)">
        <rect width="188" height="44" rx="22" fill={C.champ} />
        <path d="M20 15h9l3 3h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2V17a2 2 0 0 1 2-2z" fill={C.ink} opacity=".85" />
        <text x="56" y="27" fontSize="13.5" fontWeight="600" fill={C.ink}>{t('art.workbench.claim')}</text>
      </Piece>
    </svg>
  )
}
