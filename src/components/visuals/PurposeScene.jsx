import Scene from '../motion/Scene'
import { at, C, Line } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, Wall } from '../illustrations/iso'
import { Drum, Flask, PeoplePaint, Person, Seal, Star } from '../illustrations/people'

/** About page: the vision (every innovator raised up and recognised) and the mission (claim, fund, grow). */
const P = iso(0, 0)
const Block = (props) => <IsoBlock P={P} {...props} />
const S = 68 // half the distance between neighbours, along both axes: side by side on screen

/** A plinth built up in layers; its innovator steps on, and the star comes out above. */
function Plinth({ id, at: k, n, ink, d, held, coat, ...who }) {
  const [x, y] = [k * S, -k * S]
  const top = 8 + n * 15
  return (
    <>
      <Drum P={P} x={x} y={y} r={38} h={8} />
      {Array.from({ length: n }, (_, i) => <g key={i} className="mg-drop" style={at(d + i * 0.22, 0.7)}><Drum P={P} x={x} y={y} z={8 + i * 15} r={30} h={14} ink={i % 2 ? 'white' : ink} /></g>)}
      <g className="mg-drop" style={at(d + n * 0.22 + 0.2, 0.8)}><Person P={P} id={id} x={x} y={y} z={top} s={1.15} arm="out" ink={coat} {...who} /><g transform={`translate(${P(x, y, top)})`}>{held}</g></g>
      <Star x={x * 1.732} y={-top - 72} d={d + n * 0.22 + 1.1} s={1.1} />
    </>
  )
}

const scenes = {
  vision: (id) => (
    <>
      <ellipse cy="16" rx="196" ry="52" fill={C.navy} opacity=".05" />
      <Plinth id={id} at={-1} n={2} ink="blue" coat="navy" d={0.3} skin={1} hair={1} held={<g transform="translate(25 -28)"><path d="M-8-5l8-4.600L8-5V4L0 8.6-8 4z" fill="#f0c268" /><path d="M-8-5l8-4.600L8-5 0-.4z" fill="#fdeabc" /><path d="M0-.4L8-5V4L0 8.600z" fill="#d79c36" /></g>} />
      <Plinth id={id} at={0} n={4} ink="gold" coat="white" d={0.9} skin={0} hair={2} held={<g transform="translate(25 -17) scale(.75)"><Flask P={P} id={id} x={0} y={0} /></g>} />
      <Plinth id={id} at={1} n={3} ink="navy" coat="gold" d={1.6} skin={2} hair={1} held={<g transform="translate(25 -26)"><path d="M0 6V-6" stroke="#4f8f52" strokeWidth="2.4" strokeLinecap="round" /><path d="M0-3C-9-3-11-8-11-14c8 0 11 4 11 11z" fill="#7dbb6c" /><path d="M0-6c0-9 4-12 12-12 0 8-4 12-12 12z" fill="#4f9a55" /></g>} />
    </>
  ),
  mission: (id) => (
    <>
      <ellipse cy="20" rx="192" ry="56" fill={C.goldInk} opacity=".07" />
      {/* Claim */}
      <Block x={-S - 33} y={S - 33} w={66} d={66} h={22} ink="blue" />
      <g className="mg-drop" style={at(0.3, 0.8)}><Block x={-S - 20} y={S - 8} z={22} w={42} d={6} h={52} /><Wall at={P(-S - 20, S - 2, 74)}><path d="M0 0h42v11H0z" fill={C.gold} />{[18, 25, 32].map((y, i) => <Line key={y} x={5} y={y} w={32 - i * 6} h={3} d={0.9 + i * 0.2} />)}</Wall></g>
      <Seal x={-S * 1.732 + 24} y={-38} d={1.7} r={10} />
      {/* Fund */}
      <Block x={-33} y={-33} w={66} d={66} h={48} ink="gold" />
      {[[-13, 11, 4], [15, -13, 7], [15, 17, 2]].flatMap(([x, y, n], a) => { const [cx, cy] = P(x, y, 48).split(' ').map(Number); return Array.from({ length: n }, (_, i) => <g key={`${a}${i}`} className="mg-drop" style={at(2 + a * 0.25 + i * 0.14, 0.55)}><FlatCoin cx={cx} cy={cy - i * 5.6} r={15} /></g>) })}
      {/* Grow */}
      <Block x={S - 33} y={-S - 33} w={66} d={66} h={76} ink="navy" />
      <g transform={`translate(${P(S, -S, 76)})`}>
        <ellipse rx="24" ry="13" fill="#7dbb6c" opacity=".5" />
        <path d="M0 0C-2-18 3-26 0-46" fill="none" stroke="#8a6a4a" strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(3.2, 0.9)} />
        {[[0, -58, 25], [-19, -44, 16], [19, -46, 16]].map(([x, y, r], i) => <g key={x} transform={`translate(${x} ${y})`}><circle r={r} fill={`url(#${id}-leaf)`} className="mg mg-pop" style={at(3.7 + i * 0.2, 0.8)} /></g>)}
        {[[-8, -62], [12, -52], [-20, -44], [4, -44]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="4.2" fill={C.gold} stroke="#fff" strokeWidth="1" className="mg mg-pop" style={at(4.4 + i * 0.15, 0.5)} />)}
      </g>
      {/* The way up */}
      <g className="mg-land" style={{ ...at(1.2, 3.4), offsetPath: `path('M${P(-S + 22, S + 22, 22)}Q${P(-S + 56, S - 18, 74)} ${P(-14, 24, 48)}Q${P(30, 0, 104)} ${P(S - 22, -S + 24, 76)}')` }}><Person P={P} id={id} x={0} y={0} ink="white" skin={1} hair={1} arm="out" /></g>
    </>
  ),
}

export default function PurposeScene({ of, className = '' }) {
  return (
    <Scene every={11} amount={0.4} className={className}>
      {(id) => <svg viewBox="-200 -182 400 256" className="h-full w-full overflow-visible"><PeoplePaint id={id} />{scenes[of](id)}</svg>}
    </Scene>
  )
}
