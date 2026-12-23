/** Shared parts of the home hero's three illustrations: paper sheets on a light desk. */
export const FONT = "'Geist Variable', system-ui, sans-serif"
export const C = {
  ink: '#11264a', muted: '#55637a', line: '#dfe5ec', pearl: '#f5f7fa',
  blue: '#0b74c5', aqua: '#38b4ea', sky: '#dff1fb', navy: '#16386b',
  gold: '#f0c268', amber: '#d69a33', goldSoft: '#fcf1d8', goldInk: '#80560f',
}
/** Timing for a part (see styles/motion.css): delay and duration in seconds. */
export const at = (d, t) => ({ '--d': `${d}s`, ...(t && { '--t': `${t}s` }) })

/** Gradients used by the sheets. One per SVG, since ids are page-wide. */
export function DeskDefs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4cc0ef" /><stop offset="1" stopColor="#0b74c5" /></linearGradient>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe0a0" /><stop offset="1" stopColor="#ecb550" /></linearGradient>
      <linearGradient id={`${id}-navy`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4c77a8" /><stop offset="1" stopColor="#1d457c" /></linearGradient>
      <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38b4ea" stopOpacity=".28" /><stop offset="1" stopColor="#38b4ea" stopOpacity="0" /></linearGradient>
    </defs>
  )
}

/** A sheet of paper with a soft shadow and an optional tinted header band. */
export function Sheet({ w, h, r = 18, band, bandH = 48 }) {
  return (
    <>
      <rect x="6" y="20" width={w - 12} height={h} rx={r + 4} fill={C.navy} opacity=".05" />
      <rect x="2" y="9" width={w - 4} height={h} rx={r + 2} fill={C.navy} opacity=".05" />
      <rect width={w} height={h} rx={r} fill="#fff" stroke={C.navy} strokeOpacity=".07" />
      {band && <path d={`M${r} 0h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${bandH - r}H0V${r}A${r} ${r} 0 0 1 ${r} 0z`} fill={band} />}
    </>
  )
}

/** A line of text, as a bar. */
export const Bar = ({ x, y, w, d, h = 6, fill = C.ink, o = 0.16 }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={o} className={d === undefined ? undefined : 'mg mg-x'} style={d === undefined ? undefined : at(d, 0.6)} />
)

export function Check({ x, y, d = 0, id, tone = 'blue' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="16" height="16" rx="5" fill="#fff" stroke={C.navy} strokeOpacity=".18" />
      <g className="mg mg-pop" style={at(d, 0.5)}>
        <rect width="16" height="16" rx="5" fill={`url(#${id}-${tone})`} />
        <path d="M4.2 8.3l2.6 2.6 5-5.6" fill="none" stroke={tone === 'gold' ? C.ink : '#fff'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  )
}

/** A progress bar that fills, then a switch that turns on. */
export function Progress({ y, w, full, d, id }) {
  return (
    <>
      <rect x="22" y={y} width={w} height="8" rx="4" fill={C.sky} />
      <rect x="22" y={y} width={full} height="8" rx="4" fill={C.blue} className="mg mg-x" style={at(d, 1.6)} />
      <g transform={`translate(${w + 38} ${y - 10})`}>
        <rect width="48" height="28" rx="14" fill={C.line} />
        <g className="mg mg-rise" style={at(d + 1.3, 0.5)}>
          <rect width="48" height="28" rx="14" fill={`url(#${id}-blue)`} />
          <circle cx="34" cy="14" r="11" fill="#fff" />
          <path d="M29.5 14.2l3 3 5.6-6.2" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </>
  )
}

/** The outcome, as a gold label at the foot of the desk. */
export function Label({ w, id, children }) {
  return (
    <g className="mg mg-rise" style={at(2.7, 0.7)}>
      <rect x="4" y="10" width={w - 8} height="46" rx="23" fill="#b27c20" opacity=".16" />
      <rect width={w} height="46" rx="23" fill={`url(#${id}-gold)`} stroke="#fff" strokeOpacity=".7" />
      {children}
    </g>
  )
}
