import { at, C } from './scenery'
import { Block, FlatCoin, poly, Wall } from './iso'

/**
 * Things that stand in the isometric scenes: panels, papers, coins, machines. Each takes `P`, the scene's
 * projection (iso.jsx), and a place on the floor. With `d` set, a thing arrives in the scene at that moment.
 */
const xy = (P, ...p) => P(...p).split(' ').map(Number)

/** Panel standing on the floor, facing left (it runs along x) or right (along y). Children draw on its face. */
export function Board({ P, x, y, z = 0, w, h, side = 'left', ink = 'white', face, children }) {
  const left = side === 'left'
  return (
    <>
      <Block P={P} x={x} y={y} z={z} w={left ? w : 5} d={left ? 5 : w} h={h} ink={ink} />
      <Wall side={side} at={left ? P(x, y + 5, z + h) : P(x + 5, y + w, z + h)}>
        {face && <rect x="3" y="3" width={w - 6} height={h - 6} rx="3" fill={face} />}{children}
      </Wall>
    </>
  )
}

/** Windows on a Wall. `lit` lists the ones that glow. */
export const Panes = ({ x = 5, y = 6, cols, rows, w = 7, h = 7, dx = 11, dy = 12, fill = '#fff', o = 0.85, lit = [] }) => (
  Array.from({ length: cols * rows }, (_, i) => <rect key={i} x={x + (i % cols) * dx} y={y + Math.floor(i / cols) * dy} width={w} height={h} rx="1.2" fill={lit.includes(i) ? C.gold : fill} opacity={lit.includes(i) ? 1 : o} className={lit.includes(i) ? 'mg-breathe' : undefined} style={lit.includes(i) ? at((i % 4) * 0.6) : undefined} />)
)

/** Page lying on the floor; its lines are written from `d` on. */
export function Sheet({ P, x, y, z = 0.5, w, len, head = C.blue, lines = 4, d }) {
  const flat = (a, b, c, e) => poly(P(a, b, z), P(c, b, z), P(c, e, z), P(a, e, z))
  return (
    <>
      <path d={poly(P(x + 3, y + 3), P(x + w + 3, y + 3), P(x + w + 3, y + len + 3), P(x + 3, y + len + 3))} fill={C.navy} opacity=".08" />
      <path d={flat(x, y, x + w, y + len)} fill="#fff" stroke={C.navy} strokeOpacity=".14" />
      <path d={flat(x + 5, y + 5, x + w - 5, y + 10)} fill={head} />
      {Array.from({ length: lines }, (_, i) => <path key={i} d={`M${P(x + 6, y + 17 + i * 7.5, z)}L${P(x + w - 7 - (i % 3) * 7, y + 17 + i * 7.5, z)}`} stroke={C.navy} strokeOpacity=".28" strokeWidth="2.4" strokeLinecap="round" pathLength="1" strokeDasharray="1" className={d === undefined ? undefined : 'mg-draw'} style={d === undefined ? undefined : at(d + i * 0.45, 0.6)} />)}
    </>
  )
}

/** Pile of papers or files. */
export const Stack = ({ P, x, y, z = 0, w = 24, len = 30, n = 5, t = 3.6, d, gap = 0.16, inks = ['white', 'sky'] }) => (
  Array.from({ length: n }, (_, i) => (
    <g key={i} className={d === undefined ? undefined : 'mg-drop'} style={d === undefined ? undefined : at(d + i * gap, 0.6)}>
      <Block P={P} x={x + ((i * 2) % 3) - 1} y={y + (i % 3) - 1} z={z + i * t} w={w} d={len} h={t} ink={inks[i % inks.length]} />
    </g>
  ))
)

export function Coins({ P, x, y, z = 0, n = 4, r = 13, d, gap = 0.2 }) {
  const [cx, cy] = xy(P, x, y, z)
  return Array.from({ length: n }, (_, i) => <g key={i} className={d === undefined ? undefined : 'mg-drop'} style={d === undefined ? undefined : at(d + i * gap, 0.6)}><FlatCoin cx={cx} cy={cy - i * r * 0.38} r={r} /></g>)
}

/** Block with a question mark, a tick or nothing on its two faces. */
export function Cube({ P, x, y, z = 0, s = 22, ink = 'white', mark }) {
  const tone = ink === 'white' || ink === 'sky' ? C.blue : ink === 'gold' ? '#80560f' : '#fff'
  const sign = mark === '?' ? <text x={s / 2} y={s * 0.76} textAnchor="middle" fontSize={s * 0.74} fontWeight="700" fill={tone}>?</text>
    : mark && <path d={`M${s * 0.26} ${s * 0.52}l${s * 0.17} ${s * 0.18} ${s * 0.32}-${s * 0.36}`} fill="none" stroke={tone} strokeWidth={s * 0.13} strokeLinecap="round" strokeLinejoin="round" />
  return (
    <>
      <Block P={P} x={x} y={y} z={z} w={s} d={s} h={s} ink={ink} />
      {mark && <><Wall at={P(x, y + s, z + s)}>{sign}</Wall><Wall side="right" at={P(x + s, y + s, z + s)}>{sign}</Wall></>}
    </>
  )
}

/** Cogwheel lying flat, turning. */
export function FlatGear({ P, x, y, z = 0, r, teeth = 8, ink = 'blue', t = 10, back, h = 6 }) {
  const [top, side] = { blue: ['#4bb0e6', '#0b74c5'], gold: ['#f6d58f', '#d39a36'], navy: ['#4c77a8', '#1d457c'], white: ['#ffffff', '#c3d3e4'] }[ink]
  const wheel = (fill, hub) => (
    <g className="mg-spin" style={{ '--t': `${t}s`, transformBox: 'view-box', transformOrigin: '0 0', animationDirection: back ? 'reverse' : undefined }}>
      {Array.from({ length: teeth }, (_, i) => <rect key={i} x={-r * 0.17} y={-r * 1.24} width={r * 0.34} height={r * 0.5} rx={r * 0.07} fill={fill} transform={`rotate(${(i * 360) / teeth})`} />)}
      <circle r={r} fill={fill} />{hub && <><circle r={r * 0.62} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth={r * 0.08} /><circle r={r * 0.3} fill="#fff" /></>}
    </g>
  )
  return (
    <g transform={`translate(${P(x, y, z)})`}>
      {[0, h / 2].map((k) => <g key={k} transform={`translate(0 ${-k}) scale(1.225 .707)`}>{wheel(side)}</g>)}
      <g transform={`translate(0 ${-h}) scale(1.225 .707)`}>{wheel(top, true)}</g>
    </g>
  )
}

/** Robot arm: turns between the angles `a` and `b`. Children hang from its grip. */
export const RobotArm = ({ P, x, y, z = 0, s = 1, a = '-16deg', b = '20deg', t = 4, children }) => (
  <g transform={`translate(${P(x, y, z)}) scale(${s})`}>
    <ellipse cy="1" rx="19" ry="9.5" fill={C.navy} opacity=".14" />
    <path d="M-14-8v6C-14 6 14 6 14-2v-6z" fill="#1d457c" /><ellipse cy="-8" rx="14" ry="7" fill="#4c77a8" />
    <path d="M0-9V-46" stroke="#3a6599" strokeWidth="11" strokeLinecap="round" /><path d="M-2.5-12V-44" stroke="#8aa9cd" strokeWidth="2.5" strokeLinecap="round" />
    <g transform="translate(0 -48)">
      <g className="mg-swing" style={{ '--a': a, '--b': b, '--t': `${t}s` }}>
        <path d="M0 0L36-19" stroke={C.gold} strokeWidth="9.5" strokeLinecap="round" /><path d="M1-3L34-20.5" stroke="#fff" strokeOpacity=".55" strokeWidth="2.2" strokeLinecap="round" />
        <circle r="7.5" fill="#1d457c" /><circle r="3" fill="#fff" />
        <g transform="translate(36 -19)"><path d="M0 0v19" stroke="#4bb0e6" strokeWidth="6" strokeLinecap="round" /><circle r="5.5" fill="#1d457c" /><path d="M-8 29v-8H8v8" fill="none" stroke="#1d457c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />{children}</g>
      </g>
    </g>
  </g>
)

/** Rocket standing on (0, 0). */
export const Rocket = ({ id, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-5-8 0 11 5-8z" fill={C.gold} className="mg-breathe" /><path d="M-2.6-8 0 4 2.6-8z" fill="#fff" className="mg-breathe" />
    <path d="M-8-26-19-4-7-9zM8-26 19-4 7-9z" fill="#0b74c5" />
    <path d="M0-62C13-49 13-25 9-8H-9C-13-25-13-49 0-62z" fill={`url(#${id}-c-white)`} stroke={C.navy} strokeOpacity=".16" />
    <path d="M0-62C5.8-56 9-49.5 10.4-43H-10.4C-9-49.5-5.8-56 0-62z" fill="#0b74c5" />
    <circle cy="-31" r="5.2" fill="#38b4ea" stroke="#fff" strokeWidth="2.2" /><path d="M-9-11H9" stroke={C.gold} strokeWidth="3.4" />
  </g>
)

export const Flag = ({ P, x, y, z = 0, h = 34, fill = C.blue, s = 1 }) => (
  <g transform={`translate(${P(x, y, z)})`}>
    <path d={`M0 0V${-h}`} stroke={C.navy} strokeWidth="2.4" strokeLinecap="round" />
    <g transform={`translate(0 ${-h}) scale(${s})`}><path d="M1 0c8-4 11 3 20 0v12c-9 3-12-4-20 0z" fill={fill} className="mg-wave" /></g>
  </g>
)

export const Lens = ({ r = 16 }) => (
  <g transform={`scale(${r / 19})`}>
    <path d="M13 13l15 15" stroke={C.navy} strokeWidth="7" strokeLinecap="round" /><path d="M20 20l8 8" stroke={C.gold} strokeWidth="7" strokeLinecap="round" />
    <circle r="19" fill="#fff" fillOpacity=".3" stroke={C.navy} strokeWidth="4.5" /><path d="M-11-6a13 13 0 0 1 9-7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </g>
)

export const Bulb = () => (
  <>
    <circle cy="-15" r="17" fill={C.gold} opacity=".24" className="mg mg-beat" style={at(0, 2.2)} />
    <path d="M-10-16a10 10 0 1 1 20 0c0 4.5-4 6-4.6 10H-5.4C-6-10-10-11.5-10-16z" fill="#fbe0a0" stroke="#d39a36" strokeWidth="1.2" /><path d="M-3-6v-7l3 3 3-3v7" fill="none" stroke="#c08a2a" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="-5" y="-6" width="10" height="6" rx="2" fill="#3a6599" />
  </>
)

export const Cloud = ({ s = 1 }) => <path transform={`scale(${s})`} d="M-22 9a10 10 0 0 1 1-20 14 14 0 0 1 26-4A12 12 0 0 1 23-7a8.5 8.5 0 0 1 0 16z" fill="#fff" stroke="#3ba4e0" strokeOpacity=".45" strokeWidth="1.2" />

export const Heart = ({ id, s = 1 }) => <g transform={`scale(${s})`}><g className="mg mg-beat"><path d="M0 19C-30-2-21-21-10-21-4-21-1-17 0-14 1-17 4-21 10-21 21-21 30-2 0 19z" fill={`url(#${id}-gold)`} stroke="#c08a2a" strokeOpacity=".35" /><path d="M-13-12c1-3 4-4 6-3" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g></g>

/** Belt along x, its top at height 10. */
export const Belt = ({ P, x, y, w, wide = 28 }) => (
  <>
    <Block P={P} x={x} y={y} w={w} d={wide} h={10} ink="navy" />
    <Wall at={P(x, y + wide, 10)}>{Array.from({ length: Math.floor(w / 18) }, (_, i) => <circle key={i} cx={10 + i * 18} cy="5" r="2.6" fill="#fff" opacity=".7" />)}</Wall>
    <path d={`M${P(x + 5, y + wide / 2, 10.5)}L${P(x + w - 5, y + wide / 2, 10.5)}`} stroke="#fff" strokeOpacity=".35" strokeWidth="1.6" strokeDasharray="6 7" />
  </>
)

/** Smoke or steam rising from (0, 0). */
export const Puffs = ({ y = '-34px', fill = '#fff' }) => [0, 1.1, 2.2].map((d, i) => <circle key={d} cx={i * 2 - 2} r={4.5 + i} fill={fill} stroke={C.navy} strokeOpacity=".08" className="mg-float" style={{ ...at(d, 3.3), '--y': y }} />)
