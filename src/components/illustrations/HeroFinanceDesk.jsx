import { useTranslation } from 'react-i18next'
import Piece from './Piece'
import { at, Bar, C, DeskDefs, FONT, Label, Sheet } from './desk'

/**
 * Corporate finance hero card: a forecast that builds year by year, the capital plan that closes into a
 * ring, and a valuation range that settles around its midpoint.
 */
// Capital mix as shares of one ring (they add up to 1)
const MIX = [[0.5, C.blue], [0.3, C.aqua], [0.2, C.gold]]
const R = 34
const RING = 2 * Math.PI * R
const TREND = 'M57 178 107 168 157 150 207 136 257 108'

export default function HeroFinanceDesk({ className = '', animated = true }) {
  const { t } = useTranslation('home')
  const mix = t('art.finance.mix', { returnObjects: true })
  const id = 'hfi'
  let offset = 0
  return (
    <svg viewBox="22 40 556 494" className={className} role="img" aria-labelledby="hfi-t" fontFamily={FONT}>
      <title id="hfi-t">{t('art.finance.title')}</title>
      <DeskDefs id={id} />

      {/* Capital plan */}
      <Piece i={1} animated={animated} transform="translate(344 62) rotate(4)">
        <Sheet w={222} h={204} />
        <text x="22" y="38" fontSize="14.5" fontWeight="600" fill={C.ink}>{t('art.finance.capital')}</text>
        <line x1="22" y1="52" x2="200" y2="52" stroke={C.line} />
        <g transform="translate(66 126) rotate(-90)">
          <circle r={R} fill="none" stroke={C.pearl} strokeWidth="18" />
          {MIX.map(([share, color], i) => {
            const ring = <circle key={color} r={R} fill="none" stroke={color} strokeWidth="18" strokeDasharray={`${share * RING - 3} 400`} strokeDashoffset={-offset * RING} className="mg-ring" style={at(0.6 + i * 0.35, 1)} />
            offset += share
            return ring
          })}
        </g>
        {mix.map((label, i) => (
          <g key={label} transform={`translate(124 ${96 + i * 28})`}>
            <circle r="4.5" fill={MIX[i][1]} className="mg mg-pop" style={at(0.8 + i * 0.35, 0.5)} />
            <text x="11" y="4" fontSize="10.5" fill={C.ink}>{label}</text>
          </g>
        ))}
      </Piece>

      {/* Financial model (primary artefact) */}
      <Piece i={0} animated={animated} transform="translate(36 96) rotate(-4)">
        <Sheet w={320} h={330} band={`url(#${id}-navy)`} bandH={50} />
        <text x="22" y="32" fontSize="15" fontWeight="600" fill="#fff">{t('art.finance.model')}</text>
        <text x="22" y="78" fontSize="11" fontWeight="600" fill={C.goldInk}>{t('art.finance.scenario')}</text>
        <rect x="22" y="90" width="276" height="122" rx="11" fill={C.pearl} />
        {[118, 146, 174].map((y) => <line key={y} x1="36" y1={y} x2="284" y2={y} stroke={C.navy} strokeOpacity=".08" />)}
        {[34, 46, 58, 72, 88].map((h, i) => <rect key={h} x={43 + i * 50} y={202 - h} width="28" height={h} rx="7" fill={i === 4 ? `url(#${id}-gold)` : '#cfe8f7'} className="mg mg-y" style={at(0.3 + i * 0.14, 0.9)} />)}
        <path d={TREND} fill="none" stroke={C.blue} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.9, 1.7)} />
        <circle cx="257" cy="108" r="5" fill="#fff" stroke={C.blue} strokeWidth="2.4" className="mg mg-pop" style={at(1.8, 0.5)} />
        <circle r="5" fill={C.amber} stroke="#fff" strokeWidth="1.5" className="mg-loop" style={{ offsetPath: `path('${TREND}')`, ...at(2.6, 3.4) }} />
        {[84, 66, 96].map((w, r) => (
          <g key={w} transform={`translate(22 ${232 + r * 28})`}>
            <Bar x={0} y={0} w={w} o={0.3} />
            {[0, 1, 2].map((c) => <Bar key={c} x={134 + c * 50} y={0} w={34} d={1 + r * 0.2 + c * 0.1} fill={r === 2 ? C.blue : C.ink} o={r === 2 ? 0.85 : 0.18} />)}
            <line y1="17" x2="276" y2="17" stroke={C.line} />
          </g>
        ))}
      </Piece>

      {/* Valuation range */}
      <Piece i={2} animated={animated} transform="translate(306 316) rotate(-2.5)">
        <Sheet w={258} h={158} band={`url(#${id}-gold)`} bandH={46} />
        <text x="20" y="29" fontSize="14" fontWeight="600" fill={C.ink}>{t('art.finance.valuation')}</text>
        {[[30, 120, C.aqua], [62, 138, C.blue], [46, 104, C.gold]].map(([x, w, fill], i) => (
          <g key={x} transform={`translate(20 ${64 + i * 20})`}>
            <rect width="218" height="8" rx="4" fill={C.navy} opacity=".07" />
            <rect x={x} width={w} height="8" rx="4" fill={fill} className="mg mg-pop" style={at(1.4 + i * 0.18, 0.9)} />
          </g>
        ))}
        <line x1="132" y1="56" x2="132" y2="122" stroke={C.goldInk} strokeDasharray="3 4" className="mg mg-y" style={at(2, 0.7)} />
        <text x="20" y="142" fontSize="10.5" fill={C.muted}>{t('art.finance.low')}</text>
        <text x="238" y="142" fontSize="10.5" fill={C.muted} textAnchor="end">{t('art.finance.high')}</text>
      </Piece>

      {/* Summary tab */}
      <Piece i={3} animated={animated} transform="translate(62 462) rotate(-5)">
        <Label id={id} w={208}>
          <path d="M22 30V22M30 30V16M38 30V20" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" opacity=".85" />
          <text x="54" y="28" fontSize="13" fontWeight="600" fill={C.ink}>{t('art.finance.ready')}</text>
        </Label>
      </Piece>
    </svg>
  )
}
