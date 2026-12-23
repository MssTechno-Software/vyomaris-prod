import Scene from '../motion/Scene'
import { at, C, Line, Paint } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, poly, Wall } from '../illustrations/iso'
import { Drum, Flask, PeoplePaint, Person, Seal, Star } from '../illustrations/people'

/** SR&ED documentation: the five kinds of record, each as the thing it keeps. In the order of the page's list. */
const P = iso(0, 0)
const Block = (props) => <IsoBlock P={P} {...props} />
const face = (...pts) => poly(...pts.map((p) => P(...p)))
const Base = ({ x = -76, y = -46, w = 152, d = 92 }) => (
  <><path d={face([x - 6, y + 4, -20], [x + w, y + 4, -20], [x + w, y + d + 6, -20], [x - 6, y + d + 6, -20])} fill={C.navy} opacity=".07" /><Block x={x} y={y} z={-7} w={w} d={d} h={7} /></>
)

const scenes = [
  // Planning: the drawing on the plan stands up and becomes the thing itself
  () => (
    <>
      <ellipse cy="16" rx="122" ry="66" fill={C.navy} opacity=".05" />
      <Block x={-66} y={-66} z={-6} w={132} d={132} h={6} ink="blue" />
      <path d={face([-60, -60], [60, -60], [60, 60], [-60, 60])} fill="#0b74c5" />
      <path d={[-40, -20, 0, 20, 40].map((v) => `M${P(v, -60)}L${P(v, 60)}M${P(-60, v)}L${P(60, v)}`).join('')} stroke="#fff" strokeOpacity=".22" />
      <path d={face([-28, -28], [28, -28], [28, 28], [-28, 28])} fill="none" stroke="#fff" strokeWidth="2.4" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.3, 1.2)} />
      <path d={`M${P(-28, 40)}L${P(28, 40)}M${P(-28, 36)}L${P(-28, 44)}M${P(28, 36)}L${P(28, 44)}`} stroke="#fff" strokeWidth="1.8" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(1, 0.9)} />
      <g fill="none" stroke="#fff" strokeWidth="1.8" strokeDasharray="3 3" className="mg-show" style={at(1.3, 0.8)}><path d={`M${P(-28, 28)}L${P(-28, 28, 48)}L${P(28, 28, 48)}L${P(28, 28)}M${P(28, 28, 48)}L${P(28, -28, 48)}L${P(28, -28)}M${P(-28, 28, 48)}L${P(-28, -28, 48)}L${P(28, -28, 48)}`} /></g>
      <g className="mg-drop" style={at(2.2, 0.8)}><Block x={-28} y={-28} w={56} d={56} h={22} /><Wall at={P(-28, 28, 22)}><rect x="8" y="7" width="22" height="8" rx="4" fill={C.aqua} opacity=".6" /><circle cx="44" cy="11" r="4.5" fill={C.gold} /></Wall></g>
      <g className="mg-drop" style={at(2.7, 0.8)}><Block x={-18} y={-18} z={22} w={36} d={36} h={18} ink="blue" /></g>
      <g className="mg-drop" style={at(3.2, 0.8)}><Drum P={P} x={0} y={0} z={40} r={10} h={9} ink="gold" /></g>
      <Block x={46} y={-56} w={10} d={104} h={3} ink="gold" />
      <path d={[-46, -34, -22, -10, 2, 14, 26, 38].map((y, i) => `M${P(56, y, 3)}L${P(i % 2 ? 52 : 50, y, 3)}`).join('')} stroke="#80560f" strokeWidth="1.4" />
    </>
  ),
  // Evidence of progress: notes, a ticket, commits and a test go up one after another as the work moves along
  (id) => (
    <>
      <Base x={-86} y={-40} w={172} d={78} />
      <path d={`M${P(-78, 22, 0.4)}L${P(78, 22, 0.4)}`} stroke={C.blue} strokeOpacity=".35" strokeWidth="2.4" strokeDasharray="4 5" strokeLinecap="round" />
      {[
        <><rect x="4" y="5" width="20" height="4" rx="2" fill={C.gold} />{[14, 20, 26, 32].map((y, i) => <Line key={y} x={4} y={y} w={24 - (i % 3) * 5} h={2.6} />)}</>,
        <><rect x="4" y="5" width="24" height="34" rx="3" fill="#eaf5fc" /><rect x="8" y="10" width="9" height="9" rx="2.4" fill={C.blue} /><path d="M10.2 14.500l1.8 1.9 3-3.5" fill="none" stroke="#fff" strokeWidth="1.5" /><Line x={8} y={24} w={16} h={2.6} /><Line x={8} y={30} w={11} h={2.6} /></>,
        <><path d="M10 38V8M10 30c0-7 12-4 12-12V10" fill="none" stroke={C.navy} strokeWidth="2" />{[[10, 37, C.blue], [10, 23, C.blue], [22, 17, C.gold], [10, 9, C.blue], [22, 9, C.gold]].map(([x, y, f]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.4" fill={f} stroke="#fff" strokeWidth="1.2" />)}</>,
        <>{[9, 20, 14, 26].map((h, i) => <rect key={h} x={4 + i * 6.4} y={37 - h} width="4.4" height={h} rx="1" fill={i === 3 ? C.gold : C.aqua} />)}</>,
      ].map((art, i) => {
        const x = -76 + i * 40
        return <g key={i} className="mg-drop" style={at(0.5 + i * 0.9, 0.7)}><Block x={x} y={-22} w={32} d={6} h={46} /><Wall at={P(x, -16, 46)}>{art}</Wall><circle cx={P(x + 16, 22).split(' ')[0]} cy={P(x + 16, 22).split(' ')[1]} r="4.6" fill="#fff" stroke={C.blue} strokeWidth="2.6" /></g>
      })}
      <g className="mg-land" style={{ ...at(0.4, 3.6), offsetPath: `path('M${P(-74, 27)}L${P(62, 27)}')` }}><Person P={P} id={id} x={0} y={0} s={0.9} ink="blue" skin={1} hair={1} /></g>
    </>
  ),
  // Results: every trial is kept, the failed one too, and the last builds on them
  () => (
    <>
      <Base x={-94} y={-26} w={188} d={52} />
      {[[1, 'blue', true], [2, 'blue', true], [1, 'grey', false], [3, 'blue', true], [4, 'gold', true]].map(([n, ink, ok], i) => {
        const x = -86 + i * 37
        const [cx, cy] = P(x + 12, 0, n * 17 + 14).split(' ')
        return <g key={x}>{Array.from({ length: n }, (_, k) => <g key={k} className="mg-drop" style={at(0.3 + i * 0.55 + k * 0.16, 0.6)}><Block x={x} y={-12} z={k * 17} w={24} d={24} h={16} ink={ink} /></g>)}{i < 4 && <Seal x={cx} y={cy} d={0.9 + i * 0.6} ok={ok} r={7.5} />}</g>
      })}
      <Star x={(-86 + 148 + 12) * 0.866} y={-54} d={3.6} s={0.95} />
    </>
  ),
  // Time: hours on a clock, divided between the projects they went to
  (id) => (
    <>
      <ellipse cy="14" rx="92" ry="52" fill={C.navy} opacity=".06" />
      <Drum P={P} x={0} y={0} z={-8} r={62} h={5} ink="blue" /><Drum P={P} x={0} y={0} z={-3} r={57} h={7} />
      <g transform={`matrix(.866 .5 -.866 .5 ${P(0, 0, 4)})`}>
        <circle r="50" fill="#fff" />
        {[['#0b74c5', 0.42, 0, 0.4], ['#f0c268', 0.24, 0.45, 1.3], ['#38b4ea', 0.2, 0.72, 2]].map(([c, len, off, d]) => <circle key={c} r="38" fill="none" stroke={c} strokeWidth="13" pathLength="1" strokeDasharray={`${len} 1`} transform={`rotate(${off * 360 - 90})`} className="mg-arc" style={at(d, 1)} />)}
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x="-1.2" y="-53" width="2.4" height={i % 3 ? 4 : 7} rx="1" fill={C.navy} opacity=".5" transform={`rotate(${i * 30})`} />)}
        <g className="mg mg-spin" style={{ '--t': '42s' }}><circle r="27" fill="none" /><rect x="-2.6" y="-22" width="5.2" height="25" rx="2.6" fill={C.navy} /></g>
        <g className="mg mg-spin" style={{ '--t': '7s' }}><circle r="42" fill="none" /><rect x="-1.9" y="-40" width="3.8" height="46" rx="1.9" fill={C.blue} /></g>
        <circle r="4.5" fill={C.gold} />
      </g>
      <Person P={P} id={id} x={-62} y={8} ink="blue" s={0.95} arm="out" /><Person P={P} id={id} x={10} y={-66} ink="gold" skin={2} hair={1} s={0.95} arm="back" />
    </>
  ),
  // Costs: pay, materials and contracts, each beside its stack of coins
  (id) => (
    <>
      <Base x={-84} y={-44} w={168} d={92} />
      <Block x={-68} y={-30} w={40} d={6} h={52} /><Wall at={P(-68, -24, 52)}><path d="M0 0h40v11H0z" fill={C.navy} />{[17, 24, 31].map((y, i) => <g key={y}><Line x={5} y={y} w={16 - i * 2} h={2.8} d={0.4 + i * 0.3} /><Line x={27} y={y} w={8} h={2.8} d={0.6 + i * 0.3} fill={C.blue} o={0.7} /></g>)}<path d="M5 40h30" stroke={C.navy} strokeOpacity=".3" /><rect x="23" y="44" width="12" height="4.5" rx="2" fill={C.gold} /></Wall>
      <Block x={-14} y={-34} w={30} d={26} h={22} ink="gold" /><path d={face([-3, -34, 22.3], [5, -34, 22.3], [5, -8, 22.3], [-3, -8, 22.3])} fill="#fff" opacity=".7" />
      <Flask P={P} id={id} x={1} y={-21} z={22} s={0.85} />
      <Person P={P} id={id} x={54} y={-26} ink="blue" skin={2} hair={1} s={0.95} />
      {[[-56, 22, 3], [1, 22, 5], [54, 22, 7]].flatMap(([x, y, n], a) => { const [cx, cy] = P(x, y).split(' ').map(Number); return Array.from({ length: n }, (_, i) => <g key={`${a}${i}`} className="mg-drop" style={at(0.8 + a * 0.6 + i * 0.16, 0.55)}><FlatCoin cx={cx} cy={cy - i * 5.6} r={15.5} /></g>) })}
    </>
  ),
]

export default function RecordScene({ i, className = '' }) {
  return (
    <Scene every={9} className={className}>
      {(id) => <svg viewBox="-128 -92 256 168" className="h-full w-full overflow-visible"><Paint id={id} /><PeoplePaint id={id} />{scenes[i](id)}</svg>}
    </Scene>
  )
}
