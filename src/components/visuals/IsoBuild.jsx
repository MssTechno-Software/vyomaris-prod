import Scene from '../motion/Scene'
import { at, C } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, Plate, poly } from '../illustrations/iso'

/**
 * Services page: each practice built from blocks on a plate. SR&ED stacks a year's evidence into one file;
 * funding stacks sources of money until something grows; finance raises a plan, step by step.
 */
const P = iso(200, 122)
const Block = (props) => <IsoBlock P={P} {...props} />

/** A tower that rises out of the plate: it slides up behind a clip along its own footprint. */
function Tower({ id, x, y, s, h, ink, d }) {
  const clip = `${id}-t${x}`
  return (
    <>
      <clipPath id={clip}><path d={`M${P(x - 1, y + s + 1)}L${P(x + s + 1, y + s + 1)}L${P(x + s + 1, y - 1)}V-60H0z`} /></clipPath>
      <path d={poly(P(x + 4, y + 10), P(x + s + 14, y + 10), P(x + s + 14, y + s + 8), P(x + 4, y + s + 8))} fill={C.navy} opacity=".08" />
      <g clipPath={`url(#${clip})`}><g className="mg-move" style={{ ...at(d, 1.3), '--y': `${h + 4}px` }}><Block x={x} y={y} w={s} d={s} h={h} ink={ink} /></g></g>
    </>
  )
}

/** A coin dropped onto the plate, its foot at height z. */
const Coin = ({ x, y, z, d }) => {
  const [cx, cy] = P(x, y, z).split(' ').map(Number)
  return <g className="mg-drop" style={at(d, 0.6)}><FlatCoin cx={cx} cy={cy} /></g>
}

const scenes = {
  sred: () => (
    <>
      {[['white', 0.2], ['blue', 0.7], ['white', 1.2], ['navy', 1.7], ['white', 2.2]].map(([ink, d], i) => (
        <g key={i} className="mg-drop" style={at(d, 0.7)}><Block x={-50} y={-50} z={i * 14} w={100} d={100} h={9} ink={ink} /></g>
      ))}
      <g className="mg-show" style={at(2.6, 0.5)} stroke={C.navy} strokeOpacity=".22" strokeWidth="4" strokeLinecap="round">
        {[[-34, 14], [-20, 30], [-6, 4]].map(([y, x]) => <path key={y} d={`M${P(-36, y, 65)}L${P(x, y, 65)}`} />)}
      </g>
      <g className="mg-drop" style={at(3, 0.7)}>
        <Block x={8} y={8} z={65} w={34} d={34} h={8} ink="gold" />
        <path d={`M${P(16, 27, 73)}L${P(24, 34, 73)}L${P(34, 15, 73)}`} fill="none" stroke={C.ink} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {[[-68, 40, 'gold', 3.5], [52, -68, 'blue', 3.8], [54, 54, 'white', 4.1]].map(([x, y, ink, d]) => <g key={d} className="mg-drop" style={at(d, 0.6)}><Block x={x} y={y} w={14} d={14} h={14} ink={ink} /></g>)}
    </>
  ),
  grants: () => (
    <>
      {[[-34, -34, 6, 1.7], [32, -32, 2, 0.2], [-32, 34, 4, 0.7]].map(([x, y, n, d]) => Array.from({ length: n }, (_, i) => <Coin key={`${x}${y}${i}`} x={x} y={y} z={i * 9} d={d + i * 0.2} />))}
      <Block x={18} y={18} w={36} d={36} h={5} ink="navy" />
      <path d={`M${P(36, 36, 5)}v-34`} stroke="#4f8f52" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(3, 0.8)} />
      <g transform={`translate(${P(36, 36, 5)})`}>
        <g className="mg mg-pop" style={at(3.5, 0.8)}><path d="M0-22C-18-22-24-32-24-42c15 0 24 7 24 20z" fill="#7dbb6c" /></g>
        <g className="mg mg-pop" style={at(3.8, 0.8)}><path d="M0-30c0-17 8-25 25-26 1 15-7 26-25 26z" fill="#4f9a55" /></g>
      </g>
    </>
  ),
  finance: (id) => (
    <>
      {/* Side by side across the plate, so each tower is seen whole */}
      {[[-66, 40, 18, 'white', 0.2], [-38, 12, 34, 'blue', 0.5], [-10, -16, 52, 'navy', 0.8], [18, -44, 74, 'gold', 1.1]].map(([x, y, h, ink, d]) => <Tower key={x} id={id} x={x} y={y} s={24} h={h} ink={ink} d={d} />)}
      <path d={`M${P(-54, 52, 36)}L${P(-26, 24, 52)}L${P(2, -4, 70)}L${P(30, -32, 92)}`} fill="none" stroke={C.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(2, 1.4)} />
      {[[-54, 52, 36], [-26, 24, 52], [2, -4, 70], [30, -32, 92]].map(([x, y, z], i) => { const [cx, cy] = P(x, y, z).split(' '); return <circle key={x} cx={cx} cy={cy} r="4.6" fill="#fff" stroke={C.blue} strokeWidth="2.6" className="mg mg-pop" style={at(1.9 + i * 0.35, 0.5)} /> })}
      {[[46, 0, 'blue', 3.3], [24, 24, 'white', 3.5], [0, 46, 'gold', 3.7]].map(([x, y, ink, d]) => <g key={d} className="mg-drop" style={at(d, 0.6)}><Block x={x} y={y} w={18} d={18} h={7} ink={ink} /></g>)}
    </>
  ),
}

export default function IsoBuild({ practice, className = '' }) {
  return (
    <Scene every={8} className={className}>
      {(id) => <svg viewBox="50 22 300 192" className="h-full w-full overflow-visible"><Plate P={P} size={156} />{scenes[practice](id)}</svg>}
    </Scene>
  )
}
