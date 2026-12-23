import { at, C } from './scenery'
import { iso } from './iso'

/**
 * Figures and props for the isometric scenes: rounded, softly lit, standing on a point of the floor.
 * Each takes `P`, the scene's projection (see iso.jsx), and needs one <PeoplePaint id> per SVG.
 */
const coats = { blue: ['#8fd3f5', '#2f97d8', '#0a63a8'], gold: ['#fdeabc', '#eebd5c', '#c88c2c'], navy: ['#86a5ca', '#32608f', '#183d6e'], white: ['#ffffff', '#eaf1f8', '#b9cce0'] }
const skins = [['#fbe0c8', '#e0aa84'], ['#e3b189', '#b87d55'], ['#a8714d', '#74472d']]
const hairs = ['#3b2a20', '#1d1a1f', '#8a5a2e']

export function PeoplePaint({ id }) {
  return (
    <defs>
      {Object.entries(coats).map(([k, [a, b, c]]) => <linearGradient key={k} id={`${id}-c-${k}`}><stop offset="0" stopColor={a} /><stop offset=".45" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>)}
      {skins.map(([a, b], i) => <radialGradient key={a} id={`${id}-s-${i}`} cx=".36" cy=".34" r=".75"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient>)}
      <linearGradient id={`${id}-glass`}><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset=".5" stopColor="#dff1fb" stopOpacity=".5" /><stop offset="1" stopColor="#a9d8f2" stopOpacity=".8" /></linearGradient>
      <linearGradient id={`${id}-fluid`}><stop offset="0" stopColor="#7cd0f4" /><stop offset="1" stopColor="#0b74c5" /></linearGradient>
      <linearGradient id={`${id}-amber`}><stop offset="0" stopColor="#fbe0a0" /><stop offset="1" stopColor="#dfa13a" /></linearGradient>
      <radialGradient id={`${id}-leaf`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#b5dba4" /><stop offset="1" stopColor="#5d9f58" /></radialGradient>
    </defs>
  )
}

/** Someone standing at (x, y). `arm`: 'out' reaches to the right, 'back' to the left. */
export function Person({ P, id, x, y, z = 0, ink = 'blue', skin = 0, hair = 0, arm, s = 1 }) {
  const paint = `url(#${id}-c-${ink})`
  return (
    <g transform={`translate(${P(x, y, z)}) scale(${s})`}>
      <ellipse rx="12" ry="6.4" fill={C.navy} opacity=".16" />
      <path d="M-9.5-1.5C-9.5 5 9.5 5 9.5-1.5L7.6-24C6.8-32.5-6.8-32.5-7.6-24z" fill={paint} />
      <path d="M-2.6-30.2 0-25.4l2.6-4.8z" fill="#fff" opacity=".9" />
      {arm && <path d={arm === 'out' ? 'M4.5-24C10-22 13-22 17.5-26' : 'M-4.5-24C-10-22-13-22-17.5-26'} fill="none" stroke={paint} strokeWidth="5" strokeLinecap="round" />}
      <circle cy="-38" r="7.6" fill={`url(#${id}-s-${skin})`} />
      <path d="M-7.7-37.2C-8.6-47.6 8.6-47.6 7.7-37.2 6-41.4 2.6-42.2-.6-41.6-3.6-41.2-6.4-40.4-7.7-37.2z" fill={hairs[hair]} />
    </g>
  )
}

/** Upright cylinder standing on (x, y): tables, plinths, pots. */
export function Drum({ P, x, y, z = 0, r, h, ink = 'white' }) {
  const [cx, cy] = P(x, y, z).split(' ').map(Number)
  const rx = r * 1.22
  const ry = rx * 0.577
  const [top, left, right] = { white: ['#ffffff', '#eef4fa', '#cbdaea'], blue: ['#a6def7', '#4bb0e6', '#0b74c5'], gold: ['#fdeabc', '#f0c268', '#d39a36'], navy: ['#8aa9cd', '#3a6599', '#1d457c'] }[ink]
  return (
    <>
      <path d={`M${cx - rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 0 ${cx} ${cy + ry}V${cy + ry - h}z`} fill={left} />
      <path d={`M${cx + rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 1 ${cx} ${cy + ry}V${cy + ry - h}z`} fill={right} />
      <ellipse cx={cx} cy={cy - h} rx={rx} ry={ry} fill={top} stroke="#fff" strokeOpacity=".7" strokeWidth=".8" />
    </>
  )
}

/** Conical flask, part full. */
export function Flask({ P, id, x, y, z = 0, s = 1, ink = 'fluid', children }) {
  return (
    <g transform={`translate(${P(x, y, z)}) scale(${s})`}>
      <path d="M-3.4-25v9L-11-2.6C-12.4 1 12.4 1 11-2.6L3.4-16v-9z" fill={`url(#${id}-glass)`} stroke={C.blue} strokeOpacity=".5" strokeWidth=".9" />
      <path d="M-6.8-9.6-10.4-3C-11.4 .4 11.4 .4 10.4-3L6.8-9.6C3-8-3-11.4-6.8-9.6z" fill={`url(#${id}-${ink})`} />
      <rect x="-5" y="-27.4" width="10" height="3.4" rx="1.7" fill="#fff" stroke={C.blue} strokeOpacity=".5" strokeWidth=".9" />
      {children}
    </g>
  )
}

export function Tree({ P, id, x, y, z = 0, s = 1 }) {
  return (
    <g transform={`translate(${P(x, y, z)}) scale(${s})`}>
      <ellipse rx="12" ry="6" fill={C.navy} opacity=".12" />
      <path d="M-1.6 0V-12h3.2V0z" fill="#8a6a4a" />
      <circle cy="-22" r="12.5" fill={`url(#${id}-leaf)`} /><circle cx="-6.5" cy="-14.5" r="7.5" fill={`url(#${id}-leaf)`} /><circle cx="7" cy="-15.5" r="7" fill={`url(#${id}-leaf)`} />
    </g>
  )
}

/** Speech bubble facing the reader; its tail points down at (0, 0). */
export function Bubble({ w = 46, h = 32, side = 1, fill = '#fff', children }) {
  return (
    <>
      <path d={`M${-side * 2}-8 0 0 ${side * 9}-8z`} fill={fill} />
      <rect x={side > 0 ? -12 : 12 - w} y={-h - 5} width={w} height={h} rx="9" fill={C.navy} opacity=".1" />
      <rect x={side > 0 ? -12 : 12 - w} y={-h - 8} width={w} height={h} rx="9" fill={fill} stroke={C.navy} strokeOpacity=".08" />
      <g transform={`translate(${side > 0 ? -12 : 12 - w} ${-h - 8})`}>{children}</g>
    </>
  )
}

const flat = iso(0, 0)
/** Something that slides into place from (x, y, z) away, along the floor or down through the air. */
export const Slide = ({ x = 0, y = 0, z = 0, d, t = 1.4, children }) => {
  const [a, b] = flat(x, y, z).split(' ')
  return <g className="mg-move" style={{ ...at(d, t), '--x': `${a}px`, '--y': `${b}px` }}>{children}</g>
}

/** Verdict on a disc: a tick, or a cross with `ok={false}`. */
export const Seal = ({ x = 0, y = 0, d, ok = true, r = 8.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 8.5})`}><g className="mg mg-pop" style={at(d, 0.6)}>
    <circle r="8.5" fill={ok ? '#2f7546' : '#8795aa'} stroke="#fff" strokeWidth="1.6" />
    <path d={ok ? 'M-3.8.2l2.7 2.9 5-5.6' : 'M-3-3l6 6M3-3l-6 6'} fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </g></g>
)

/** The star of the logo. */
export const Star = ({ x = 0, y = 0, d = 0, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="mg mg-pop" style={at(d, 0.7)}>
    <path d="M0-15C1.8-4.5 4.5-1.8 15 0 4.5 1.8 1.8 4.5 0 15-1.8 4.5-4.5 1.8-15 0-4.5-1.8-1.8-4.5 0-15z" fill={C.gold} stroke="#fff" strokeWidth="1.2" /><path d="M0-15C1.8-4.5 4.5-1.8 15 0H0z" fill="#d79c36" opacity=".55" />{children}
  </g></g>
)
