import { useEffect, useId, useRef, useState } from 'react'
import { ChartNoAxesCombined, FlaskConical, Landmark } from 'lucide-react'
import usePlay from '../../hooks/usePlay'
import { at, C, Paint } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, Plate, poly, Wall } from '../illustrations/iso'
import { Drum, Flask, PeoplePaint, Person, Tree } from '../illustrations/people'

/**
 * About hero: the firm as one building. Whole, it is one independent team; opened up, each floor is a practice
 * at work: the SR&ED lab, the funding office, corporate finance. It opens, visits the floors in turn and closes.
 * Every storey is a layer of its own that only moves up and down. At rest (or with reduced motion) it stands open.
 */
const VIEW = { w: 590, h: 622 }
const [W, D, H] = [180, 136, 62] // a storey: along x, along y, height
const P = iso(196, 377) // back corner of the ground floor
const LIFT = [0, 56, 112, 170] // how far each layer rises when the building is open
const SCENES = [[0, 3600], [1, 3600], [2, 3600], [3, 3600]] // [what is shown, for how long]: 0 whole, 1–3 a floor

const Block = (props) => <IsoBlock P={P} {...props} />
const face = (...pts) => poly(...pts.map((p) => P(...p)))
const Prop = ({ of: Of, ...rest }) => <Of P={P} {...rest} />

const tones = {
  sky: { floor: '#eef8fe', left: '#d3ecfa', right: '#bfe2f6', trim: C.blue },
  sand: { floor: '#fef9ec', left: '#fbeac4', right: '#f6dca4', trim: C.gold },
  navy: { floor: '#f1f5fa', left: '#d3dfed', right: '#bccde1', trim: '#3a6599' },
}

/** A storey: slab, two back walls, the room, and the glass front it wears when the building is closed. */
function Storey({ z, tone, open, children }) {
  const c = tones[tone]
  const top = z + H
  return (
    <>
      {/* Guide lines down to the storey below */}
      {z > 0 && <g className={`transition-opacity duration-700 ${open ? 'delay-500' : 'opacity-0'}`} stroke={C.blue} strokeOpacity=".45" strokeWidth="1.4" strokeDasharray="3 5">{[[0, D], [W, D], [W, 0]].map(([x, y]) => <path key={`${x}${y}`} d={`M${P(x, y, z - 8)}v56`} />)}</g>}
      <Block x={0} y={0} z={z - 8} w={W} d={D} h={8} />
      <path d={face([0, 0, z], [W, 0, z], [W, D, z], [0, D, z])} fill={c.floor} />
      <path d={face([0, 0, z], [0, D, z], [0, D, top], [0, 0, top])} fill={c.left} />
      <path d={face([0, 0, z], [W, 0, z], [W, 0, top], [0, 0, top])} fill={c.right} />
      <path d={`M${P(0, D, top)}L${P(0, 0, top)}L${P(W, 0, top)}`} fill="none" stroke="#fff" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${P(0, D, z + 1)}L${P(0, 0, z + 1)}L${P(W, 0, z + 1)}`} fill="none" stroke={c.trim} strokeOpacity=".55" strokeWidth="2" />
      {children}
      <g className={`transition-opacity duration-700 ${open ? 'opacity-0' : ''}`}>
        <path d={face([0, D, z], [W, D, z], [W, D, top - 8], [0, D, top - 8])} fill="#a9daf4" fillOpacity=".34" /><path d={face([W, D, z], [W, 0, z], [W, 0, top - 8], [W, D, top - 8])} fill="#5fb0de" fillOpacity=".36" />
        <path d={face([14, D, z], [44, D, z], [74, D, top - 8], [44, D, top - 8])} fill="#fff" fillOpacity=".3" /><path d={face([108, D, z], [120, D, z], [150, D, top - 8], [138, D, top - 8])} fill="#fff" fillOpacity=".25" />
        <path d={[0, 36, 72, 108, 144, 180].map((x) => `M${P(x, D, z)}L${P(x, D, top - 8)}`).join('') + [0, 34, 68, 102].map((y) => `M${P(W, y, z)}L${P(W, y, top - 8)}`).join('')} stroke="#fff" strokeWidth="1.8" strokeOpacity=".95" />
      </g>
    </>
  )
}

function Lab({ id, z = 0 }) {
  return (
    <>
      <Wall at={P(86, 0, z + 54)}><rect width="82" height="38" rx="3" fill="#fff" stroke={C.navy} strokeOpacity=".12" /><path d="M8 29C20 27 24 12 36 15s14 9 22 4 10-12 17-13" fill="none" stroke={C.blue} strokeWidth="2.6" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.6, 2)} /><path d="M8 32h66" stroke={C.navy} strokeOpacity=".2" strokeWidth="1.4" /></Wall>
      <Wall side="right" at={P(0, 128, z + 46)}><path d="M0 0h70" stroke="#fff" strokeWidth="4" />{[8, 24, 40, 56].map((x, i) => <rect key={x} x={x - 4} y={-15 + (i % 2) * 3} width="9" height={13 - (i % 2) * 3} rx="1.5" fill={[C.aqua, C.gold, C.blue, '#fff'][i]} />)}</Wall>
      <Person P={P} id={id} x={146} y={26} z={z} ink="white" skin={1} hair={1} arm="back" />
      <Person P={P} id={id} x={50} y={80} z={z} ink="blue" hair={2} arm="out" />
      <Block x={22} y={92} z={z} w={96} d={26} h={21} />
      <Wall at={P(22, 118, z + 21)}>{[5, 36, 67].map((x) => <rect key={x} x={x} y="4" width="24" height="13" rx="2" fill="#e3f3fc" stroke={C.blue} strokeOpacity=".2" />)}</Wall>
      <Prop of={Flask} id={id} x={34} y={105} z={z + 21} s={0.95}>{[0, 0.9, 1.7].map((d, i) => <circle key={d} cx={-2 + i * 2} cy="-15" r={1.6 + (i % 2)} fill={C.aqua} opacity=".8" className="mg-float" style={{ ...at(d, 2.6), '--y': '-30px' }} />)}</Prop>
      <Prop of={Flask} id={id} x={74} y={106} z={z + 21} s={0.8} ink="amber" />
      {/* Microscope */}
      <g transform={`translate(${P(106, 105, z + 21)})`}><path d="M-9 0h18" stroke={C.navy} strokeWidth="5" strokeLinecap="round" /><path d="M5-1C12-10 8-20-1-21" fill="none" stroke={C.navy} strokeWidth="4" strokeLinecap="round" /><path d="M-5-8 1-27" stroke={C.blue} strokeWidth="6.5" strokeLinecap="round" /></g>
      <Block x={140} y={84} z={z} w={26} d={26} h={12} ink="navy" />
      <g className="mg-bob" style={{ '--t': '3.4s', '--y': '-6px' }}><Block x={145} y={89} z={z + 20} w={16} d={16} h={16} ink="blue" /></g>
    </>
  )
}

function Funding({ id, z }) {
  const [cx, cy] = P(98, 108, z).split(' ').map(Number)
  return (
    <>
      <Wall side="right" at={P(0, 126, z + 52)}><rect width="56" height="34" rx="3" fill="#fff" stroke={C.navy} strokeOpacity=".1" />{[9, 15, 21].map((h, i) => <g key={h} transform={`translate(${9 + i * 14} 29)`}><rect className="mg mg-y" style={at(0.6 + i * 0.3, 0.9)} y={-h} width="9" height={h} rx="1.5" fill={[C.goldSoft, C.gold, C.amber][i]} /></g>)}</Wall>
      {/* The safe */}
      <Block x={112} y={8} z={z} w={52} d={36} h={48} ink="navy" />
      <Wall at={P(112, 44, z + 48)}><rect x="5" y="5" width="42" height="38" rx="4" fill="#fff" fillOpacity=".16" stroke="#fff" strokeOpacity=".3" /><g transform="translate(26 24)"><circle r="12.5" fill={C.gold} /><g className="mg mg-spin" style={{ '--t': '9s' }}><circle r="9.5" fill="none" /><path d="M0-8.5V8.500M-8.5 0H8.5" stroke="#80560f" strokeWidth="2.6" strokeLinecap="round" /></g><circle r="3" fill="#fff" /></g></Wall>
      <Person P={P} id={id} x={60} y={78} z={z} ink="gold" skin={2} hair={1} arm="out" />
      {/* What it grows */}
      <Drum P={P} x={30} y={102} z={z} r={14} h={13} ink="white" />
      <g transform={`translate(${P(30, 102, z + 14)})`}><path d="M0 0v-24" stroke="#4f8f52" strokeWidth="3.4" strokeLinecap="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.4, 0.9)} /><g className="mg mg-pop" style={at(1, 0.8)}><path d="M0-14c-12 0-17-7-17-15 11 0 17 5 17 15z" fill="#7dbb6c" /></g><g className="mg mg-pop" style={at(1.3, 0.8)}><path d="M0-21c0-12 6-18 18-18 0 11-5 18-18 18z" fill="#4f9a55" /></g></g>
      {[[0, 0, 5], [30, -17, 3]].flatMap(([dx, dy, n], a) => Array.from({ length: n }, (_, i) => <g key={`${a}${i}`} className="mg-drop" style={at(0.8 + a * 0.5 + i * 0.22, 0.6)}><FlatCoin cx={cx + dx} cy={cy + dy - i * 5.4} r={14} /></g>))}
      <Person P={P} id={id} x={150} y={90} z={z} ink="blue" hair={0} arm="back" />
    </>
  )
}

function Finance({ id, z }) {
  return (
    <>
      <Wall at={P(74, 0, z + 56)}><rect width="98" height="44" rx="3" fill="#0f2850" />{[10, 16, 13, 22, 28].map((h, i) => <g key={i} transform={`translate(${10 + i * 11} 38)`}><rect className="mg mg-y" style={at(0.5 + i * 0.14, 0.7)} y={-h} width="6.5" height={h} rx="1.4" fill={C.aqua} opacity=".75" /></g>)}<path d="M9 27l12-7 11 4 11-10 13-6" fill="none" stroke={C.gold} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(1.2, 1.4)} /><g transform="translate(80 21)" fill="none" strokeWidth="6"><circle r="9" stroke="#3a6599" /><path d="M0-9A9 9 0 1 1-8.6 2.7" stroke={C.gold} pathLength="1" strokeDasharray="1" className="mg-draw" style={at(1, 1.2)} /></g></Wall>
      <Wall side="right" at={P(0, 122, z + 50)}>{[0, 30, 60].map((x) => <g key={x}><rect x={x} width="24" height="32" rx="2" fill="#fff" fillOpacity=".8" /><path d={`M${x + 12} 0v32M${x} 16h24`} stroke="#bccde1" strokeWidth="1.4" /></g>)}</Wall>
      <Person P={P} id={id} x={40} y={74} z={z} ink="navy" hair={2} arm="out" />
      <Person P={P} id={id} x={122} y={48} z={z} ink="gold" skin={1} hair={1} />
      <Drum P={P} x={86} y={86} z={z} r={9} h={16} /><Drum P={P} x={86} y={86} z={z + 16} r={32} h={4.5} />
      {/* On the table: a small model of what is being decided */}
      {[[70, 82, 9, 'white'], [82, 76, 17, 'blue'], [94, 70, 26, 'gold']].map(([x, y, h, ink], i) => <g key={x} className="mg-drop" style={at(1.6 + i * 0.35, 0.7)}><Block x={x} y={y} z={z + 20.5} w={11} d={11} h={h} ink={ink} /></g>)}
      <Person P={P} id={id} x={150} y={84} z={z} ink="white" skin={2} hair={1} arm="back" />
    </>
  )
}

function Roof({ id, z }) {
  return (
    <>
      <Block x={-4} y={-4} z={z - 8} w={W + 8} d={D + 8} h={11} />
      <path d={face([8, 8, z + 3], [W - 8, 8, z + 3], [W - 8, D - 8, z + 3], [8, D - 8, z + 3])} fill="#eaf5fc" stroke={C.blue} strokeOpacity=".2" />
      <Prop of={Tree} id={id} x={112} y={14} z={z + 3} s={0.8} /><Prop of={Tree} id={id} x={160} y={114} z={z + 3} s={0.8} />
      {/* Solar panels */}
      {[18, 48].map((y) => <g key={y}><path d={face([134, y, z + 12], [164, y, z + 12], [164, y + 20, z + 4], [134, y + 20, z + 4])} fill="#1d457c" stroke="#fff" /><path d={`M${P(144, y, z + 12)}L${P(144, y + 20, z + 4)}M${P(154, y, z + 12)}L${P(154, y + 20, z + 4)}M${P(134, y + 10, z + 8)}L${P(164, y + 10, z + 8)}`} stroke="#8aa9cd" strokeWidth=".9" /></g>)}
      {/* The firm's mark, on its plinth */}
      <Block x={58} y={56} z={z + 3} w={44} d={26} h={9} ink="white" />
      <g transform={`translate(${P(80, 69, z + 12)})`}><g className="mg-bob" style={{ '--t': '5s', '--y': '-4px' }}><image href="/brand/vyomaris-mark-260.webp" x="-46" y="-72" width="92" height="72" /></g></g>
      {/* A Canadian firm */}
      <path d={`M${P(14, 122, z + 3)}v-58`} stroke={C.navy} strokeWidth="3" strokeLinecap="round" />
      <g transform={`translate(${P(14, 122, z + 61)})`}><g className="mg-wave"><path d="M1.5 0C15-7 25 6 42-1V24C25 31 15 18 1.5 25z" fill="#fff" stroke={C.navy} strokeOpacity=".14" /><path d="M1.5 0C6-2.3 9-2.3 12-1.600V23.200c-3-.7-6-.5-10.5 1.800z" fill="#c8372d" /><path d="M32.5 1.100C35.5.9 38.5.3 42-1V24c-3.5 1.4-6.5 2-9.5 2.100z" fill="#c8372d" /><path d="M22.3 4.600l1.7 3 1.9-.9-.8 4 2.2-1.6.5 1.2 2.5-.2-.9 2.2.9.6-3.9 3 .4 1.3-3.9-.5.1 4.200h-1.200l.1-4.2-3.9.5.4-1.3-3.9-3 .9-.6-.9-2.2 2.5.2.5-1.2 2.2 1.6-.8-4 1.9.9z" fill="#c8372d" /></g></g>
    </>
  )
}

/** Name of a part, on a line from its corner. */
function Tag({ top, on, quiet, children }) {
  return (
    <div className={`absolute left-[62.5%] right-0 flex -translate-y-1/2 items-center gap-2 transition-opacity duration-700 ${quiet ? 'opacity-45' : ''}`} style={{ top: `${(top / VIEW.h) * 100}%` }}>
      <span aria-hidden className={`h-0.5 w-3 shrink-0 rounded-full transition-colors duration-500 sm:w-5 ${on ? 'bg-blue' : 'bg-navy/25'}`} />
      {children}
    </div>
  )
}

const practices = [[FlaskConical, ''], [Landmark, 'tile-gold'], [ChartNoAxesCombined, 'tile-navy']]

export default function CompanyBuilding({ firm, team, practices: names }) {
  const ref = useRef(null)
  const play = usePlay(ref, 0.25)
  const id = `cb${useId().replace(/\W/g, '')}`
  const [turn, setTurn] = useState(0)
  const [floor, ms] = SCENES[turn % SCENES.length]
  const open = !play || floor > 0

  useEffect(() => {
    if (!play) return
    const timer = setTimeout(() => setTurn((n) => n + 1), ms)
    return () => clearTimeout(timer)
  }, [play, turn, ms])

  const layer = (i) => ({ transform: `translateY(${open ? (-LIFT[i] / VIEW.h) * 100 : 0}%)`, transitionDelay: `${open ? (3 - i) * 70 : i * 70}ms` })
  const cls = 'pointer-events-none absolute inset-0 transition-transform duration-[1300ms] ease-[cubic-bezier(0.34,1.2,0.5,1)] will-change-transform motion-reduce:transition-none'
  const svg = { viewBox: `0 0 ${VIEW.w} ${VIEW.h}`, className: 'absolute inset-0 h-full w-full overflow-visible', 'aria-hidden': true }
  // The right-hand corner of a storey, half way up: where its name belongs
  const side = (i) => Number(P(W, 0, i * H + H / 2).split(' ')[1]) + 20

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center [container-type:size]">
      <div data-play={play} className="relative" style={{ width: `min(96cqw, ${(96 * VIEW.w) / VIEW.h}cqh)`, aspectRatio: `${VIEW.w} / ${VIEW.h}` }}>
        <svg {...svg}>
          <Paint id={id} /><PeoplePaint id={id} />
          <Plate P={P} x={W / 2} y={D / 2} size={232} h={11} />
          <path d={face([W + 2, 48, 0.5], [W + 46, 48, 0.5], [W + 46, 88, 0.5], [W + 2, 88, 0.5])} fill="#dcecf8" />
        </svg>
        <div className={cls} style={layer(0)}>
          <svg {...svg}><Storey z={0} tone="sky" open={open}><g key={floor === 1 ? 'on' : 'off'}><Lab id={id} /></g></Storey></svg>
          <Tag top={side(0)} on={floor === 1 && play} quiet={play && floor > 1}><Name i={0}>{names[0]}</Name></Tag>
        </div>
        <svg {...svg}>
          <Prop of={Tree} id={id} x={-14} y={146} /><Prop of={Tree} id={id} x={W + 16} y={D + 18} s={0.9} />
          <g className="mg-go" style={{ ...at(0, 9), animationIterationCount: 'infinite', offsetPath: `path('M${P(-6, D + 24)}L${P(W - 26, D + 24)}')`, '--rest': '58%' }}><Person P={() => '0 0'} id={id} ink="navy" skin={1} hair={1} s={0.92} /></g>
        </svg>
        <div className={cls} style={layer(1)}>
          <svg {...svg}><Storey z={H} tone="sand" open={open}><g key={floor === 2 ? 'on' : 'off'}><Funding id={id} z={H} /></g></Storey></svg>
          <Tag top={side(1)} on={floor === 2 && play} quiet={play && floor > 0 && floor !== 2}><Name i={1}>{names[1]}</Name></Tag>
        </div>
        <div className={cls} style={layer(2)}>
          <svg {...svg}><Storey z={2 * H} tone="navy" open={open}><g key={floor === 3 ? 'on' : 'off'}><Finance id={id} z={2 * H} /></g></Storey></svg>
          <Tag top={side(2)} on={floor === 3 && play} quiet={play && floor > 0 && floor !== 3}><Name i={2}>{names[2]}</Name></Tag>
        </div>
        <div className={cls} style={layer(3)}>
          <svg {...svg}><Roof id={id} z={3 * H} /></svg>
          <Tag top={side(2) - 62}><span className="text-[0.8rem] font-medium leading-tight text-slate sm:text-[min(0.9rem,2.7cqh)]">{firm}</span></Tag>
        </div>
        <p className={`absolute inset-x-0 bottom-0 text-center text-[0.92rem] font-semibold transition-colors duration-700 sm:text-[1.05rem] ${floor ? 'text-slate' : 'text-ink'}`}>{team}</p>
      </div>
    </div>
  )
}

function Name({ i, children }) {
  const [Icon, tile] = practices[i]
  return (
    <span className="flex items-center gap-2 text-[0.82rem] font-semibold leading-tight text-ink sm:text-[min(0.95rem,2.8cqh)]">
      <span className={`tile size-7 shrink-0 max-sm:hidden ${tile}`}><Icon aria-hidden className="size-3.5" /></span>{children}
    </span>
  )
}
