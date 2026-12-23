import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { animate, useReducedMotion } from 'motion/react'
import { CalendarDays, Percent, UsersRound } from 'lucide-react'
import usePlay from '../../hooks/usePlay'
import { at, C, Paint, Paper } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, Plate, Wall } from '../illustrations/iso'

/**
 * Corporate finance hero: a decision put through the model. Three decisions take turns (raise capital, buy a
 * business, restructure debt); for each, the scene acts it out, the assumptions move, and the forecast and
 * the mix of capital follow. Illustrative shapes, no figures.
 */
const TURN = 5200
const P = iso(122, 150)
const Block = (props) => <IsoBlock P={P} {...props} />

// forecast (six points from today), spread between scenarios, three assumptions, share of each capital source
const DECISIONS = [
  { id: 'capital', model: [0.34, 0.4, 0.5, 0.63, 0.76, 0.86, 0.17, 0.78, 0.4, 0.85, 0.24, 0.2, 0.16, 0.4] },
  { id: 'ma', model: [0.34, 0.27, 0.4, 0.58, 0.7, 0.79, 0.25, 0.5, 0.85, 0.35, 0.28, 0.12, 0.38, 0.22] },
  { id: 'restructuring', model: [0.34, 0.31, 0.35, 0.43, 0.52, 0.62, 0.11, 0.25, 0.22, 0.6, 0.46, 0.22, 0.16, 0.16] },
]
const PAST = [0.16, 0.23, 0.21, 0.29, 0.34]
const LAYERS = ['blue', 'gold', 'aqua', 'navy']
const TODAY = 330
const RIGHT = 566
const yOf = (v) => 304 - v * 190

/** Moves the model from one decision's numbers to the next. */
function useMorph(target) {
  const reduce = useReducedMotion()
  const now = useRef(target)
  const [values, setValues] = useState(target)
  useEffect(() => {
    const from = now.current
    if (from === target) return
    const controls = animate(0, 1, {
      duration: reduce ? 0 : 1.4,
      ease: [0.45, 0, 0.2, 1],
      onUpdate: (p) => { now.current = target.map((v, i) => from[i] + (v - from[i]) * p); setValues(now.current) },
    })
    return () => controls.stop()
  }, [target, reduce])
  return values
}

/** Smooth curve through points. */
const curve = (pts) => pts.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y.toFixed(1)}`
  const [bx, by] = pts[i - 2] ?? pts[i - 1]
  const [px, py] = pts[i - 1]
  const [ax, ay] = pts[i + 1] ?? pts[i]
  return `${d}C${[px + (x - bx) / 6, py + (y - by) / 6, x - (ax - px) / 6, y - (ay - py) / 6, x, y].map((n) => n.toFixed(1)).join(' ')}`
}, '')

const Windows = ({ at: place, side, n = 3, w = 9, gap = 15, y = 7, rows = 1 }) => (
  <Wall side={side} at={place}>{Array.from({ length: n * rows }, (_, i) => <rect key={i} x={6 + (i % n) * gap} y={y + Math.floor(i / n) * 17} width={w} height="9" rx="1.5" fill="#fff" fillOpacity=".85" />)}</Wall>
)

const acts = {
  // Raising capital: money arrives, and the company adds a storey
  capital: () => (
    <>
      <Block x={-34} y={-34} w={46} d={46} h={34} ink="blue" /><Windows at={P(-34, 12, 34)} rows={2} y={4} /><Windows side="right" at={P(12, 12, 34)} rows={2} y={4} />
      <g className="mg-drop" style={at(1.9, 0.8)}><Block x={-34} y={-34} z={34} w={46} d={46} h={20} ink="gold" /><Windows at={P(-34, 12, 54)} /><Windows side="right" at={P(12, 12, 54)} /></g>
      <g className="mg-drop" style={at(2.7, 0.8)}><Block x={-34} y={-34} z={54} w={46} d={46} h={20} ink="gold" /><Windows at={P(-34, 12, 74)} /><Windows side="right" at={P(12, 12, 74)} /></g>
      {[[34, -20, 3, 0.2], [30, 32, 5, 0.6], [-14, 38, 4, 1.1]].flatMap(([x, y, n, d]) => Array.from({ length: n }, (_, i) => { const [cx, cy] = P(x, y).split(' ').map(Number); return <g key={`${x}${i}`} className="mg-drop" style={at(d + i * 0.16, 0.5)}><FlatCoin cx={cx} cy={cy - i * 5.5} r={16} /></g> }))}
    </>
  ),
  // Buying a business: two companies come together under one roof
  ma: () => (
    <>
      <g className="mg-move" style={{ ...at(0.5, 1.5), '--x': '-19px', '--y': '-11px' }}><Block x={-44} y={-22} w={42} d={44} h={52} ink="blue" /><Windows at={P(-44, 22, 52)} rows={3} n={3} gap={13} y={4} /></g>
      <g className="mg-move" style={{ ...at(0.5, 1.5), '--x': '21px', '--y': '12px' }}><Block x={-2} y={-22} w={42} d={44} h={52} ink="gold" /><Windows at={P(-2, 22, 52)} rows={3} n={3} gap={13} y={4} /><Windows side="right" at={P(40, 22, 52)} rows={3} n={3} gap={14} y={4} /></g>
      <g className="mg-drop" style={at(2, 0.8)}><Block x={-48} y={-26} z={52} w={92} d={52} h={9} ink="navy" /></g>
      <g className="mg-drop" style={at(2.6, 0.7)}><path d={`M${P(-4, 0, 61)}v-26`} stroke={C.navy} strokeWidth="2.5" strokeLinecap="round" /><g transform={`translate(${P(-4, 0, 87)})`}><path d="M1 0c8-4 11 3 20 0v12c-9 3-12-4-20 0z" fill={C.aqua} className="mg-wave" /></g></g>
    </>
  ),
  // Restructuring: a leaning pile of obligations put in order
  restructuring: () => (
    <>
      {[['navy', 0, 0], ['white', 17, -9], ['blue', -20, -12], ['navy', 15, 9], ['white', -16, 8]].map(([ink, x, y], i) => (
        <g key={i} className="mg-move" style={{ ...at(0.9 + i * 0.22, 1), '--x': `${x}px`, '--y': `${y}px` }}><Block x={-34} y={-30} z={i * 13} w={64} d={60} h={10} ink={ink} /></g>
      ))}
      <g className="mg-drop" style={at(2.7, 0.8)}>
        <Block x={-14} y={-12} z={65} w={28} d={28} h={8} ink="gold" />
        <path d={`M${P(-8, 4, 73)}L${P(-2, 10, 73)}L${P(7, -5, 73)}`} fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
}

export default function DecisionModel({ className = '' }) {
  const { t } = useTranslation('finance')
  const ref = useRef(null)
  const play = usePlay(ref, 0.25)
  const [turn, setTurn] = useState(0)
  const { id: decision, model } = DECISIONS[turn % DECISIONS.length]
  const v = useMorph(model)
  const names = t('services.items', { returnObjects: true })
  const name = names.find((s) => s.id === decision)?.title ?? ''
  const layers = t('visual.layers', { returnObjects: true })
  // The legend sits on one line where the names are short enough (English) and on two where they are not (French)
  const long = layers.reduce((n, [l]) => n + l.length, 0) > 60
  const legend = (i) => (long ? [52 + (i % 2) * 258, 454 + (i > 1 ? 20 : 0)] : [52 + [0, 164, 318, 396][i], 460])

  useEffect(() => {
    if (!play) return
    const timer = setInterval(() => setTurn((n) => n + 1), TURN)
    return () => clearInterval(timer)
  }, [play])

  const xs = Array.from({ length: 6 }, (_, i) => TODAY + ((RIGHT - TODAY) * i) / 5)
  const base = xs.map((x, i) => [x, yOf(v[i])])
  const upper = xs.map((x, i) => [x, yOf(v[i] + (v[6] * i) / 5)])
  const lower = xs.map((x, i) => [x, yOf(v[i] - (v[6] * i * 0.9) / 5)])
  const past = PAST.map((p, i) => [234 + ((TODAY - 234) * i) / 4, yOf(p)])
  const shares = v.slice(10)
  const total = shares.reduce((a, b) => a + b, 0)

  return (
    <div ref={ref} aria-hidden data-play={play} className={className} style={{ '--ratio': 592 / 486 }}>
      <svg viewBox="8 14 592 486" className="w-full overflow-visible" fontFamily="'Geist Variable', system-ui, sans-serif">
        <Paint id="dm" />
        <defs>
          <linearGradient id="dm-aqua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a6def7" /><stop offset="1" stopColor="#38b4ea" /></linearGradient>
          <linearGradient id="dm-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#38b4ea" stopOpacity=".05" /><stop offset="1" stopColor="#38b4ea" stopOpacity=".26" /></linearGradient>
          <clipPath id="dm-mix"><rect x="52" y="414" width="516" height="20" rx="10" /></clipPath>
        </defs>

        {/* The model: past, today, and three ways it could go */}
        <Paper x={208} y={26} w={384} h={312} r={24} />
        {DECISIONS.map((d, i) => <rect key={d.id} x={234 + i * 34} y="50" width="28" height="4" rx="2" fill={i === turn % 3 ? C.blue : C.navy} opacity={i === turn % 3 ? 1 : 0.14} />)}
        <text key={decision} x="234" y="82" fontSize={Math.min(16.5, 332 / (name.length * 0.51))} fontWeight="600" fill={C.ink} className="mg-show" style={at(0.1, 0.7)}>{name}</text>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M234 ${304 - i * 62}H${RIGHT}`} stroke={C.navy} strokeOpacity={i ? 0.07 : 0.18} strokeWidth="1.4" />)}
        {xs.slice(1).map((x, i) => { const h = Math.max(4, v[i + 1] * 96); return <rect key={i} x={x - 24} y={304 - h} width="17" height={h} rx="4" fill="url(#dm-aqua)" opacity=".5" /> })}
        <path d={`${curve(upper)}L${RIGHT} ${lower[5][1]}${curve([...lower].reverse()).replace('M', 'L')}z`} fill="url(#dm-band)" />
        <path d={`M${TODAY} 112V304`} stroke={C.navy} strokeOpacity=".3" strokeWidth="1.6" strokeDasharray="2 6" strokeLinecap="round" />
        <path d={curve(lower)} fill="none" stroke={C.amber} strokeWidth="2.6" strokeDasharray="1 7" strokeLinecap="round" />
        <path d={curve(upper)} fill="none" stroke={C.aqua} strokeWidth="2.6" strokeDasharray="1 7" strokeLinecap="round" />
        <path d={curve(past)} fill="none" stroke={C.navy} strokeOpacity=".45" strokeWidth="3.4" strokeLinecap="round" />
        <path d={curve(base)} fill="none" stroke={C.blue} strokeWidth="4" strokeLinecap="round" />
        <circle cx={TODAY} cy={yOf(v[0])} r="6.5" fill="#fff" stroke={C.navy} strokeWidth="3" />
        <circle cx={RIGHT} cy={upper[5][1]} r="4.5" fill={C.aqua} /><circle cx={RIGHT} cy={lower[5][1]} r="4.5" fill={C.amber} />
        <circle cx={RIGHT} cy={base[5][1]} r="9" fill={C.blue} opacity=".3" className="mg mg-ripple" style={at(0, 2.4)} />
        <circle cx={RIGHT} cy={base[5][1]} r="7" fill={C.blue} stroke="#fff" strokeWidth="2.5" />

        {/* The decision, acted out */}
        <g transform="translate(-6 -2)"><Plate P={P} size={132} h={10} /><g key={turn}>{acts[decision]()}</g></g>

        {/* What it rests on */}
        <Paper x={18} y={242} w={176} h={108} r={20} />
        {[[Percent, 'blue'], [CalendarDays, 'gold'], [UsersRound, 'navy']].map(([Icon, ink], i) => {
          const y = 268 + i * 28
          const x = 66 + v[7 + i] * 104
          return (
            <g key={ink}>
              <Icon x="32" y={y - 8} width="16" height="16" strokeWidth={2} color={C.muted} />
              <rect x="62" y={y - 2.5} width="112" height="5" rx="2.5" fill={C.navy} opacity=".1" /><rect x="62" y={y - 2.5} width={x - 62} height="5" rx="2.5" fill={`url(#dm-${ink})`} />
              <circle cx={x} cy={y + 1.5} r="8.5" fill={C.navy} opacity=".14" /><circle cx={x} cy={y} r="8" fill="#fff" stroke={C.navy} strokeOpacity=".14" /><circle cx={x} cy={y} r="3.4" fill={`url(#dm-${ink})`} />
            </g>
          )
        })}

        {/* What pays for it */}
        <Paper x={28} y={370} w={564} h={118} r={22} />
        {/* Sources, as blocks that together make the whole bar */}
        <g clipPath="url(#dm-mix)">
          {shares.map((s, i) => {
            const x = 52 + (516 * shares.slice(0, i).reduce((a, b) => a + b, 0)) / total
            return <rect key={LAYERS[i]} x={x} y="414" width={(516 * s) / total + 0.5} height="20" fill={`url(#dm-${LAYERS[i]})`} stroke="#fff" strokeWidth="2" />
          })}
        </g>
        <text x="52" y="400" fontSize="14.5" fontWeight="600" fill={C.ink}>{t('visual.title')}</text>
        {layers.map(([name], i) => (
          <g key={name} transform={`translate(${legend(i)})`}><circle cx="5" cy="-4.5" r="5" fill={`url(#dm-${LAYERS[i]})`} /><text x="16" fontSize="13.5" fill={C.muted}>{name}</text></g>
        ))}
      </svg>
    </div>
  )
}
