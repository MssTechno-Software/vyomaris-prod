import { useTranslation } from 'react-i18next'
import Piece from './Piece'
import { at, Bar, C, Check, DeskDefs, FONT, Label, Progress, Sheet } from './desk'

/**
 * Funding hero card: the eligibility checklist ticks itself, the application fills in, and the project
 * budget stacks up with the program's share in gold.
 */
export default function HeroFundingDesk({ className = '', animated = true }) {
  const { t } = useTranslation('home')
  const id = 'hf'
  return (
    <svg viewBox="22 40 556 494" className={className} role="img" aria-labelledby="hf-t" fontFamily={FONT}>
      <title id="hf-t">{t('art.funding.title')}</title>
      <DeskDefs id={id} />

      {/* Eligibility checklist */}
      <Piece i={1} animated={animated} transform="translate(352 58) rotate(4)">
        <Sheet w={212} h={204} />
        <text x="22" y="38" fontSize="14.5" fontWeight="600" fill={C.ink}>{t('art.funding.eligibility')}</text>
        <text x="22" y="56" fontSize="11" fill={C.muted}>{t('art.funding.program')}</text>
        <line x1="22" y1="70" x2="190" y2="70" stroke={C.line} />
        {[120, 96, 132, 104].map((w, r) => (
          <g key={r} transform={`translate(0 ${86 + r * 28})`}>
            <Check id={id} x={22} y={0} d={0.4 + r * 0.45} />
            <Bar x={48} y={5} w={w} />
          </g>
        ))}
      </Piece>

      {/* Funding application (primary artefact) */}
      <Piece i={0} animated={animated} transform="translate(36 96) rotate(-4)">
        <Sheet w={320} h={330} band={`url(#${id}-gold)`} bandH={50} />
        <text x="22" y="32" fontSize="15" fontWeight="600" fill={C.ink}>{t('art.funding.application')}</text>
        <text x="22" y="80" fontSize="11" fontWeight="600" fill={C.goldInk}>{t('art.funding.summary')}</text>
        <rect x="22" y="90" width="276" height="54" rx="11" fill={C.goldSoft} />
        <Bar x={36} y={105} w={210} d={0.3} fill={C.goldInk} o={0.32} />
        <Bar x={36} y={121} w={150} d={0.45} fill={C.goldInk} o={0.32} />
        {[[22, 162, 78, 132, 70, 0.8], [166, 162, 62, 132, 58, 1], [22, 216, 94, 276, 150, 1.2]].map(([x, y, label, w, value, d]) => (
          <g key={`${x}-${y}`}>
            <Bar x={x} y={y} w={label} o={0.32} />
            <rect x={x} y={y + 12} width={w} height="26" rx="8" fill={C.pearl} stroke={C.line} />
            <Bar x={x + 12} y={y + 22} w={value} d={d} o={0.26} />
          </g>
        ))}
        <text x="22" y="284" fontSize="11" fill={C.muted}>{t('art.funding.section')}</text>
        <Progress y={296} w={212} full={168} d={1} id={id} />
      </Piece>

      {/* Project budget */}
      <Piece i={2} animated={animated} transform="translate(322 300) rotate(-2.5)">
        <Sheet w={240} h={194} />
        <text x="22" y="36" fontSize="14" fontWeight="600" fill={C.ink}>{t('art.funding.budget')}</text>
        <text x="22" y="54" fontSize="10.5" fill={C.muted}>{t('art.funding.costs')}</text>
        {[[52, 30], [74, 40], [96, 48], [82, 44]].map(([total, share], q) => (
          <g key={q} transform={`translate(${30 + q * 50} 0)`}>
            <rect y={160 - total} width="28" height={total} rx="7" fill={`url(#${id}-blue)`} opacity=".9" className="mg mg-y" style={at(1 + q * 0.13, 0.9)} />
            <rect y={160 - share} width="28" height={share} rx="7" fill={`url(#${id}-gold)`} className="mg mg-y" style={at(1.5 + q * 0.13, 0.9)} />
          </g>
        ))}
        <line x1="22" y1="162" x2="218" y2="162" stroke={C.navy} strokeOpacity=".14" />
        <circle cx="28" cy="177" r="4" fill={C.amber} /><text x="38" y="181" fontSize="10" fill={C.muted}>{t('art.funding.programShare')}</text>
        <circle cx="128" cy="177" r="4" fill={C.blue} /><text x="138" y="181" fontSize="10" fill={C.muted}>{t('art.funding.yourShare')}</text>
      </Piece>

      {/* Shortlist tab */}
      <Piece i={3} animated={animated} transform="translate(62 462) rotate(-5)">
        <Label id={id} w={198}>
          <circle cx="30" cy="23" r="8" fill="none" stroke={C.ink} strokeWidth="2" opacity=".85" />
          <path d="M27 23l2.4 2.4 4-4.6" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
          <text x="50" y="28" fontSize="13.5" fontWeight="600" fill={C.ink}>{t('art.funding.shortlist')}</text>
        </Label>
      </Piece>
    </svg>
  )
}
