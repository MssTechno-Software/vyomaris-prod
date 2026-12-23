import Scene from '../motion/Scene'
import { at, C, Paint } from '../illustrations/scenery'

/** Calculator page: the three steps in motion. A form filling in, keys being pressed, a result dividing up. */
const scenes = [
  (id) => (
    <>
      <rect x="14" y="9" width="36" height="47" rx="7" fill="#fff" stroke={C.blue} strokeWidth="2.6" /><rect x="24" y="5" width="16" height="8" rx="4" fill={`url(#${id}-gold)`} />
      {[[22, 20], [31, 14], [40, 18], [49, 9]].map(([y, w], i) => (
        <g key={y} transform={`translate(20 ${y - 2})`}><circle cx="2" cy="1.8" r="2" fill={C.amber} className="mg mg-pop" style={at(0.3 + i * 0.6, 0.4)} /><rect x="7" width={w} height="3.6" rx="1.8" fill={C.blue} className="mg mg-x" style={at(0.45 + i * 0.6, 0.6)} /></g>
      ))}
    </>
  ),
  (id) => (
    <>
      <rect x="13" y="6" width="38" height="52" rx="8" fill="#fff" stroke={C.blue} strokeWidth="2.6" />
      <rect x="19" y="12" width="26" height="11" rx="3.5" fill="#dff1fb" /><rect x="22" y="15.5" width="20" height="4" rx="2" fill={C.blue} className="mg mg-x" style={at(2.4, 1)} />
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => {
        const k = [4, 0, 8, 2, 6, 1, 7, 3, 5][r * 3 + c]
        return <g key={`${r}${c}`}><rect x={19 + c * 9.5} y={28 + r * 9} width="7" height="6" rx="2" fill="#cbd9e8" /><rect x={19 + c * 9.5} y={28 + r * 9} width="7" height="6" rx="2" fill={`url(#${id}-${k === 8 ? 'gold' : 'blue'})`} className="mg-halo" style={at(0.2 + k * 0.28, 5)} /></g>
      }))}
    </>
  ),
  (id) => (
    <>
      <circle cx="32" cy="32" r="15" fill="none" stroke="#dfe8f1" strokeWidth="13" />
      {[[0, 0.62, `url(#${id}-blue)`, 0.3], [0.62, 0.26, `url(#${id}-gold)`, 1.4], [0.88, 0.12, C.navy, 2]].map(([from, len, ink, d]) => (
        <g key={from} transform={`rotate(${from * 360 - 90} 32 32)`}><circle cx="32" cy="32" r="15" fill="none" stroke={ink} strokeWidth="13" pathLength="1" strokeDasharray={`${len} 1`} className="mg-arc" style={at(d, len * 1.8 + 0.2)} /></g>
      ))}
    </>
  ),
]

export default function CalcGlyph({ i, className = '' }) {
  return (
    <Scene every={6} className={className}>
      {(id) => <svg viewBox="0 0 64 64" className="h-full w-full"><Paint id={id} />{scenes[i](id)}</svg>}
    </Scene>
  )
}
