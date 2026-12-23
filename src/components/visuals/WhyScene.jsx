import Scene from '../motion/Scene'
import { at, C } from '../illustrations/scenery'
import { Block as IsoBlock, iso, poly } from '../illustrations/iso'
import { Bubble, PeoplePaint, Person, Slide } from '../illustrations/people'

/** About page: the four reasons to choose the firm, each shown by one object that behaves like the reason. */
const P = iso(0, 0)
const Block = (props) => <IsoBlock P={P} {...props} />
const face = (...pts) => poly(...pts.map((p) => P(...p)))

const scenes = [
  // One team, three disciplines: three blocks close into one, under the firm's mark
  () => (
    <>
      <ellipse cy="32" rx="68" ry="30" fill={C.navy} opacity=".06" />
      <Slide x={-34} y={-34} d={0.3} t={1.2}><Block x={-32} y={-32} z={-8} w={64} d={31} h={26} ink="navy" /></Slide>
      <Slide x={-30} y={34} d={0.3} t={1.2}><Block x={-32} y={0} z={-8} w={31} d={32} h={26} ink="blue" /></Slide>
      <Slide x={34} y={30} d={0.3} t={1.2}><Block x={0} y={0} z={-8} w={32} d={32} h={26} ink="gold" /></Slide>
      <g className="mg-drop" style={at(1.5, 0.8)}><Block x={-32} y={-32} z={18} w={64} d={64} h={6} ink="sky" /><image href="/brand/vyomaris-mark-260.webp" x="-27" y="-66" width="54" height="42" /></g>
    </>
  ),
  // Technical understanding: a device comes apart so every layer can be read
  () => (
    <>
      <ellipse cy="34" rx="68" ry="30" fill={C.navy} opacity=".06" />
      <Block x={-34} y={-34} z={-8} w={68} d={68} h={6} ink="sky" />
      <path d={[-24, -12, 0, 12, 24].map((v) => `M${P(v, 34, -5)}v8M${P(34, v, -5)}v8`).join('')} stroke={C.amber} strokeWidth="3" strokeLinecap="round" />
      <g className="mg-move" style={{ ...at(0.5, 1.4), '--y': '15px' }}><Block x={-27} y={-27} z={14} w={54} d={54} h={6} ink="blue" /><g fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="1.8"><path d={`M${P(-20, -12, 20)}L${P(-4, -12, 20)}L${P(-4, 18, 20)}M${P(18, -20, 20)}L${P(18, 0, 20)}L${P(4, 0, 20)}M${P(-20, 8, 20)}L${P(-12, 8, 20)}L${P(-12, 20, 20)}`} /></g></g>
      <g className="mg-move" style={{ ...at(0.5, 1.4), '--y': '34px' }}><Block x={-17} y={-17} z={40} w={34} d={34} h={8} ink="navy" /><path d={face([-10, -10, 48.3], [10, -10, 48.3], [10, 10, 48.3], [-10, 10, 48.3])} fill={C.gold} className="mg-breathe" /></g>
      <path d={`M${P(-27, 27, 14)}v18M${P(27, 27, 14)}v18M${P(27, -27, 14)}v18M${P(-17, 17, 40)}v18M${P(17, 17, 40)}v18M${P(17, -17, 40)}v18`} stroke={C.blue} strokeOpacity=".5" strokeWidth="1.3" strokeDasharray="2.5 3.5" className="mg-show" style={at(1.6, 0.6)} />
    </>
  ),
  // A transparent process: three steps in the open, ticked off in order
  (id) => (
    <>
      <ellipse cy="22" rx="76" ry="28" fill={C.navy} opacity=".06" />
      {[[-1, 8], [0, 24], [1, 40]].map(([k, h], i) => <g key={k}><Block x={k * 27 - 15} y={-k * 27 - 15} z={-10} w={30} d={30} h={h} ink="sky" /><g transform={`translate(${P(k * 27, -k * 27, h - 10)}) scale(1.225 .707)`}><circle r="10" fill="#fff" /><circle r="10" fill="none" stroke={C.blue} strokeWidth="2.6" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.6 + i * 1.1, 0.8)} /><path d="M-4.5.2l3.2 3.4 5.9-6.6" fill="none" stroke={C.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(1.1 + i * 1.1, 0.5)} /></g></g>)}
      <g className="mg-land" style={{ ...at(0.3, 3.4), offsetPath: `path('M${P(-27, 27, -2)}Q${P(-13, 13, 44)} ${P(0, 0, 14)}Q${P(13, -13, 60)} ${P(27, -27, 30)}')` }}><Person P={P} id={id} x={0} y={0} s={0.82} ink="gold" skin={1} hair={1} /></g>
    </>
  ),
  // Straight answers: a plain no, given early, and the way that does work
  (id) => (
    <>
      <ellipse cy="24" rx="66" ry="26" fill={C.navy} opacity=".06" />
      <Block x={-46} y={-34} z={-8} w={84} d={68} h={8} ink="sky" />
      <Person P={P} id={id} x={-34} y={2} ink="navy" hair={2} arm="out" s={1.05} />
      <Person P={P} id={id} x={4} y={-26} ink="gold" skin={2} hair={1} arm="back" s={1.05} />
      <Block x={-14} y={-2} w={32} d={26} h={13} />
      {/* The idea that will not work is set down; one that will takes its place */}
      <Slide x={-22} y={-14} z={13} d={1.3} t={0.9}><Block x={18} y={20} w={14} d={14} h={12} ink="grey" /></Slide>
      <g className="mg-drop" style={at(2.8, 0.7)}><Block x={-6} y={4} z={13} w={15} d={15} h={14} ink="gold" /></g>
      <g transform="translate(-30 -66)"><g className="mg mg-pop" style={{ ...at(0.6, 0.5), transformOrigin: '30% 100%' }}><Bubble w={34} h={27}><g className="mg-hide" style={at(2.1, 0.3)}><path d="M12 8.500l10 10M22 8.500l-10 10" stroke="#8795aa" strokeWidth="4" strokeLinecap="round" /></g><g className="mg-show" style={at(2.2, 0.4)}><path d="M10.5 14l4.6 5L24 9" fill="none" stroke="#2f7546" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g></Bubble></g></g>
    </>
  ),
]

export default function WhyScene({ i, className = '' }) {
  return <Scene every={7.5} className={className}>{(id) => <svg viewBox="-86 -72 172 132" className="h-full w-full overflow-visible"><PeoplePaint id={id} />{scenes[i](id)}</svg>}</Scene>
}
