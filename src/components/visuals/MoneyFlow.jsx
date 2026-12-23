import { Building2, FlaskConical, HandCoins, Landmark, ReceiptText } from 'lucide-react'
import Scene from '../motion/Scene'
import { at, C, Coin, Paint, Tick } from '../illustrations/scenery'

/**
 * Funding page: what each kind of money costs, as money moving. Grant, it arrives and stays; Loan, it goes
 * back with a little more; Equity, it arrives and a slice of the company leaves; Tax credit, you spend first
 * and part of it returns.
 */
const OUT = 'M62 46C96 12 144 12 178 46'
const BACK = 'M178 62C144 96 96 96 62 62'
const on = (path, d, t = 1.5, more) => ({ offsetPath: `path('${path}')`, ...at(d, t), ...more })

const Place = ({ x, id, ink, icon: Icon }) => (
  <>
    <rect x={x - 23} y="37" width="46" height="46" rx="14" fill={C.navy} opacity=".1" />
    <rect x={x - 23} y="31" width="46" height="46" rx="14" fill={`url(#${id}-${ink})`} stroke="#fff" strokeOpacity=".6" />
    <Icon x={x - 12} y={42} width={24} height={24} strokeWidth={1.7} color={ink === 'gold' ? '#4a3006' : '#fff'} />
  </>
)
const Track = ({ d, dashed }) => <path d={d} fill="none" stroke={C.navy} strokeOpacity=".22" strokeWidth="2" strokeLinecap="round" strokeDasharray={dashed ? '1 7' : undefined} />
const Money = ({ path, id, d, r = 9, rest = '50%' }) => <g className="mg-go" style={on(path, d, 1.5, { '--rest': rest })}><Coin id={id} r={r} /></g>

// A quarter of the company, drawn about (0,0)
const slice = (r) => `M0 0L${r} 0A${r} ${r} 0 0 1 0 ${r}z`

const scenes = {
  grant: (id) => (
    <>
      <Track d={OUT} />
      <Place x={36} id={id} ink="gold" icon={Landmark} /><Place x={204} id={id} ink="blue" icon={Building2} />
      {[0.3, 0.75, 1.2, 1.65].map((d, i) => <Money key={d} path={OUT} id={id} d={d} rest={`${20 + i * 20}%`} />)}
      <circle cx="204" cy="54" r="26" fill="none" stroke={C.gold} strokeWidth="2.5" className="mg mg-ripple" style={at(1.8, 2)} />
      <Tick x={225} y={34} r={10} d={3.3} fill="#2f7546" />
    </>
  ),
  loan: (id) => (
    <>
      <Track d={OUT} /><Track d={BACK} dashed />
      <Place x={36} id={id} ink="navy" icon={HandCoins} /><Place x={204} id={id} ink="blue" icon={Building2} />
      {[0.3, 0.75].map((d, i) => <Money key={d} path={OUT} id={id} d={d} rest={`${36 + i * 26}%`} />)}
      {[2.7, 3.15, 3.6].map((d, i) => <Money key={d} path={BACK} id={id} d={d} r={i === 2 ? 5.5 : 9} rest={`${26 + i * 24}%`} />)}
    </>
  ),
  equity: (id) => (
    <>
      <Track d={OUT} /><Track d={BACK} dashed />
      <Place x={36} id={id} ink="navy" icon={HandCoins} />
      <circle cx="204" cy="60" r="27" fill={C.navy} opacity=".1" />
      <g transform="translate(204 54)">
        <path d="M0 0V27A27 27 0 1 1 27 0z" fill={`url(#${id}-blue)`} stroke="#fff" strokeWidth="1.5" />
        <path d={slice(27)} fill={C.gold} stroke="#fff" strokeWidth="1.5" className="mg-hide" style={at(2.3, 0.2)} />
      </g>
      {[0.3, 0.75, 1.2].map((d, i) => <Money key={d} path={OUT} id={id} d={d} rest={`${28 + i * 22}%`} />)}
      <path d={slice(25)} fill={`url(#${id}-gold)`} stroke="#fff" strokeWidth="1.5" className="mg-land" style={on('M198 62C150 96 104 94 66 72', 2.3, 2.2, { '--rest': '58%' })} />
    </>
  ),
  tax: (id) => (
    <>
      <Track d={OUT} dashed /><Track d={BACK} />
      <Place x={36} id={id} ink="blue" icon={Building2} />
      <g className="mg-hide" style={at(2.7, 0.5)}><Place x={204} id={id} ink="navy" icon={FlaskConical} /></g>
      <g className="mg-show" style={at(2.7, 0.5)}><Place x={204} id={id} ink="gold" icon={ReceiptText} /></g>
      {[0.3, 0.75, 1.2].map((d, i) => <Money key={d} path={OUT} id={id} d={d} rest={`${28 + i * 22}%`} />)}
      {[3.2, 3.7].map((d, i) => <Money key={d} path={BACK} id={id} d={d} rest={`${38 + i * 24}%`} />)}
      <Tick x={57} y={34} r={10} d={4.9} fill="#2f7546" />
    </>
  ),
}
const order = ['grant', 'loan', 'equity', 'tax']

export default function MoneyFlow({ i, className = '' }) {
  return (
    <Scene every={7} className={className}>
      {(id) => <svg viewBox="4 4 232 96" className="h-full w-full overflow-visible"><Paint id={id} />{scenes[order[i]](id)}</svg>}
    </Scene>
  )
}
