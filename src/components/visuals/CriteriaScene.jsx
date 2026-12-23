import Scene from '../motion/Scene'
import { at, C, Line, Paint, Paper, Tick } from '../illustrations/scenery'

/**
 * SR&ED page: the three questions the CRA asks, as small experiments. Uncertainty, a way ahead lost in fog;
 * Systematic investigation, tries that fail until one holds; Advancement, a new step above what was known.
 */
const Cloud = ({ x, y, s, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path className="mg mg-bob" style={{ '--t': `${5 + s * 2}s` }} fill="#dbe5ef" fillOpacity={o} d="M-34 14a14 14 0 0 1 2-28 20 20 0 0 1 37-7 17 17 0 0 1 27 12 12 12 0 0 1 0 23z" /></g>
)

const scenes = [
  // Technological uncertainty
  (id) => (
    <>
      <path d="M12 96C50 96 62 72 92 70" fill="none" stroke={C.blue} strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.2, 1.4)} />
      <circle cx="12" cy="96" r="7" fill="#fff" stroke={C.blue} strokeWidth="4" />
      {['M96 69C130 64 150 34 196 26', 'M96 70C134 72 160 68 204 66', 'M96 72C130 78 154 98 198 104'].map((d, i) => <path key={d} d={d} fill="none" stroke={C.navy} strokeOpacity=".3" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 9" className="mg-show" style={at(1.4 + i * 0.3, 0.8)} />)}
      <Cloud x={176} y={36} s={0.9} o={0.95} /><Cloud x={200} y={74} s={0.8} o={0.9} /><Cloud x={160} y={100} s={0.75} o={0.95} />
      <g className="mg mg-pop" style={at(1.5, 0.8)}>
        <circle cx="112" cy="58" r="25" fill={`url(#${id}-gold)`} stroke="#fff" strokeWidth="2" />
        <path d="M104.5 51.5c0-10 15.5-10 15.5 0 0 6.5-7.8 6-7.8 12.5" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" /><circle cx="112.2" cy="71" r="2.6" fill={C.ink} />
      </g>
    </>
  ),
  // Systematic investigation
  (id) => (
    <>
      {[0, 1, 2].map((i) => {
        const x = 18 + i * 68
        const won = i === 2
        return (
          <g key={i} className="mg mg-rise" style={at(0.1 + i * 0.9, 0.6)}>
            <Paper x={x} y={22} w={56} h={78} />
            <path d={`M${x + 22} 34h12M${x + 24} 34v13L${x + 13} 68a4 4 0 0 0 3.6 6h22.8a4 4 0 0 0 3.6-6L${x + 32} 47V34`} fill="#f1f7fc" stroke={C.navy} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
            <path d={`M${x + 18.5} 59h19l5 9.5a3 3 0 0 1-2.7 4.3h-23.6a3 3 0 0 1-2.7-4.3z`} fill={`url(#${id}-${won ? 'gold' : 'blue'})`} opacity={won ? 1 : 0.55} className="mg mg-y" style={at(0.5 + i * 0.9, 0.7)} />
            <Line x={x + 12} y={84} w={32} d={0.7 + i * 0.9} />
          </g>
        )
      })}
      {[46, 114].map((x, i) => (
        <g key={x} className="mg mg-pop" style={at(1.05 + i * 0.9, 0.5)}><circle cx={x + 24} cy="24" r="10" fill="#fff" stroke={C.navy} strokeOpacity=".25" /><path d={`M${x + 20} 20l8 8m0-8l-8 8`} stroke="#7f8fa6" strokeWidth="2.6" strokeLinecap="round" /></g>
      ))}
      <Tick x={206} y={24} r={12} d={3} fill={C.blue} />
    </>
  ),
  // Advancement
  (id) => (
    <>
      {[[18, 74, 28], [60, 58, 44], [102, 42, 60]].map(([x, y, h], i) => <rect key={x} x={x} y={y} width="38" height={h} rx="7" fill="#dbe6f1" className="mg mg-y" style={at(0.1 + i * 0.2, 0.7)} />)}
      <path d="M12 36h196" stroke={C.navy} strokeOpacity=".28" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
      <rect x="144" y="16" width="46" height="86" rx="8" fill={`url(#${id}-blue)`} className="mg mg-y" style={at(1.2, 1.2)} />
      <g className="mg mg-pop" style={at(2.3, 0.9)}><path d="M167-8l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill={`url(#${id}-gold)`} stroke="#fff" strokeWidth="1.5" /></g>
      <circle cx="167" cy="10" r="16" fill="none" stroke={C.gold} strokeWidth="2" className="mg mg-ripple" style={at(2.8, 2.6)} />
    </>
  ),
]

export default function CriteriaScene({ i, className = '' }) {
  return (
    <Scene every={7} className={className}>
      {(id) => <svg viewBox="0 -12 224 124" className="h-full w-full overflow-visible"><Paint id={id} />{scenes[i](id)}</svg>}
    </Scene>
  )
}
