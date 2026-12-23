import Scene from '../motion/Scene'
import { at, C } from '../illustrations/scenery'
import { Block as IsoBlock, FlatCoin, iso, Plate, poly, Wall } from '../illustrations/iso'

/**
 * Funding page hero: the four kinds of funding around one startup, each behaving as it really does.
 *   Grant: money arrives and stays.            Loan: it arrives, then goes back, with a little more.
 *   Equity: it arrives and a share leaves.     Tax credit: the work goes out first, the credit follows.
 * Each one adds a floor to the startup in the middle. `types` supplies the words (name and what it costs).
 */
const CYCLE = 14
const P = iso(320, 300)
const Block = (props) => <IsoBlock P={P} {...props} />
const D = 215 // centre of each corner, along its axis
const go = (from, to) => `path('M${P(...from)}L${P(...to)}')`

/** Something that travels: `d` start, `t` time on the road. Resting, it waits part-way along. */
const Trip = ({ from, to, d, t = 1.4, rest = '50%', children }) => <g className="mg-go" style={{ offsetPath: go(from, to), ...at(d, t), '--rest': rest }}>{children}</g>
const Coin = (props) => <Trip {...props}><FlatCoin r={props.r ?? 13} /></Trip>

const Road = ({ a, b, lanes }) => {
  // a, b: opposite corners in the plane; lanes: two directions of travel
  const [x0, y0] = a
  const [x1, y1] = b
  const alongX = Math.abs(x1 - x0) > Math.abs(y1 - y0)
  const mid = alongX ? [[x0, (y0 + y1) / 2], [x1, (y0 + y1) / 2]] : [[(x0 + x1) / 2, y0], [(x0 + x1) / 2, y1]]
  return (
    <>
      <path d={poly(P(x0, y0, -5), P(x1, y0, -5), P(x1, y1, -5), P(x0, y1, -5))} fill="#fff" stroke={C.navy} strokeOpacity=".08" />
      {lanes && <path d={`M${P(...mid[0], -5)}L${P(...mid[1], -5)}`} stroke={C.blue} strokeOpacity=".35" strokeWidth="1.6" strokeDasharray="5 6" />}
    </>
  )
}

/** A floor of the startup, in the colour of the funding that paid for it. */
const Floor = ({ z, ink, d }) => (
  <g className="mg-drop" style={at(d, 0.8)}>
    <Block x={-34} y={-34} z={z} w={68} d={68} h={23} ink={ink} />
    {['left', 'right'].map((side) => (
      <Wall key={side} side={side} at={side === 'left' ? P(-34, 34, z + 23) : P(34, 34, z + 23)}>
        {[7, 28, 49].map((x) => <rect key={x} x={x} y="6" width="12" height="11" rx="2" fill="#fff" fillOpacity={side === 'left' ? 0.9 : 0.7} />)}
      </Wall>
    ))}
  </g>
)

/** Glow under a corner while its money is moving. */
const Lit = ({ x, y, d }) => {
  const [cx, cy] = P(x, y).split(' ')
  return <ellipse cx={cx} cy={cy} rx="150" ry="86" fill="url(#fc-lit)" className="mg-lit" style={at(d, 3.2)} />
}

function Government() {
  const x = -D
  return (
    <>
      <Block x={x - 34} y={-34} w={68} d={68} h={5} />
      <Block x={x - 22} y={-22} z={5} w={44} d={44} h={30} ink="navy" />
      {[[-28, 20], [-12, 20], [4, 20], [20, -28], [20, -12], [20, 4], [20, 20]].map(([a, b]) => <Block key={`${a}${b}`} x={x + a} y={b} z={5} w={7} d={7} h={30} />)}
      <Block x={x - 32} y={-32} z={35} w={64} d={64} h={6} ink="gold" />
      <Block x={x - 22} y={-22} z={41} w={44} d={44} h={7} ink="gold" />
      <path d={`M${P(x, 0, 48)}v-32`} stroke={C.navy} strokeWidth="2.4" strokeLinecap="round" />
      <g transform={`translate(${P(x, 0, 80)})`}><path d="M1 0c9-5 13 4 23 0v13c-10 4-14-5-23 0z" fill={C.blue} className="mg-wave" /></g>
    </>
  )
}

function Bank() {
  const y = -D
  const [cx, cy] = P(34, y + 24).split(' ').map(Number)
  return (
    <>
      <Block x={-34} y={y - 34} w={54} d={62} h={56} ink="blue" />
      <Wall at={P(-34, y + 28, 56)}>
        <rect x="6" y="6" width="42" height="44" rx="5" fill="#fff" fillOpacity=".22" />
        <circle cx="27" cy="28" r="15" fill="#fff" /><circle cx="27" cy="28" r="10.5" fill="none" stroke={C.navy} strokeOpacity=".3" strokeWidth="2" />
        <g transform="translate(27 28)"><g className="mg mg-spin" style={{ '--t': '9s' }}><circle r="9" fill="none" /><path d="M0-8V8M-8 0H8" stroke={C.navy} strokeWidth="3" strokeLinecap="round" /></g><circle r="3.4" fill={C.gold} /></g>
      </Wall>
      {[0, 1, 2].map((i) => <FlatCoin key={i} cx={cx} cy={cy - i * 5} r={15} />)}
    </>
  )
}

/** A company drawn as a disc of shares; the investor's quarter sits a little apart. */
function Shares() {
  const [cx, cy] = P(0, D, 2).split(' ').map(Number)
  const rx = 48
  const ry = rx * 0.577
  const h = 15
  const quarter = (
    <>
      <path d={`M0 ${-h}V0L${0} ${ry}V${ry - h}z`} fill="#dca03c" /><path d={`M${rx} ${-h}V0A${rx} ${ry} 0 0 1 0 ${ry}V${ry - h}A${rx} ${ry} 0 0 0 ${rx} ${-h}z`} fill="#d79c36" />
      <path d={`M0 ${-h}H${rx}A${rx} ${ry} 0 0 1 0 ${ry - h}z`} fill="#fbe0a0" stroke="#fff" strokeOpacity=".8" />
    </>
  )
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <path d={`M${-rx} ${-h}V0A${rx} ${ry} 0 0 0 0 ${ry}V${ry - h}A${rx} ${ry} 0 0 1 ${-rx} ${-h}z`} fill="#24508a" />
      <path d={`M0 ${-h}V0V${ry}V${ry - h}z`} fill="#16386b" />
      <path d={`M0 ${-h}V0H${rx}V${-h}z`} fill="#1d457c" /><path d={`M0 ${-h}V${ry - h}V${ry}V0z`} fill="#16386b" />
      <path d={`M0 ${-h}V${ry - h}A${rx} ${ry} 0 1 1 ${rx} ${-h}z`} fill="#7d9fc6" stroke="#fff" strokeOpacity=".7" />
      <path d={`M0 ${-h}V${ry - h}A${rx} ${ry} 0 0 1 ${-rx} ${-h}z`} fill="#8fb0d3" />
      <g transform="translate(9 6)" className="mg-scene"><g className="mg-show" style={at(6.9, 0.6)}><g className="mg-bob" style={{ '--t': '3.5s', '--y': '-4px' }}>{quarter}</g></g></g>
    </g>
  )
}

function TaxReturn() {
  const x = D
  return (
    <>
      <Block x={x - 30} y={-20} w={60} d={11} h={70} />
      <Wall at={P(x - 30, -9, 70)}>
        <rect x="0" y="0" width="60" height="13" fill={C.gold} />
        {[[22, 40], [31, 30], [40, 36]].map(([y, w]) => <rect key={y} x="9" y={y} width={w} height="4" rx="2" fill={C.navy} opacity=".2" />)}
        <g transform="translate(43 56)"><g className="mg mg-pop" style={at(9.6, 0.7)}><circle r="9.5" fill="#2f7546" /><path d="M-4.2 0l3 3.2 5.8-6.2" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g></g>
      </Wall>
      <Block x={x - 22} y={10} w={40} d={26} h={7} ink="blue" />
      {[0, 1, 2].flatMap((a) => [0, 1].map((b) => <Block key={`${a}${b}`} x={x - 18 + a * 12} y={14 + b * 10} z={7} w={8} d={7} h={2.5} ink={a === 2 && b ? 'gold' : 'white'} />))}
    </>
  )
}

const Caption = ({ type, className }) => (
  <li className={className}>
    <span className="block font-semibold leading-tight text-ink sm:text-[1.08rem]">{type.name}</span>
    <span className="mt-1 block text-[0.82rem] leading-snug text-slate sm:text-[0.92rem]">{type.repay}</span>
  </li>
)

export default function FundingCity({ types, title, note }) {
  const [grant, loan, equity, tax] = types
  return (
    <div className="hero-visual relative max-lg:max-w-[42rem]" style={{ '--ratio': 0.96 }}>
      <div aria-hidden className="absolute inset-[4%] -z-10 bg-[radial-gradient(closest-side,rgb(255_255_255/0.95),transparent)]" />
      <p className="text-center text-[1.02rem] font-semibold text-ink">{title}</p>
      <ul className="relative mt-3 grid grid-cols-2 gap-x-4">
        <Caption type={grant} className="pr-2" />
        <Caption type={loan} className="pl-2 text-right" />
        <li aria-hidden className="col-span-2 -my-2 sm:-my-5">
          <Scene every={CYCLE} amount={0.25} fade={false}>
            <svg viewBox="28 74 584 412" className="w-full overflow-visible">
              <defs>
                <radialGradient id="fc-lit"><stop offset="0" stopColor="#ffd98a" stopOpacity=".95" /><stop offset=".6" stopColor="#ffe6b0" stopOpacity=".45" /><stop offset="1" stopColor="#ffe6b0" stopOpacity="0" /></radialGradient>
              </defs>
              <Lit x={-D} y={0} d={0.2} /><Lit x={0} y={-D} d={3} /><Lit x={0} y={D} d={5.4} /><Lit x={D} y={0} d={7.6} />
              <Road a={[-166, -14]} b={[-70, 14]} /><Road a={[-20, -166]} b={[20, -70]} lanes /><Road a={[-20, 70]} b={[20, 166]} lanes /><Road a={[70, -20]} b={[166, 20]} lanes />
              <Plate P={P} x={-D} size={100} /><Plate P={P} y={-D} size={100} />
              <Government /><Bank />

              {/* Grant: one way */}
              {[0.4, 0.75, 1.1, 1.45].map((d, i) => <Coin key={d} from={[-172, 0]} to={[-58, 0]} d={d} rest={`${18 + i * 20}%`} />)}
              {/* Loan: there, and back with interest */}
              {[3.1, 3.45, 3.8].map((d, i) => <Coin key={d} from={[-10, -172]} to={[-10, -58]} d={d} rest={`${26 + i * 24}%`} />)}
              {[10.2, 10.6, 11, 11.4].map((d, i) => <Coin key={d} from={[10, -58]} to={[10, -172]} d={d} r={i === 3 ? 8 : 13} rest={`${20 + i * 20}%`} />)}

              {/* The startup: a workshop that gains a floor from each kind of funding */}
              <Plate P={P} size={146} h={12} />
              <path d={poly(P(-22, 44), P(56, -34), P(56, 44), P(-22, 56))} fill={C.navy} opacity=".05" />
              <Block x={-40} y={-40} w={80} d={80} h={14} />
              <Wall at={P(-40, 40, 14)}><rect x="30" y="2" width="20" height="12" rx="1.5" fill={C.blue} /><rect x="6" y="4" width="15" height="6" rx="1" fill={C.aqua} opacity=".5" /><rect x="59" y="4" width="15" height="6" rx="1" fill={C.aqua} opacity=".5" /></Wall>
              <g className="mg-scene">
              <Floor z={14} ink="gold" d={2.2} /><Floor z={37} ink="blue" d={4.7} /><Floor z={60} ink="navy" d={6.9} /><Floor z={83} ink="gold" d={9.9} />
              <g className="mg-drop" style={at(10.6, 0.8)}>
                <Block x={-26} y={-26} z={106} w={52} d={52} h={5} />
                <path d={`M${P(0, 0, 111)}v-40`} stroke={C.navy} strokeWidth="2.8" strokeLinecap="round" />
                <g transform={`translate(${P(0, 0, 151)})`}><path d="M1 0c12-6 17 5 31 0v18c-14 5-19-6-31 0z" fill={C.gold} stroke="#fff" strokeWidth=".8" className="mg-wave" /></g>
              </g>
              </g>

              <Plate P={P} y={D} size={100} /><Plate P={P} x={D} size={100} />
              <Shares />
              {/* Equity: money in, a share out */}
              {[5.5, 5.85, 6.2].map((d, i) => <Coin key={d} from={[-10, 172]} to={[-10, 62]} d={d} rest={`${26 + i * 24}%`} />)}
              <Trip from={[10, 62]} to={[10, 172]} d={5.7} t={1.5} rest="60%"><path d="M0-6H19A19 11 0 0 1 0 5z" fill="#fbe0a0" stroke="#d79c36" /></Trip>
              <TaxReturn />
              {/* Tax credit: the work first, then the credit */}
              {[7.7, 8.05].map((d, i) => <Trip key={d} from={[62, 10]} to={[172, 10]} d={d} rest={`${30 + i * 30}%`}><path d="M0-15l10 5.8v10L0 6.6l-10-5.8v-10z" fill="#3ba4e0" /><path d="M0-15l10 5.8L0-3.4l-10-5.8z" fill="#a6def7" /><path d="M0-3.4l10-5.8v10L0 6.6z" fill="#0b74c5" /></Trip>)}
              {[9, 9.3].map((d, i) => <Coin key={d} from={[172, -10]} to={[62, -10]} d={d} t={1.2} rest={`${34 + i * 30}%`} />)}
            </svg>
          </Scene>
        </li>
        <Caption type={equity} className="pr-2" />
        <Caption type={tax} className="pl-2 text-right" />
      </ul>
      <p className="mt-4 text-center text-[0.86rem] text-slate">{note}</p>
    </div>
  )
}
