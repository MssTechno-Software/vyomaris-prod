import { useTranslation } from 'react-i18next'
import Scene from '../motion/Scene'
import { at, C, Paint } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, Plate, Wall } from '../illustrations/iso'

/**
 * SR&ED page hero: the systematic investigation, and what it leaves behind. Light runs round the five steps;
 * each one, as it is reached, sends a page to the claim file in the middle. When the round is complete the
 * file is approved and the credit comes out.
 */
const LAP = 10 // seconds round the ring
const CYCLE = 14.5
const CX = 300
const CY = 262
const R = 196
const P = iso(CX, CY + 28)
const Block = (props) => <IsoBlock P={P} {...props} />
const spot = (i) => { const a = ((-90 + i * 72) * Math.PI) / 180; return [CX + Math.cos(a) * R, CY + Math.sin(a) * R] }
const RING = `M${CX} ${CY - R}A${R} ${R} 0 1 1 ${CX} ${CY + R}A${R} ${R} 0 1 1 ${CX} ${CY - R}`
const reach = (i) => 0.4 + (i * LAP) / 5 // when the light gets to step i

/** What each step looks like, drawn about (0,0) in a disc of radius 50. */
const steps = [
  // Uncertainty: a question in the fog
  (id) => (
    <>
      <path d="M-26 14a12 12 0 0 1 2-24 17 17 0 0 1 32-6 15 15 0 0 1 23 11 10 10 0 0 1-1 19z" fill="#d5e3ef" className="mg-bob" style={{ '--t': '5s', '--y': '3px' }} />
      <circle cx="2" cy="4" r="18" fill={`url(#${id}-gold)`} stroke="#fff" strokeWidth="2" />
      <path d="M-3.5-1.5c0-7.5 11.5-7.5 11.5 0 0 4.5-5.8 4.5-5.8 9" fill="none" stroke={C.ink} strokeWidth="3.2" strokeLinecap="round" /><circle cx="2.3" cy="12.8" r="2" fill={C.ink} />
    </>
  ),
  // Hypothesis: an idea lights up
  (id) => (
    <>
      <g stroke={C.gold} strokeWidth="3.2" strokeLinecap="round" className="mg-breathe"><path d="M0-34v-5M23-25l4-4M-23-25l-4-4M31-2h6M-31-2h-6" /></g>
      <path d="M-9 17c0-7-11-10-11-22a20 20 0 0 1 40 0c0 12-11 15-11 22z" fill={`url(#${id}-gold)`} stroke="#fff" strokeWidth="1.5" /><path d="M-5 16V2l5 4 5-4v14" fill="none" stroke={C.goldInk} strokeOpacity=".7" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-8 22H8M-6 28H6" stroke={C.navy} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  // Experiment: a flask at work
  (id) => (
    <>
      <path d="M-9-32H9M-7-32v22l-17 31a6 6 0 0 0 5 9h38a6 6 0 0 0 5-9L7-10v-22" fill="#fff" stroke={C.navy} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-14.5 7h29l7.5 14.5a4.5 4.5 0 0 1-3.8 6.5h-36.4a4.5 4.5 0 0 1-3.8-6.5z" fill={`url(#${id}-blue)`} />
      {[[-7, 22, 3, 0], [3, 24, 4, 0.9], [9, 21, 2.5, 1.7]].map(([x, y, r, d]) => <circle key={x} cx={x} cy={y} r={r} fill="#fff" fillOpacity=".9" className="mg-float" style={{ ...at(d, 2.6), '--y': '-44px' }} />)}
    </>
  ),
  // Analysis: results under a lens
  (id) => (
    <>
      <path d="M-28 25H26" stroke={C.navy} strokeOpacity=".3" strokeWidth="2.5" strokeLinecap="round" />
      {[[-25, 15], [-12, 27], [1, 21], [14, 38]].map(([x, h], i) => <rect key={x} x={x} y={23 - h} width="9" height={h} rx="2.5" fill={`url(#${id}-${i === 3 ? 'gold' : 'blue'})`} />)}
      <g className="mg-sweep"><path d="M10 6l11 12" stroke={C.navy} strokeWidth="5" strokeLinecap="round" /><circle r="13.5" fill="#e8f6fd" fillOpacity=".75" stroke={C.navy} strokeWidth="3" /><path d="M-7-4a8 8 0 0 1 5-4" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /></g>
    </>
  ),
  // Advancement: a step above what was known
  (id) => (
    <>
      {[[-29, 13], [-13, 24], [3, 36]].map(([x, h], i) => <rect key={x} x={x} y={27 - h} width="14" height={h} rx="3" fill={i === 2 ? `url(#${id}-blue)` : '#cfdeec'} />)}
      <path d="M10-9v-24" stroke={C.navy} strokeWidth="2.6" strokeLinecap="round" /><path d="M11-33c7-3 9 3 17 0v11c-8 3-10-3-17 0z" fill={`url(#${id}-gold)`} className="mg-wave" />
      <path d="M-30 5c6-14 14-20 26-26" fill="none" stroke={C.blue} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="1 6" />
    </>
  ),
]
const pages = ['blue', 'white', 'gold', 'white', 'navy']

export default function ClaimCycle({ className = '' }) {
  const { t } = useTranslation('services')
  const nodes = t('sred.loop.nodes', { returnObjects: true })
  return (
    <figure role="img" aria-label={`${t('sred.loop.title')}. ${t('sred.loop.desc')}`} className={className} style={{ '--ratio': 544 / 494, '--above': '10.75rem' }}>
      <Scene every={CYCLE} amount={0.25} fade={false}>
        {(id) => (
          <svg viewBox="28 6 544 494" className="w-full overflow-visible" fontFamily="'Geist Variable', system-ui, sans-serif">
            <Paint id={id} />
            <defs>
              <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0c268" /><stop offset=".5" stopColor="#38b4ea" /><stop offset="1" stopColor="#0b74c5" /></linearGradient>
              <radialGradient id={`${id}-lit`}><stop offset=".5" stopColor="#ffd98a" /><stop offset="1" stopColor="#ffe6b0" stopOpacity="0" /></radialGradient>
              <radialGradient id={`${id}-air`}><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
            </defs>
            <circle cx={CX} cy={CY} r="188" fill={`url(#${id}-air)`} />
            <path d={RING} fill="none" stroke="#fff" strokeWidth="12" /><path d={RING} fill="none" stroke={C.navy} strokeOpacity=".12" strokeWidth="3" />
            <g className="mg-scene">
              <path d={RING} fill="none" stroke={`url(#${id}-ring)`} strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={{ ...at(0.4, LAP), animationTimingFunction: 'linear' }} />
            </g>

            {/* The claim file */}
            <Plate P={P} size={150} h={11} />
            <g className="mg-scene">
              {pages.map((ink, i) => <g key={i} className="mg-drop" style={at(reach(i) + 1, 0.7)}><Block x={-46} y={-46} z={i * 13} w={92} d={92} h={9} ink={ink} /></g>)}
              <g className="mg-drop" style={at(LAP + 0.5, 0.8)}>
                <Block x={-46} y={-46} z={65} w={92} d={92} h={9} />
                <g stroke={C.navy} strokeOpacity=".2" strokeWidth="4" strokeLinecap="round">{[[-32, 18], [-18, 34], [-4, 2]].map(([y, x]) => <path key={y} d={`M${P(-34, y, 74)}L${P(x, y, 74)}`} />)}</g>
                <Wall at={P(-46, 46, 74)}><rect width="92" height="9" fill={C.gold} /></Wall>
              </g>
              <g className="mg-drop" style={at(LAP + 1.2, 0.7)}>
                <Block x={6} y={6} z={74} w={32} d={32} h={7} ink="blue" />
                <path d={`M${P(13, 24, 81)}L${P(20, 31, 81)}L${P(30, 13, 81)}`} fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              {/* The credit */}
              {[0, 1, 2, 3].map((i) => { const [x, y] = P(62, -30).split(' ').map(Number); return <g key={i} className="mg-drop" style={at(LAP + 1.7 + i * 0.22, 0.6)}><FlatCoin cx={x} cy={y - i * 6} r={18} /></g> })}
            </g>

            {/* A page leaves each step for the file */}
            {nodes.map((_, i) => {
              const [x, y] = spot(i)
              return (
                <g key={i} className="mg-go" style={{ offsetPath: `path('M${x} ${y}Q${(x + CX) / 2 + (y - CY) * 0.2} ${(y + CY) / 2 - 50} ${CX} ${CY - 6 - i * 13}')`, ...at(reach(i) + 0.15, 1.15), '--rest': '0%' }}>
                  <rect x="-11" y="-14" width="22" height="28" rx="4" fill="#fff" stroke={C.navy} strokeOpacity=".22" /><path d="M-6-7H5M-6-1H6M-6 5h7" stroke={i % 2 ? C.amber : C.blue} strokeWidth="2.4" strokeLinecap="round" />
                </g>
              )
            })}

            {nodes.map((name, i) => {
              const [x, y] = spot(i)
              return (
                <g key={name} transform={`translate(${x} ${y})`}>
                  <circle r="76" fill={`url(#${id}-lit)`} className="mg-lit" style={at(reach(i) - 0.3, 2.3)} />
                  <circle r="50" cy="7" fill={C.navy} opacity=".08" />
                  <circle r="50" fill="#fff" stroke="#fff" /><circle r="46" fill={`url(#${id}-pale)`} />
                  {steps[i](id)}
                  <text textAnchor="middle" y="76" fontSize="17.5" fontWeight="600" fill={C.ink} stroke="#f1f9fe" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">{name}</text>
                </g>
              )
            })}
          </svg>
        )}
      </Scene>
    </figure>
  )
}
