import { useTranslation } from 'react-i18next'
import Piece from './Piece'
import { at, Bar, C, Check, DeskDefs, FONT, Label, Progress, Sheet } from './desk'

/**
 * SR&ED hero card: an R&D experiment log, a code editor and a funding application, and the claim file
 * they lead to. The test results plot themselves, the code writes itself, then the application fills in.
 */
const RESULTS = 'M38 288 72 280 106 284 140 262 174 268 208 244 242 248 262 232'
const CODE = [
  [[0, 46, C.blue, 0.75], [52, 70]],
  [[16, 38, C.amber, 0.8], [60, 96]],
  [[16, 60, C.aqua, 0.9], [82, 40, C.amber, 0.8]],
  [[32, 84], [122, 54, C.blue, 0.75]],
  [[32, 52, C.amber, 0.8], [90, 70]],
  [[16, 30, C.aqua, 0.9]],
  [[0, 24, C.blue, 0.75]],
]

export default function HeroWorkbench({ className = '', animated = false }) {
  const { t } = useTranslation('home')
  const id = 'hw'
  return (
    <svg viewBox="22 40 556 494" className={className} role="img" aria-labelledby="hw-t hw-d" fontFamily={FONT}>
      <title id="hw-t">{t('art.workbench.title')}</title>
      <desc id="hw-d">{t('art.workbench.desc')}</desc>
      <DeskDefs id={id} />

      {/* Experiment log */}
      <Piece i={0} animated={animated} transform="translate(40 92) rotate(-5)">
        <Sheet w={300} h={368} />
        <text x="24" y="42" fontSize="16" fontWeight="600" fill={C.ink}>{t('art.workbench.log')}</text>
        <text x="24" y="62" fontSize="11.5" fill={C.muted}>{t('art.workbench.project')}</text>
        <line x1="24" y1="78" x2="276" y2="78" stroke={C.line} />
        <text x="24" y="104" fontSize="11" fontWeight="600" fill={C.goldInk}>{t('art.workbench.hypothesis')}</text>
        <rect x="24" y="114" width="252" height="56" rx="11" fill={C.goldSoft} />
        <Bar x={38} y={130} w={196} d={0.2} fill={C.goldInk} o={0.32} />
        <Bar x={38} y={146} w={140} d={0.32} fill={C.goldInk} o={0.32} />
        <text x="24" y="196" fontSize="11" fontWeight="600" fill={C.goldInk}>{t('art.workbench.results')}</text>
        <rect x="24" y="206" width="252" height="96" rx="11" fill="#f3fafe" />
        {[230, 254, 278].map((y) => <line key={y} x1="36" y1={y} x2="264" y2={y} stroke={C.navy} strokeOpacity=".07" />)}
        <line x1="36" y1="222" x2="264" y2="222" stroke={C.amber} strokeDasharray="4 5" opacity=".8" />
        <path d={`${RESULTS}V296H38z`} fill={`url(#${id}-area)`} className="mg mg-rise" style={at(1.5, 1)} />
        <path d={RESULTS} fill="none" stroke={C.blue} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.5, 1.9)} />
        {[[140, 262, 0.95], [208, 244, 1.2], [262, 232, 1.5]].map(([x, y, d]) => <circle key={x} cx={x} cy={y} r="4.5" fill="#fff" stroke={C.blue} strokeWidth="2.2" className="mg mg-pop" style={at(d, 0.5)} />)}
        <circle r="5" fill={C.amber} stroke="#fff" strokeWidth="1.5" className="mg-loop" style={{ offsetPath: `path('${RESULTS}')`, ...at(2.6, 3.4) }} />
        <Check id={id} x={24} y={321} d={1.7} /><Bar x={50} y={326} w={150} />
        <Check id={id} x={24} y={343} d={1.95} /><Bar x={50} y={348} w={118} />
      </Piece>

      {/* Code editor */}
      <Piece i={1} animated={animated} transform="translate(300 52) rotate(4)">
        <Sheet w={262} h={196} band="#eef6fc" bandH={38} />
        <circle cx="20" cy="19" r="4.5" fill={C.gold} /><circle cx="35" cy="19" r="4.5" fill={C.aqua} /><circle cx="50" cy="19" r="4.5" fill={C.navy} opacity=".3" />
        <text x="196" y="23" fontSize="10.5" fill={C.muted}>match.ts</text>
        {CODE.map((segs, row) => (
          <g key={row} transform={`translate(0 ${56 + row * 18.5})`}>
            <rect x="20" width="10" height="6" rx="3" fill={C.ink} opacity=".12" />
            {segs.map(([x, w, fill, o], i) => <Bar key={i} x={42 + x} y={0} w={w} fill={fill} o={o} d={0.5 + row * 0.2 + i * 0.14} />)}
          </g>
        ))}
        <rect x="70" y="164" width="2" height="12" rx="1" fill={C.blue} className="mg-breathe" />
      </Piece>

      {/* Funding application */}
      <Piece i={2} animated={animated} transform="translate(262 296) rotate(-2.5)">
        <Sheet w={300} h={226} band={`url(#${id}-gold)`} />
        <text x="22" y="30" fontSize="14.5" fontWeight="600" fill={C.ink}>{t('art.workbench.application')}</text>
        <Bar x={22} y={66} w={86} o={0.32} />
        <rect x="22" y="78" width="258" height="26" rx="8" fill={C.pearl} stroke={C.line} />
        <Bar x={34} y={88} w={120} d={1.1} o={0.26} />
        <Bar x={22} y={118} w={64} o={0.32} />
        <rect x="22" y="130" width="123" height="26" rx="8" fill={C.pearl} stroke={C.line} />
        <Bar x={34} y={140} w={62} d={1.35} o={0.26} />
        <Bar x={157} y={118} w={54} o={0.32} />
        <rect x="157" y="130" width="123" height="26" rx="8" fill={C.pearl} stroke={C.line} />
        <Bar x={169} y={140} w={74} d={1.55} o={0.26} />
        <text x="22" y="182" fontSize="11" fill={C.muted}>{t('art.workbench.section')}</text>
        <Progress y={194} w={194} full={156} d={1.2} id={id} />
      </Piece>

      {/* Claim file tab */}
      <Piece i={3} animated={animated} transform="translate(70 470) rotate(-5)">
        <Label id={id} w={190}>
          <path d="M20 16h9l3 3h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2V18a2 2 0 0 1 2-2z" fill={C.ink} opacity=".85" />
          <text x="56" y="28" fontSize="13.5" fontWeight="600" fill={C.ink}>{t('art.workbench.claim')}</text>
        </Label>
      </Piece>
    </svg>
  )
}
