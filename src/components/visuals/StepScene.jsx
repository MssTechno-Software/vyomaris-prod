import Scene from '../motion/Scene'
import { at, C, Line, Paint, Paper, Tick } from '../illustrations/scenery'

/**
 * Process page: one scene per step, saying in pictures what the step does.
 * Discover a conversation; Understand a lens over your records; Assess a gauge that settles;
 * Strategize a route between milestones; Execute documents being completed; Support & Grow a yearly cycle.
 */
const Bubble = ({ x, y, w, h, left, fill, d, children }) => (
  <g className="mg mg-pop" style={at(d, 0.6)}>
    <path d={left ? `M${x + 16} ${y + h - 2}l-6 14 18-14z` : `M${x + w - 16} ${y + h - 2}l6 14-18-14z`} fill={fill} />
    <rect x={x} y={y} width={w} height={h} rx="15" fill={fill} stroke={fill === '#fff' ? C.navy : 'none'} strokeOpacity=".1" />
    {children}
  </g>
)

const scenes = [
  // Discover
  (id) => (
    <>
      <Bubble x={26} y={26} w={132} h={56} left fill="#fff" d={0.1}><Line x={44} y={44} w={92} d={0.5} /><Line x={44} y={57} w={64} d={0.7} /></Bubble>
      <Bubble x={122} y={92} w={132} h={56} fill={`url(#${id}-blue)`} d={1.2}><Line x={140} y={110} w={94} d={1.6} fill="#fff" o={0.9} /><Line x={140} y={123} w={58} d={1.8} fill="#fff" o={0.6} /></Bubble>
      <Bubble x={186} y={22} w={72} h={44} left fill={`url(#${id}-gold)`} d={2.4}>
        {[208, 222, 236].map((x, i) => <circle key={x} cx={x} cy="44" r="3.6" fill={C.ink} className="mg-breathe" style={at(2.8 + i * 0.22)} />)}
      </Bubble>
    </>
  ),
  // Understand
  () => (
    <>
      {[[34, 40, -7], [104, 26, 0], [174, 40, 7]].map(([x, y, r], i) => (
        <g key={x} transform={`rotate(${r} ${x + 36} ${y + 100})`}>
          <g className="mg mg-rise" style={at(0.1 + i * 0.15, 0.7)}>
            <Paper x={x} y={y} w={72} h={96} />
            {[0, 1, 2, 3, 4].map((k) => <Line key={k} x={x + 12} y={y + 16 + k * 14} w={[48, 36, 44, 30, 40][(k + i) % 5]} fill={k === i + 1 ? C.amber : C.ink} o={k === i + 1 ? 0.9 : 0.14} />)}
          </g>
        </g>
      ))}
      <g className="mg-loop-lens" style={{ '--t': '6s' }}>
        <path d="M22 22l17 17" stroke={C.navy} strokeWidth="8" strokeLinecap="round" />
        <circle r="27" fill="#dff3fd" fillOpacity=".55" stroke={C.blue} strokeWidth="5" />
        <path d="M-14-10A18 18 0 0 1 2-18" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </>
  ),
  // Assess
  (id) => {
    const arc = (a, b, r = 82) => { const p = (q) => [140 + Math.cos(q) * r, 128 + Math.sin(q) * r].map((n) => n.toFixed(1)).join(' '); return `M${p(a)}A${r} ${r} 0 0 1 ${p(b)}` }
    return (
      <>
        {[['#dfe7f0', 0], [C.gold, 1], [`url(#${id}-blue)`, 2]].map(([c, i]) => (
          <path key={i} d={arc(Math.PI * (1 + i / 3) + 0.05, Math.PI * (1 + (i + 1) / 3) - 0.05)} fill="none" stroke={i === 2 ? C.blue : c} strokeWidth="19" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.1 + i * 0.25, 0.7)} />
        ))}
        <g transform="rotate(48 140 128)"><g className="mg-needle"><path d="M136 130L140 64l4 66z" fill={C.navy} /></g></g>
        <circle cx="140" cy="128" r="11" fill={C.navy} /><circle cx="140" cy="128" r="4.5" fill="#fff" />
        <Tick x={214} y={70} r={13} d={2.7} fill={C.blue} />
      </>
    )
  },
  // Strategize
  (id) => (
    <>
      <path d="M34 128C70 128 66 80 102 80S146 118 182 104 206 44 246 40" fill="none" stroke={C.navy} strokeOpacity=".12" strokeWidth="7" strokeLinecap="round" />
      <path d="M34 128C70 128 66 80 102 80S146 118 182 104 206 44 246 40" fill="none" stroke={C.blue} strokeWidth="3.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.3, 2.8)} />
      {[[34, 128, 0.2, 'blue'], [102, 80, 1.1, 'gold'], [182, 104, 1.8, 'navy']].map(([x, y, d, c]) => (
        <g key={x} className="mg mg-pop" style={at(d, 0.6)}><circle cx={x} cy={y} r="12" fill="#fff" stroke={C.navy} strokeOpacity=".12" /><circle cx={x} cy={y} r="7" fill={`url(#${id}-${c})`} /></g>
      ))}
      <g className="mg mg-drop" style={at(2.7, 0.7)}>
        <path d="M246 40V4" stroke={C.navy} strokeWidth="3.5" strokeLinecap="round" /><path d="M247.5 5h30l-7 10 7 10h-30z" fill={`url(#${id}-gold)`} />
      </g>
      <Line x={62} y={54} w={52} d={1.4} /><Line x={62} y={64} w={34} d={1.5} o={0.1} /><Line x={150} y={132} w={60} d={2.1} /><Line x={150} y={142} w={38} d={2.2} o={0.1} />
    </>
  ),
  // Execute
  (id) => (
    <>
      <Paper x={40} y={24} w={108} h={126} className="mg mg-rise" style={at(0.05, 0.6)} />
      <path d="M50 24h88a10 10 0 0 1 10 10v12H40V34a10 10 0 0 1 10-10z" fill={`url(#${id}-gold)`} />
      {[62, 80, 98, 116, 134].map((y, i) => <g key={y}><Line x={76} y={y - 2} w={[56, 42, 60, 36, 50][i]} d={0.5 + i * 0.45} /><Tick x={60} y={y} r={6.5} d={0.75 + i * 0.45} fill={C.blue} /></g>)}
      <Paper x={164} y={48} w={84} h={102} className="mg mg-rise" style={at(0.3, 0.6)} />
      {[34, 50, 44, 68].map((h, i) => <rect key={i} x={175 + i * 16} y={136 - h} width="11" height={h} rx="3" fill={`url(#${id}-${i === 3 ? 'gold' : 'blue'})`} className="mg mg-y" style={at(1 + i * 0.3, 0.8)} />)}
      <Line x={176} y={58} w={40} />
    </>
  ),
  // Support & Grow
  (id) => (
    <>
      <circle cx="140" cy="86" r="60" fill="none" stroke={C.navy} strokeOpacity=".09" strokeWidth="9" />
      <g className="mg mg-spin" style={{ '--t': '7s' }}>
        <circle cx="140" cy="86" r="60" fill="none" stroke="none" />
        <path d="M140 26a60 60 0 0 1 58 45" fill="none" stroke={C.blue} strokeWidth="9" strokeLinecap="round" />
        <path d="M140 146a60 60 0 0 1-58-45" fill="none" stroke={C.gold} strokeWidth="9" strokeLinecap="round" />
      </g>
      <path d="M140 118V84" stroke="#4f8f52" strokeWidth="4.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.3, 0.9)} />
      <g className="mg mg-pop" style={at(0.9, 0.8)}><path d="M140 88c-22 0-28-12-28-24 18 0 28 8 28 24z" fill="#7dbb6c" /></g>
      <g className="mg mg-pop" style={at(1.3, 0.8)}><path d="M140 80c0-20 10-30 30-31 1 18-8 31-30 31z" fill="#4f9a55" /></g>
      <path d="M118 120q22-8 44 0" fill="none" stroke={C.goldInk} strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      <g fill={`url(#${id}-gold)`}>{[[222, 40, 2], [52, 118, 2.6]].map(([x, y, d]) => <path key={x} className="mg mg-pop" style={at(d, 0.6)} d={`M${x} ${y - 11}l3 8 8 3-8 3-3 8-3-8-8-3 8-3z`} />)}</g>
    </>
  ),
]

export default function StepScene({ step, className = '' }) {
  return (
    <Scene every={6.5} className={className}>
      {(id) => <svg viewBox="0 0 280 172" className="h-full w-full overflow-visible"><Paint id={id} />{scenes[step](id)}</svg>}
    </Scene>
  )
}
