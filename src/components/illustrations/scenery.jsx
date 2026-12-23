import { C, at } from './desk'

/** Pieces the page scenes share, so they read as one family: light sheets, app-like tiles, soft shadows. */
export { C, at }

export function Paint({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4cc0ef" /><stop offset="1" stopColor="#0b74c5" /></linearGradient>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe0a0" /><stop offset="1" stopColor="#e9b04a" /></linearGradient>
      <linearGradient id={`${id}-navy`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4c77a8" /><stop offset="1" stopColor="#1d457c" /></linearGradient>
      <linearGradient id={`${id}-pale`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e6f3fb" /></linearGradient>
    </defs>
  )
}

/** Card with a soft shadow, positioned by its top left corner. */
export const Paper = ({ x = 0, y = 0, w, h, r = 10, fill = '#fff', ...rest }) => (
  <g {...rest}>
    <rect x={x + 3} y={y + 7} width={w - 6} height={h} rx={r} fill={C.navy} opacity=".08" />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={C.navy} strokeOpacity=".09" />
  </g>
)

export const Line = ({ x, y, w, h = 5, d, fill = C.ink, o = 0.16 }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={o} className={d === undefined ? undefined : 'mg mg-x'} style={d === undefined ? undefined : at(d, 0.6)} />
)

/** Tick in a disc, popping in at `d`. */
export const Tick = ({ x, y, r = 9, d = 0, fill }) => (
  <g className="mg mg-pop" style={at(d, 0.55)}>
    <circle cx={x} cy={y} r={r} fill={fill} stroke="#fff" strokeWidth="1.5" />
    <path d={`M${x - r * 0.42} ${y + r * 0.03}l${r * 0.3} ${r * 0.32} ${r * 0.56}-${r * 0.64}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

/** Coin seen face on. */
export const Coin = ({ x = 0, y = 0, r = 9, id, ...rest }) => (
  <g {...rest}>
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-gold)`} stroke="#c08a2a" strokeOpacity=".55" />
    <circle cx={x} cy={y} r={r * 0.66} fill="none" stroke="#fff" strokeOpacity=".75" />
    <path d={`M${x} ${y - r * 0.36}v${r * 0.72}`} stroke="#8a5f14" strokeWidth={r * 0.17} strokeLinecap="round" />
  </g>
)
