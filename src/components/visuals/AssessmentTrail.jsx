import { useEffect, useId, useRef, useState } from 'react'
import usePlay from '../../hooks/usePlay'
import { at, C, Line, Paint } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, Plate, poly, Wall } from '../illustrations/iso'
import { Bubble, Drum, Flask, PeoplePaint, Person, Seal, Slide, Tree } from '../illustrations/people'

/**
 * SR&ED assessment, step by step: six small stages in a row, and the claim file that travels between them.
 * The file stays in the middle of the frame and the world slides under it, so the camera follows the claim.
 * Only the stage in view plays; each one acts out its own step. The words are the page's own list, beside it.
 */
const TURN = 5200 // how long the camera rests on a stage
const HOLD = 14000 // after a click, long enough to read the step
const P = iso(0, 0)
const SIZE = 172 // of a stage's plate
const GAP = 252 // between stages, along either axis
const LANE = 68 // the file's road, near the front edges
const DX = GAP * 0.866
const DY = GAP * 0.5
/** Stages alternate up and down as they go right. */
const spot = (i) => [i * DX, i % 2 ? -DY : 0]

const Block = (props) => <IsoBlock P={P} {...props} />
const xy = (x, y, z) => P(x, y, z).split(' ').map(Number)

const Say = ({ x, y, d, children, ...rest }) => <g transform={`translate(${x} ${y})`}><g className="mg mg-pop" style={{ ...at(d, 0.6), transformOrigin: '50% 100%' }}><Bubble {...rest}>{children}</Bubble></g></g>

const stages = [
  // Introductory review: three subjects come up in turn over a table: projects, team, period
  (id) => (
    <>
      <Tree P={P} id={id} x={-66} y={-66} s={1.1} />
      <Person P={P} id={id} x={-58} y={-12} ink="blue" arm="out" />
      <Person P={P} id={id} x={-8} y={-58} ink="gold" skin={1} hair={1} arm="back" />
      <Drum P={P} x={-10} y={-10} r={9} h={18} ink="white" /><Drum P={P} x={-10} y={-10} z={18} r={31} h={5} ink="white" />
      <path d={poly(P(-32, -14, 23.4), P(-14, -14, 23.4), P(-14, 12, 23.4), P(-32, 12, 23.4))} fill="#a6def7" /><path d={poly(P(-6, -28, 23.4), P(12, -28, 23.4), P(12, -6, 23.4), P(-6, -6, 23.4))} fill="#fbe0a0" />
      <Say x={-34} y={-76} d={0.5} side={-1} w={52} h={36}><path d="M10 13l8-4.6 8 4.6v9.4L18 27l-8-4.6z" fill="#3ba4e0" /><path d="M10 13l8-4.6 8 4.6-8 4.6z" fill="#a6def7" /><path d="M18 17.600l8-4.6v9.400L18 27z" fill="#0b74c5" /><Line x={31} y={12} w={13} d={0.8} /><Line x={31} y={20} w={9} d={1} /></Say>
      <Say x={44} y={-76} d={2} w={58} h={36}>{[[14, 'blue'], [29, 'gold'], [44, 'navy']].map(([x, ink]) => <g key={x} transform={`translate(${x} 0)`} fill={`url(#${id}-c-${ink})`}><circle cy="12.5" r="4.6" /><path d="M-6.5 28c0-11.5 13-11.5 13 0z" /></g>)}</Say>
      <Say x={4} y={-112} d={3.4} w={50} h={42}><rect x="8" y="8" width="34" height="8" rx="3" fill={C.gold} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={9 + (i % 4) * 8.6} y={20 + Math.floor(i / 4) * 8} width="6" height="5.5" rx="1.5" fill={i > 1 && i < 6 ? C.aqua : C.navy} opacity={i > 1 && i < 6 ? 1 : 0.15} />)}</Say>
    </>
  ),
  // Technical interviews: a question, an answer in the engineer's own words, and then it is clear
  (id) => (
    <>
      <Block x={-76} y={-70} w={110} d={34} h={22} />
      <Wall at={P(-76, -36, 22)}>{[6, 42, 78].map((x) => <g key={x}><rect x={x} y="4" width="28" height="14" rx="2" fill="#fff" stroke={C.navy} strokeOpacity=".14" /><rect x={x + 9} y="7" width="10" height="2.4" rx="1.2" fill={C.navy} opacity=".3" /></g>)}</Wall>
      <Block x={-70} y={-60} z={22} w={58} d={6} h={42} ink="navy" />
      <Wall at={P(-70, -54, 64)}><rect x="3" y="3" width="52" height="34" rx="2.5" fill="#0f2850" />{[[8, 20, C.aqua], [14, 27, '#fff'], [14, 16, C.gold], [20, 24, C.aqua], [8, 13, '#fff']].map(([x, w, f], i) => <Line key={i} x={x} y={8 + i * 5.4} w={w} h={2.8} fill={f} o={0.9} d={0.3 + i * 0.35} />)}</Wall>
      <Flask P={P} id={id} x={4} y={-52} z={22} s={1.05}><circle cy="-14" r="2.2" fill="#fff" className="mg-float" style={{ ...at(0, 2.2), '--y': '-22px' }} /><circle cx="3" cy="-12" r="1.5" fill="#fff" className="mg-float" style={{ ...at(1.1, 2.2), '--y': '-20px' }} /></Flask>
      <Flask P={P} id={id} x={24} y={-52} z={22} s={0.85} ink="amber" />
      <Person P={P} id={id} x={-40} y={8} ink="navy" skin={2} hair={1} arm="out" />
      <Person P={P} id={id} x={18} y={-18} ink="white" hair={2} arm="back" />
      <Say x={-46} y={-60} d={0.5} side={-1} w={36} h={34}><text x="18" y="25" textAnchor="middle" fontSize="23" fontWeight="700" fill={C.amber}>?</text></Say>
      <Say x={46} y={-68} d={1.7} w={66} h={32} fill="#eaf6fd">{[7, 15, 10, 19, 12, 17, 8, 13].map((h, i) => <g key={i} transform={`translate(${9 + i * 6.6} 16)`}><rect className="mg mg-beat" style={at(i * 0.12, 0.9)} x="-1.7" y={-h / 2} width="3.4" height={h} rx="1.7" fill={C.blue} /></g>)}</Say>
      <Seal x={99} y={-107} d={3.6} />
    </>
  ),
  // Eligibility: projects pass under the criteria; two go on, one is set aside
  (id) => (
    <>
      <Block x={-84} y={-34} w={132} d={36} h={10} ink="navy" />
      <Wall at={P(-84, 2, 10)}>{[8, 32, 56, 80, 104, 122].map((x) => <circle key={x} cx={x} cy="5" r="2.6" fill="#fff" opacity=".7" />)}</Wall>
      <Block x={-16} y={-46} w={9} d={9} h={64} />
      <path d={poly(P(-11, -38, 60), P(-11, 6, 60), P(-11, 6, 10), P(-11, -38, 10))} fill={C.aqua} opacity=".3" className="mg-breathe" />
      <Slide x={-104} d={0.4} t={2.2}><Block x={18} y={-27} z={10} w={22} d={22} h={22} ink="blue" /><g className="mg-hide" style={at(1, 0.3)}><Block x={18} y={-27} z={10} w={22} d={22} h={22} /></g></Slide>
      <Slide x={-88} d={2.2} t={2}><Block x={-8} y={-27} z={10} w={22} d={22} h={22} ink="gold" /><g className="mg-hide" style={at(2.8, 0.3)}><Block x={-8} y={-27} z={10} w={22} d={22} h={22} /></g></Slide>
      <Block x={-16} y={5} w={9} d={9} h={64} />
      <Block x={-19} y={-49} z={64} w={15} d={66} h={13} ink="gold" />
      <Wall side="right" at={P(-4, 17, 77)}>{[13, 33, 53].map((x, i) => <g key={x} transform={`translate(${x} 6.5)`}><circle r="4.2" fill="#fff" /><circle r="3.1" fill="#2f7546" className="mg mg-pop" style={at(0.9 + i * 0.25, 0.5)} /></g>)}</Wall>
      {/* The one that does not meet them, on a stand of its own */}
      <Drum P={P} x={24} y={36} r={15} h={6} />
      <Slide y={-52} d={3.3} t={1.2}><Block x={14} y={26} z={6} w={20} d={20} h={20} /></Slide>
      {[[29, -16, 32, 1.7, true], [3, -16, 32, 3.3, true], [24, 36, 26, 4.3, false]].map(([x, y, z, d, ok]) => { const [a, b] = xy(x, y, z); return <Seal key={d} x={a} y={b - 12} d={d} ok={ok} /> })}
      <Person P={P} id={id} x={-56} y={32} ink="blue" skin={1} hair={1} arm="out" />
    </>
  ),
  // Evidence: the records on the shelf are gone through, and the missing one is found
  (id) => (
    <>
      <Block x={-80} y={-68} w={124} d={36} h={30} />
      <Wall at={P(-80, -32, 30)}>{[5, 46, 87].map((x) => <g key={x}><rect x={x} y="4" width="33" height="22" rx="2.5" fill="#fff" stroke={C.navy} strokeOpacity=".16" /><rect x={x + 10} y="8" width="13" height="3" rx="1.5" fill={C.blue} opacity=".5" /></g>)}</Wall>
      {['blue', 'navy', 'white', 'blue', null, 'navy', 'blue'].map((ink, i) => {
        const x = -74 + i * 16
        const body = (tone) => <><Block x={x} y={-64} z={30} w={13} d={28} h={44} ink={tone} /><Wall at={P(x, -36, 74)}><rect x="3" y="7" width="7" height="13" rx="1.2" fill="#fff" opacity=".9" stroke={C.navy} strokeOpacity=".15" strokeWidth=".6" /><circle cx="6.5" cy="35" r="2.3" fill="#fff" opacity=".85" /></Wall></>
        return ink ? <g key={i}>{body(ink)}</g> : (
          <g key={i}>
            <path d={poly(P(x, -36, 74), P(x + 13, -36, 74), P(x + 13, -36, 30), P(x, -36, 30))} fill={C.goldSoft} stroke={C.amber} strokeWidth="1.5" strokeDasharray="3 3" />
            <g className="mg-drop" style={at(3, 0.9)}>{body('gold')}</g>
          </g>
        )
      })}
      <Block x={-14} y={2} w={30} d={40} h={4} />
      <path d={poly(P(-9, 8, 4.5), P(11, 8, 4.5), P(11, 12, 4.5), P(-9, 12, 4.5))} fill={C.gold} />{[18, 24, 30].map((y, i) => <path key={y} d={`M${P(-9, y, 4.5)}L${P(11 - i * 5, y, 4.5)}`} stroke={C.navy} strokeOpacity=".25" strokeWidth="2.2" strokeLinecap="round" />)}
      <Person P={P} id={id} x={-52} y={18} ink="gold" skin={2} hair={1} arm="out" />
      {/* The lens stops over the gap */}
      <g transform="translate(20 -62)">
        <g className="mg-move" style={{ ...at(0.4, 2.5), '--x': '-66px', '--y': '-38px' }}>
          <path d="M13 13l15 15" stroke={C.navy} strokeWidth="7" strokeLinecap="round" /><path d="M20 20l8 8" stroke={C.gold} strokeWidth="7" strokeLinecap="round" />
          <circle r="19" fill="#fff" fillOpacity=".28" stroke={C.navy} strokeWidth="4.5" /><path d="M-11-6a13 13 0 0 1 9-7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
    </>
  ),
  // Claim support: the description is written while the figures are added up beside it
  (id) => (
    <>
      <Block x={-74} y={-62} w={78} d={9} h={104} />
      <Wall at={P(-74, -53, 104)}>
        <path d="M0 0h78v17H0z" fill={C.gold} /><rect x="8" y="6" width="34" height="5" rx="2.5" fill="#fff" />
        {[60, 52, 58, 40].map((w, i) => <Line key={i} x={9} y={26 + i * 9} w={w} d={0.4 + i * 0.5} />)}
        <rect x="9" y="65" width="60" height="28" rx="3" fill="#eaf6fd" />{[8, 14, 11, 20].map((h, i) => <g key={i} transform={`translate(${17 + i * 14} 89)`}><rect className="mg mg-y" style={at(2.5 + i * 0.25, 0.7)} y={-h} width="8" height={h} rx="1.5" fill={i === 3 ? C.gold : C.aqua} /></g>)}
      </Wall>
      <Seal x={49} y={-116} d={4} r={11} />
      <g transform={`translate(${P(10, -46, 42)})`}><g className="mg-move" style={{ ...at(0.3, 2.2), '--x': '-46px', '--y': '-34px' }}><path d="M0 0l3-9L20-30l7 5.500L10-3.400z" fill={C.blue} /><path d="M0 0l3-9 7 5.600z" fill="#fff" stroke={C.navy} strokeOpacity=".3" /><path d="M20-30l3.6-4.4 7 5.500L27-24.500z" fill={C.gold} /></g></g>
      <Block x={4} y={-22} w={40} d={52} h={7} ink="blue" />
      <path d={poly(P(9, -17, 7.5), P(39, -17, 7.5), P(39, -6, 7.5), P(9, -6, 7.5))} fill="#fff" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <g key={i} className="mg mg-beat" style={at(i * 0.37, 3.3)}><Block x={9 + (i % 3) * 11} y={-1 + Math.floor(i / 3) * 10} z={7} w={8} d={7} h={3} ink={i === 8 ? 'gold' : 'white'} /></g>)}
      {[0, 1, 2, 3].map((i) => { const [a, b] = xy(-22, 26); return <g key={i} className="mg-drop" style={at(2.6 + i * 0.3, 0.6)}><FlatCoin cx={a} cy={b - i * 5.5} r={15} /></g> })}
      <Person P={P} id={id} x={-58} y={-10} ink="navy" hair={2} arm="out" />
    </>
  ),
  // Follow-up: a question comes from the agency; a clear answer goes back
  (id) => (
    <>
      <Block x={-80} y={-80} w={78} d={78} h={7} />
      <Block x={-68} y={-68} z={7} w={54} d={54} h={42} ink="navy" />
      {[[-74, -18], [-54, -18], [-34, -18], [-14, -74], [-14, -56], [-14, -37], [-14, -18]].map(([x, y]) => <Block key={`${x}${y}`} x={x} y={y} z={7} w={9} d={9} h={42} />)}
      <Block x={-79} y={-79} z={49} w={76} d={76} h={8} /><Block x={-68} y={-68} z={57} w={54} d={54} h={8} ink="gold" />
      <path d={`M${P(-41, -41, 65)}v-34`} stroke={C.navy} strokeWidth="2.6" strokeLinecap="round" /><g transform={`translate(${P(-41, -41, 99)})`}><path d="M1 0c10-5 14 4 25 0v15c-11 4-15-5-25 0z" fill={C.blue} className="mg-wave" /></g>
      <Person P={P} id={id} x={36} y={-24} ink="gold" skin={1} hair={1} arm="back" />
      <Block x={2} y={-6} w={38} d={22} h={16} ink="blue" />
      
      <Tree P={P} id={id} x={-66} y={32} s={0.95} />
      <g className="mg-go" style={{ ...at(0.6, 1.9), offsetPath: "path('M-6 -30C 10 -92 58 -84 62 -30')", '--rest': '34%' }}><rect x="-14" y="-10" width="28" height="20" rx="3.5" fill="#fff" stroke={C.navy} strokeOpacity=".3" /><text y="6.5" textAnchor="middle" fontSize="17" fontWeight="700" fill={C.amber}>?</text></g>
      <g className="mg-land" style={{ ...at(3, 1.9), offsetPath: "path('M62 -36C 58 -112 4 -112 -6 -40')", '--rest': '52%' }}><rect x="-15" y="-10.5" width="30" height="21" rx="3.5" fill="#fff" stroke={C.navy} strokeOpacity=".3" /><path d="M-14-8L0 3 14-8" fill="none" stroke={C.blue} strokeWidth="2" strokeLinejoin="round" /><circle cx="12" cy="9" r="7" fill="#2f7546" stroke="#fff" strokeWidth="1.4" /><path d="M9 9l2.2 2.3 4-4.4" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></g>
    </>
  ),
]

/** A bridge between two plates, under the file's road. */
const Road = ({ from }) => {
  const s = SIZE / 2
  const up = from % 2 === 0 // even stages lead on along -y (up), odd ones along +x (down)
  return (
    <g transform={`translate(${spot(from)})`}>
      {up ? <Block x={LANE - 12} y={s - GAP} z={-9} w={24} d={GAP - SIZE} h={7} ink="blue" /> : <Block x={s} y={LANE - 12} z={-9} w={GAP - SIZE} d={24} h={7} ink="blue" />}
    </g>
  )
}
/** The road itself, painted on the plates and bridges. */
const Lane = ({ from }) => <path transform={`translate(${spot(from)})`} d={from % 2 ? `M${P(LANE, LANE)}L${P(LANE + GAP, LANE)}` : `M${P(LANE, LANE)}L${P(LANE, LANE - GAP)}`} stroke={C.blue} strokeOpacity=".4" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" />

/** The claim file: a layer for every step taken, sealed at the end. */
const layers = ['white', 'blue', 'white', 'gold', 'white', 'navy']
function ClaimFile({ step }) {
  return (
    <svg viewBox="-40 -64 80 96" className="absolute left-1/2 top-1/2 w-20 -translate-x-1/2 overflow-visible" style={{ marginTop: `${LANE - 64}px` }}>
      <ellipse cy="8" rx="30" ry="15" fill={C.navy} opacity=".14" />
      {layers.map((ink, i) => <g key={i} className={`transition-[opacity,translate] duration-700 ease-out-expo ${i <= step ? '' : 'opacity-0 -translate-y-6'}`} style={{ transitionDelay: i === step ? '900ms' : '0ms' }}><Block x={-15} y={-15} z={i * 6.5} w={30} d={30} h={5.5} ink={ink} /></g>)}
      <g className={`transition-opacity duration-500 ${step === 5 ? 'delay-[3600ms]' : 'opacity-0'}`} transform={`translate(${P(0, 0, 40)}) scale(1 .577)`}><circle r="10" fill="#2f7546" stroke="#fff" strokeWidth="2" /><path d="M-4.5.2l3.2 3.4 5.9-6.6" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  )
}

/** The drawing that holds all six stages. */
const box = { x: -250, y: -330, w: DX * 5 + 500, h: 620 }

export default function AssessmentTrail({ steps }) {
  const ref = useRef(null)
  const play = usePlay(ref, 0.3)
  const id = `at${useId().replace(/\W/g, '')}`
  const [[step, held], go] = useState([0, false])

  useEffect(() => {
    if (!play) return
    const timer = setTimeout(() => go(([s]) => [(s + 1) % steps.length, false]), held ? HOLD : TURN)
    return () => clearTimeout(timer)
  }, [play, step, held, steps.length])

  const [cx, cy] = spot(step)
  const stage = (i) => {
    const on = i === step
    const [x, y] = spot(i)
    return (
      <g key={i} transform={`translate(${x} ${y})`}>
        <g className={`transition-opacity duration-1000 ${on ? '' : 'opacity-45'}`}>
          <Plate P={P} size={SIZE} />
          <text transform={`matrix(.866 .5 -.866 .5 ${P(-78, 76, 0.5)})`} fontSize="25" fontWeight="700" fill={C.blue} opacity=".45">{i + 1}</text>
          <g key={on ? 'on' : 'off'} data-play={on && play}>{stages[i](id)}</g>
        </g>
      </g>
    )
  }

  return (
    <div ref={ref} className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] md:gap-10">
      <ol className="max-md:order-last">
        {steps.map(([title, d], i) => {
          const on = i === step
          return (
            <li key={title} className="group relative grid grid-cols-[2.75rem_1fr] gap-4 pb-6 last:pb-0">
              <div className="relative flex justify-center">
                <span className={`relative z-10 grid size-10 place-items-center rounded-full text-sm font-semibold tabular-nums transition-[color,box-shadow,background-color] duration-500 ${on ? 'gloss-blue text-white' : i < step ? 'bg-sky text-blue-ink ring-1 ring-blue/25' : 'bg-white text-blue-ink ring-1 ring-line group-hover:ring-blue/50'}`}>{i + 1}</span>
                {i < steps.length - 1 && <span aria-hidden className="absolute -bottom-6 top-10 w-0.5 bg-line"><span className={`block h-full origin-top bg-blue transition-transform duration-1000 ease-out-expo ${i < step ? '' : 'scale-y-0'}`} /></span>}
              </div>
              <div className="pt-1.5">
                <h3 className="text-[1.1rem] font-medium">
                  <button type="button" onClick={() => go([i, true])} aria-current={on ? 'step' : undefined} className="text-left transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:text-blue-ink">{title}</button>
                </h3>
                <p className="mt-1 text-slate">{d}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <div aria-hidden className="relative isolate h-[23rem] overflow-hidden rounded-[1.75rem] card-sky md:sticky md:top-28 md:h-[min(34rem,calc(100svh-10rem))]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_50%_42%,rgb(255_255_255/0.95),transparent)]" />
        <div className="absolute left-1/2 top-[54%] size-0 md:top-[55%] xl:scale-[1.24]">
          {/* The world, moved as one layer */}
          <div className="absolute left-0 top-0 transition-transform duration-[1500ms] ease-[cubic-bezier(0.6,0,0.2,1)] will-change-transform motion-reduce:transition-none" style={{ width: box.w, height: box.h, transform: `translate(${box.x - cx}px, ${box.y - cy}px)` }}>
            <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} className="block h-full w-full" fontFamily="'Geist Variable', system-ui, sans-serif">
              <Paint id={id} /><PeoplePaint id={id} />
              {[1, 3, 5].map(stage)}
              {[0, 1, 2, 3, 4].map((i) => <Road key={i} from={i} />)}
              {[0, 2, 4].map(stage)}
              {[0, 1, 2, 3, 4].map((i) => <Lane key={i} from={i} />)}
            </svg>
          </div>
          <ClaimFile step={step} />
        </div>
        <p className="glass absolute left-4 top-4 flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[0.88rem] font-medium text-ink">
          <span className="grid size-7 place-items-center rounded-full gloss-blue text-[0.78rem] font-semibold text-white tabular-nums">{step + 1}</span>{steps[step][0]}
        </p>
        <div className="absolute inset-x-4 bottom-4 flex gap-1.5">
          {steps.map(([title], i) => <span key={title} className="h-1 flex-1 overflow-hidden rounded-full bg-navy/10"><span className={`block h-full origin-left rounded-full bg-blue transition-transform duration-700 ease-out-expo ${i <= step ? '' : 'scale-x-0'}`} /></span>)}
        </div>
      </div>
    </div>
  )
}
