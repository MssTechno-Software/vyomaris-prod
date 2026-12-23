import { at, C, Line } from '../../illustrations/scenery'
import { Block as IsoBlock, iso, Plate, poly, Wall } from '../../illustrations/iso'
import { Drum, Flask, Person, Tree } from '../../illustrations/people'
import { Belt, Board, Cloud, Flag, FlatGear, Heart, Panes, Puffs, Rocket, Sheet } from '../../illustrations/props'

/**
 * One small place per sector: where its work happens. Drawn once, used in the page's hero (SectorOrbit) and at
 * the head of each sector. Needs <Paint> and <PeoplePaint> with the same `id` in the SVG.
 */
const P = iso(0, 0)
const Block = (props) => <IsoBlock P={P} {...props} />
const on = (place, children) => <g transform={`translate(${place})`}>{children}</g>

/** Pitched roof over a block, ridge along x. */
const Gable = ({ x, y, z, w, d, h, over = 4 }) => {
  const [x0, x1, y0, y1, m] = [x - over, x + w + over, y - over, y + d + over, y + d / 2]
  return (
    <g stroke="#fff" strokeOpacity=".6" strokeWidth=".8" strokeLinejoin="round">
      <path d={poly(P(x0, y0, z), P(x1, y0, z), P(x1, m, z + h), P(x0, m, z + h))} fill="#a6def7" />
      <path d={poly(P(x + w, y, z), P(x + w, y + d, z), P(x + w, m, z + h - 2))} fill="#e3edf7" />
      <path d={poly(P(x0, y1, z), P(x1, y1, z), P(x1, m, z + h), P(x0, m, z + h))} fill="#2f97d8" />
    </g>
  )
}

/** One tooth of a factory roof: a slope up to the right, glass on its upright side. */
const Tooth = ({ x, y, z, w, d, h }) => (
  <g stroke="#fff" strokeOpacity=".6" strokeWidth=".8" strokeLinejoin="round">
    <path d={poly(P(x, y, z), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z))} fill="#8aa9cd" />
    <path d={poly(P(x + w, y, z), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z))} fill="#8fd3f5" />
    <path d={poly(P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h))} fill="#3a6599" />
  </g>
)

const places = {
  // Servers, a cloud over them, and code on the screen out front
  technology: (id) => (
    <>
      <Block x={-54} y={-54} w={36} d={36} h={78} ink="navy" />
      <Wall at={P(-54, -18, 78)}>{Array.from({ length: 7 }, (_, i) => <g key={i}><rect x="4" y={5 + i * 10} width="28" height="7" rx="1.6" fill="#0f2850" />{[8, 13, 18].map((x, k) => <circle key={x} cx={x} cy={8.5 + i * 10} r="1.5" fill={(i + k) % 3 ? C.aqua : C.gold} className="mg-breathe" style={at(((i * 3 + k) % 5) * 0.5)} />)}</g>)}</Wall>
      <Wall side="right" at={P(-18, -18, 78)}><Panes x={5} y={7} cols={3} rows={5} w={6} h={8} dx={10} dy={13} fill="#a6def7" o={0.5} /></Wall>
      <Block x={-8} y={-54} w={52} d={30} h={44} ink="blue" />
      <Wall at={P(-8, -24, 44)}><Panes cols={4} rows={3} w={8} h={8} dx={11.4} dy={12} lit={[2, 5, 11]} /></Wall><Wall side="right" at={P(44, -24, 44)}><Panes cols={2} rows={3} w={8} h={8} dx={12} dy={12} o={0.6} /></Wall>
      <Person P={P} id={id} x={48} y={8} ink="gold" skin={1} hair={1} arm="back" />
      <Board P={P} x={-52} y={20} w={78} h={46} ink="navy" face="#0f2850">
        {[[8, 20, C.aqua], [14, 34, '#fff'], [14, 22, C.gold], [20, 38, C.aqua], [14, 28, '#fff'], [8, 14, C.gold]].map(([x, w, f], i) => <Line key={i} x={x} y={8 + i * 5.6} w={w} h={3} fill={f} o={0.92} d={0.3 + i * 0.4} />)}
      </Board>
      {on(P(14, -40, 92), <g className="mg-bob" style={{ '--t': '4.4s', '--y': '-5px' }}><Cloud s={1.05} /><path d="M-6 3v-10m0 0l-4 4m4-4 4 4M7-8v10m0 0l-4-4m4 4 4-4" stroke={C.blue} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
    </>
  ),
  // The first workshop, and what it is about to launch
  startups: (id) => (
    <>
      <Tree P={P} id={id} x={-56} y={46} s={0.95} />
      <Block x={-50} y={-48} w={58} d={48} h={34} />
      <Wall at={P(-50, 0, 34)}><rect x="8" y="9" width="28" height="25" fill="#cfe8f8" stroke={C.blue} strokeOpacity=".35" />{[15, 21, 27].map((y) => <path key={y} d={`M8 ${y}h28`} stroke={C.blue} strokeOpacity=".3" />)}<rect x="42" y="12" width="11" height="11" rx="1.5" fill={C.gold} className="mg-breathe" /></Wall>
      <Wall side="right" at={P(8, 0, 34)}><Panes x={8} y={9} cols={2} rows={1} w={12} h={12} dx={19} fill="#a6def7" /></Wall>
      <Gable x={-50} y={-48} z={34} w={58} d={48} h={22} />
      <Drum P={P} x={38} y={-30} r={20} h={6} ink="navy" /><Drum P={P} x={38} y={-30} z={6} r={14} h={3} ink="gold" />
      {on(P(38, -30, 14), <g className="mg-bob" style={{ '--t': '3.2s', '--y': '-13px' }}><Rocket id={id} s={1.12} /></g>)}
      <Person P={P} id={id} x={-14} y={30} ink="gold" hair={2} arm="out" />
      <Block x={22} y={22} w={20} d={20} h={16} ink="gold" /><Block x={24} y={24} z={16} w={14} d={14} h={12} ink="blue" />
    </>
  ),
  // A laboratory under its dome, a model in the air, an experiment on the bench
  research: (id) => {
    const [dx, dy] = P(-20, -28, 36).split(' ').map(Number)
    return (
      <>
        <Block x={-56} y={-54} w={74} d={52} h={36} />
        <Wall at={P(-56, -2, 36)}><Panes x={6} y={8} cols={5} rows={2} w={9} h={9} dx={13} dy={13} fill="#a6def7" lit={[3, 5]} /></Wall><Wall side="right" at={P(18, -2, 36)}><Panes x={7} y={8} cols={3} rows={2} w={9} h={9} dx={14} dy={13} fill="#7cc6ee" /></Wall>
        <g transform={`translate(${dx} ${dy})`}><ellipse rx="33" ry="17" fill="#d3e0ee" /><path d="M-30 0C-30-42 30-42 30 0A30 15 0 0 1-30 0z" fill={`url(#${id}-c-blue)`} /><path d="M4-31C13-25 18-10 18 12l-10 2C8-8 5-22-3-31.5z" fill="#0f2850" /><path d="M-21-8c2-9 7-14 12-16" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" /></g>
        {on(P(46, -30, 64), <><circle r="6.5" fill={`url(#${id}-gold)`} />{[0, 60, 120].map((r, i) => <g key={r} transform={`rotate(${r})`}><ellipse rx="25" ry="9" fill="none" stroke={C.blue} strokeOpacity=".5" strokeWidth="1.8" /><circle r="3.4" fill={C.aqua} stroke="#fff" className="mg-orbit" style={{ offsetPath: "path('M-25 0A25 9 0 1 1 25 0A25 9 0 1 1-25 0')", animationDuration: `${4 + i}s` }} /></g>)}</>)}
        <path d={`M${P(46, -30, 0)}V${P(46, -30, 34).split(' ')[1]}`} stroke={C.navy} strokeOpacity=".3" strokeWidth="2.4" strokeLinecap="round" />
        <Block x={-44} y={22} w={56} d={24} h={16} />
        <Flask P={P} id={id} x={-30} y={34} z={16} s={1.1}>{[0, 1].map((d) => <circle key={d} cx={d * 3 - 1} cy="-14" r="2.1" fill={C.aqua} className="mg-float" style={{ ...at(d, 2.4), '--y': '-26px' }} />)}</Flask><Flask P={P} id={id} x={-6} y={34} z={16} s={0.9} ink="amber" />
        <Person P={P} id={id} x={38} y={24} ink="white" skin={2} hair={1} arm="back" />
      </>
    )
  },
  // A clinic with its landing pad, and a steady heart
  healthcare: (id) => (
    <>
      <Block x={-54} y={-54} w={54} d={50} h={64} />
      <Wall at={P(-54, -4, 64)}><g transform="translate(27 17)"><path d="M-4-11h8v7h7v8H4v7h-8V4h-7v-8h7z" fill="#0b74c5" /></g><Panes x={6} y={35} cols={4} rows={2} w={7} h={8} dx={11.5} dy={13} fill="#8fd3f5" lit={[1, 6]} /></Wall><Wall side="right" at={P(0, -4, 64)}><Panes x={6} y={9} cols={4} rows={4} w={7} h={8} dx={11} dy={13} fill="#7cc6ee" /></Wall>
      <Block x={0} y={-54} w={54} d={44} h={26} ink="sky" />
      <g transform={`matrix(.866 .5 -.866 .5 ${P(27, -32, 26.5)})`}><circle r="18" fill="#fff" stroke={C.blue} strokeWidth="2.4" /><path d="M-6-8V8M6-8V8M-6 0H6" stroke={C.blue} strokeWidth="3.6" strokeLinecap="round" /></g>
      <Wall at={P(0, -10, 26)}><Panes x={6} y={8} cols={4} rows={1} w={8} h={9} dx={12} fill="#7cc6ee" /></Wall>
      <Person P={P} id={id} x={-40} y={20} ink="white" hair={0} arm="out" /><Person P={P} id={id} x={-14} y={16} ink="blue" skin={1} hair={1} />
      <g className="mg-bob" style={{ '--t': '1.1s', '--y': '-1px' }}><Block x={2} y={24} z={5} w={44} d={22} h={20} /><Wall at={P(2, 46, 25)}><path d="M0 11h44v4H0z" fill={C.blue} /><rect x="29" y="3" width="11" height="8" rx="1.5" fill="#8fd3f5" /><path d="M10 2h3v3h3v3h-3v3h-3V8H7V5h3z" fill="#0b74c5" /></Wall><Wall side="right" at={P(46, 46, 25)}><rect x="3" y="3" width="16" height="9" rx="2" fill="#8fd3f5" /></Wall></g>
      {[10, 36].map((x) => on(P(x, 46, 4), <g key={x}><ellipse rx="4.6" ry="5.4" fill="#16386b" /><circle r="1.8" fill="#fff" /></g>))}
      {on(P(-24, -28, 92), <g className="mg-bob" style={{ '--t': '4s', '--y': '-4px' }}><Heart id={id} s={0.85} /></g>)}
    </>
  ),
  // A works: chimneys, saw-tooth roof, a line with an arm over it
  manufacturing: (id) => (
    <>
      <Drum P={P} x={-52} y={-52} r={7} h={92} /><Drum P={P} x={-30} y={-58} r={6} h={78} />
      {on(P(-52, -52, 96), <Puffs />)}{on(P(-30, -58, 82), <Puffs y="-28px" />)}
      <Block x={-56} y={-42} w={96} d={42} h={30} ink="sky" />
      <Wall at={P(-56, 0, 30)}><rect x="7" y="8" width="24" height="22" fill="#1d457c" />{[13, 18, 23].map((y) => <path key={y} d={`M7 ${y}h24`} stroke="#fff" strokeOpacity=".3" />)}<Panes x={40} y={9} cols={4} rows={1} w={9} h={9} dx={13} fill="#fff" lit={[1]} /></Wall>
      {[0, 1, 2].map((i) => <Tooth key={i} x={-56 + i * 32} y={-42} z={30} w={32} d={42} h={17} />)}
      <Belt P={P} x={-58} y={24} w={116} wide={24} />
      {[0, 2.4].map((d, i) => <g key={d} className="mg-go" style={{ offsetPath: `path('M${P(-50, 36, 10)}L${P(46, 36, 10)}')`, ...at(d, 4.8), animationIterationCount: 'infinite', animationTimingFunction: 'linear', '--rest': `${22 + i * 38}%` }}><IsoBlock P={iso(0, 0)} x={-8} y={-8} w={16} d={16} h={15} ink={i ? 'blue' : 'gold'} /></g>)}
      <FlatGear P={P} x={52} y={-14} r={13} ink="gold" t={9} />
      <Person P={P} id={id} x={-34} y={58} ink="navy" skin={1} hair={1} />
    </>
  ),
  // An office tower, and an agreement in front of it
  professional: (id) => (
    <>
      <Block x={-54} y={-54} w={44} d={42} h={96} ink="blue" />
      <Wall at={P(-54, -12, 96)}><Panes x={5} y={7} cols={4} rows={7} w={7} h={8} dx={9.4} dy={12} lit={[5, 14, 19]} /></Wall><Wall side="right" at={P(-10, -12, 96)}><Panes x={5} y={7} cols={4} rows={7} w={6} h={8} dx={9} dy={12} o={0.5} /></Wall>
      <Block x={-2} y={-54} w={52} d={38} h={52} ink="navy" />
      <Wall at={P(-2, -16, 52)}><Panes x={6} y={8} cols={4} rows={3} w={8} h={8} dx={11.4} dy={13} fill="#a6def7" lit={[1, 10]} /></Wall><Wall side="right" at={P(50, -16, 52)}><Panes x={6} y={8} cols={3} rows={3} w={7} h={8} dx={10.5} dy={13} fill="#a6def7" o={0.5} /></Wall>
      <Flag P={P} x={-32} y={-34} z={96} h={26} fill={C.gold} />
      <Sheet P={P} x={-52} y={14} w={36} len={42} head={C.gold} lines={3} d={0.4} />
      <Person P={P} id={id} x={-4} y={34} ink="navy" hair={0} arm="out" /><Person P={P} id={id} x={34} y={-2} ink="gold" skin={2} hair={1} arm="back" />
      <Tree P={P} id={id} x={52} y={44} s={0.9} />
    </>
  ),
}

/** View box that holds an island: 260 wide, 250 high, the plate's middle at (130, 158). */
export const ISLAND = { box: '0 0 260 250', x: 130, y: 158 }

export default function SectorIsland({ sector, id }) {
  return <g transform={`translate(${ISLAND.x} ${ISLAND.y})`}><Plate P={P} size={134} />{places[sector](id)}</g>
}
