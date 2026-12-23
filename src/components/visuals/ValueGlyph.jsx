import Scene from '../motion/Scene'
import { at, C } from '../illustrations/scenery'
import { Block as IsoBlock, iso, poly } from '../illustrations/iso'
import { Drum, PeoplePaint, Person, Slide, Star } from '../illustrations/people'

/**
 * About page: each value as one small object. Accuracy, an arrow in the centre of its mark; Clarity, a block
 * that turns to glass so its reasoning shows; Partnership, two sides that meet; Curiosity, a lens that finds something.
 */
const P = iso(0, 0)
const Block = (props) => <IsoBlock P={P} {...props} />
const face = (...pts) => poly(...pts.map((p) => P(...p)))

const scenes = [
  // Accuracy
  () => (
    <>
      <ellipse cy="33" rx="46" ry="20" fill={C.navy} opacity=".07" />
      <Drum P={P} x={0} y={8} z={-32} r={20} h={6} />
      <path d={`M${P(0, 4, -28)}V${Number(P(0, 4, 0).split(' ')[1])}`} stroke={C.navy} strokeWidth="5" strokeLinecap="round" />
      <g transform={`matrix(.866 .5 0 1 ${P(0, -7, 12)})`}><circle r="37" fill="#0a63a8" /></g>
      <g transform={`matrix(.866 .5 0 1 ${P(0, 0, 12)})`}>{[[37, '#3ba4e0'], [28, '#fff'], [19, '#3ba4e0'], [10, C.gold]].map(([r, f]) => <circle key={r} r={r} fill={f} />)}<circle r="10" fill="none" stroke={C.gold} strokeWidth="3" className="mg mg-ripple" style={at(1.5, 2.2)} /></g>
      <Slide y={95} d={0.6} t={0.9}><path d={`M${P(0, 0, 12)}L${P(0, 44, 12)}`} stroke={C.navy} strokeWidth="3.6" strokeLinecap="round" /><path d={face([0, 34, 12], [0, 48, 20], [0, 56, 20], [0, 44, 12], [0, 56, 4], [0, 48, 4])} fill={C.amber} /></Slide>
    </>
  ),
  // Clarity
  () => (
    <>
      <ellipse cy="36" rx="58" ry="26" fill={C.navy} opacity=".06" />
      <path d={face([-28, -28, -14], [28, -28, -14], [28, 28, -14], [-28, 28, -14])} fill="#dff1fb" />
      {[['navy', -14, 40, 0.9], ['blue', -2, 30, 1.2], ['gold', 10, 20, 1.5]].map(([ink, z, w, d]) => <g key={ink} className="mg-show" style={at(d, 0.7)}><Block x={-w / 2} y={-w / 2} z={z} w={w} d={w} h={11} ink={ink} /></g>)}
      <g stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"><path d={face([-28, 28, 42], [28, 28, 42], [28, 28, -14], [-28, 28, -14])} fill="#a9daf4" fillOpacity=".3" /><path d={face([28, -28, 42], [28, 28, 42], [28, 28, -14], [28, -28, -14])} fill="#5fb0de" fillOpacity=".3" /><path d={face([-28, -28, 42], [28, -28, 42], [28, 28, 42], [-28, 28, 42])} fill="#dff1fb" fillOpacity=".5" /></g>
      <path d={face([-20, 28, 38], [-10, 28, 38], [-22, 28, -10], [-26, 28, -10])} fill="#fff" fillOpacity=".5" />
      <g className="mg-hide" style={at(0.9, 1.3)}><Block x={-28} y={-28} z={-14} w={56} d={56} h={56} ink="navy" /></g>
    </>
  ),
  // Partnership
  (id) => (
    <>
      <ellipse cy="32" rx="72" ry="26" fill={C.navy} opacity=".06" />
      <Slide x={-26} y={26} d={0.4} t={1.3}><Block x={-44} y={0} z={-10} w={44} d={44} h={14} ink="blue" /></Slide>
      <Slide x={26} y={-26} d={0.4} t={1.3}><Block x={0} y={-44} z={-10} w={44} d={44} h={14} ink="gold" /></Slide>
      <Slide x={-26} y={26} d={0.4} t={1.3}><Person P={P} id={id} x={-16} y={16} z={4} ink="navy" skin={1} hair={1} arm="out" /></Slide>
      <Slide x={26} y={-26} d={0.4} t={1.3}><Person P={P} id={id} x={16} y={-16} z={4} ink="white" hair={2} arm="back" /></Slide>
      <Star y={-46} d={1.7} s={0.6} />
    </>
  ),
  // Curiosity
  () => (
    <>
      <ellipse cy="30" rx="66" ry="30" fill={C.navy} opacity=".06" />
      {[-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => {
        const found = a === 0 && b === 0
        return <g key={`${a}${b}`}><Block x={a * 24 - 10} y={b * 24 - 10} z={-4} w={20} d={20} h={found ? 12 : 8 + ((a + b + 2) % 3) * 4} ink={(a * b) % 2 ? 'white' : 'blue'} />{found && <g className="mg-drop" style={at(2, 0.7)}><Block x={-10} y={-10} z={8} w={20} d={20} h={15} ink="gold" /></g>}</g>
      }))}
      <Star y={-42} d={2.4} s={0.62} />
      <g transform="translate(0 -14)"><g className="mg-move" style={{ ...at(0.3, 1.9), '--x': '-38px', '--y': '14px' }}><path d="M15 15l17 17" stroke={C.navy} strokeWidth="7.5" strokeLinecap="round" /><path d="M23 23l9 9" stroke={C.gold} strokeWidth="7.5" strokeLinecap="round" /><circle r="21" fill="#fff" fillOpacity=".18" stroke={C.navy} strokeWidth="4.6" /><path d="M-12-7a14 14 0 0 1 10-7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g></g>
    </>
  ),
]

export default function ValueGlyph({ i, className = '' }) {
  return <Scene every={7} className={className}>{(id) => <svg viewBox="-82 -66 164 124" className="h-full w-full overflow-visible"><PeoplePaint id={id} />{scenes[i](id)}</svg>}</Scene>
}
