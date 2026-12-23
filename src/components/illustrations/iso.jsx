import { C } from './scenery'

/**
 * Isometric drawing shared by the block scenes. `iso(cx, cy)` returns a function placing world (x, y, z) on
 * screen: x runs down to the right, y down to the left, z up.
 */
export const iso = (cx, cy) => (x, y, z = 0) => [(cx + (x - y) * 0.866).toFixed(1), (cy + (x + y) * 0.5 - z).toFixed(1)].join(' ')
export const poly = (...pts) => `M${pts.join('L')}z`

/** Top, left and right face of a block. */
const inks = {
  blue: ['#a6def7', '#3ba4e0', '#0b74c5'],
  gold: ['#fdeabc', '#f0c268', '#d79c36'],
  navy: ['#8aa9cd', '#3a6599', '#1d457c'],
  white: ['#ffffff', '#e8f0f8', '#d3e0ee'],
  sky: ['#eaf6fd', '#cbe6f6', '#a9d4ef'],
  grey: ['#dde5ee', '#b7c4d4', '#94a4b9'],
}

export function Block({ P, x, y, z = 0, w, d, h, ink = 'white', children }) {
  const [top, left, right] = inks[ink]
  return (
    <g strokeLinejoin="round" stroke="#fff" strokeOpacity=".55" strokeWidth=".7">
      <path fill={left} d={poly(P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z))} />
      <path fill={right} d={poly(P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z))} />
      <path fill={top} d={poly(P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h))} />
      {children}
    </g>
  )
}

/** A square base with a soft shadow, centred on (x, y); its top is at z = 0. */
export function Plate({ P, x = 0, y = 0, size, h = 9, ink = 'white' }) {
  const s = size / 2
  const [cx, cy] = P(x, y).split(' ').map(Number)
  return (
    <>
      <ellipse cx={cx} cy={cy + h + size * 0.1} rx={size * 0.92} ry={size * 0.46} fill={C.navy} opacity=".05" />
      <Block P={P} x={x - s} y={y - s} z={-h} w={size} d={size} h={h} ink={ink} />
      <path d={poly(P(x - s + 9, y - s + 9), P(x + s - 9, y - s + 9), P(x + s - 9, y + s - 9), P(x - s + 9, y + s - 9))} fill="none" stroke={C.blue} strokeOpacity=".16" />
    </>
  )
}

/** Draws on the left or right wall of a block: inside, x runs along the wall and y runs down, from `at`. */
export function Wall({ side = 'left', at, children }) {
  const [x, y] = at.split(' ')
  return <g transform={`matrix(.866 ${side === 'left' ? '.5' : '-.5'} 0 1 ${x} ${y})`}>{children}</g>
}

/** A coin lying flat with its centre at (cx, cy) on screen. */
export function FlatCoin({ cx = 0, cy = 0, r = 25 }) {
  const ry = r * 0.577
  const h = r * 0.32
  return (
    <>
      <path d={`M${cx - r} ${cy - h}v${h}a${r} ${ry} 0 0 0 ${2 * r} 0v${-h}z`} fill="#d79c36" />
      <path d={`M${cx - r} ${cy - h}v${h}a${r} ${ry} 0 0 0 ${r * 0.64} ${ry * 0.925}v${-h}z`} fill="#eebd5c" />
      <ellipse cx={cx} cy={cy - h} rx={r} ry={ry} fill="#fbe0a0" stroke="#fff" strokeOpacity=".7" />
      <ellipse cx={cx} cy={cy - h} rx={r * 0.66} ry={ry * 0.66} fill="none" stroke="#c08a2a" strokeOpacity=".5" strokeWidth={r * 0.05} />
    </>
  )
}
