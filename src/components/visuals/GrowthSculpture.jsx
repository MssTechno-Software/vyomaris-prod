import { useEffect, useId, useState } from 'react'
import { animate, motion, useReducedMotion } from 'motion/react'
import { EASE } from '../motion/InView'

/**
 * Corporate Finance hero visual: an abstract "growth sculpture". Liquid-glass columns rise in steps
 * on a reflective ivory plinth, each partly filled with VYOMARIS green (capital put to work), while a
 * champagne curve sweeps up through them to a glass sphere (the value created). No labels, numbers or
 * data: it is decoration, so it is hidden from assistive technology. Motion is slow and settles; with
 * reduced motion the sculpture is drawn in its final state.
 */

const BASE = 390 // ground line of the columns
const W = 74 // front-face width
const DX = 30 // depth offset of the side/top faces
const DY = -18
const COLS = [
  { x: 212, h: 72, fill: 0.45 },
  { x: 330, h: 118, fill: 0.5 },
  { x: 448, h: 170, fill: 0.55 },
  { x: 566, h: 228, fill: 0.6 },
  { x: 684, h: 292, fill: 0.66 },
]
const CURVE = 'M110 410 C 290 404, 420 330, 520 252 S 712 92, 840 66'

const prism = (x, top, bottom) => ({
  front: [x, top, W, bottom - top],
  side: `${x + W},${top} ${x + W + DX},${top + DY} ${x + W + DX},${bottom + DY} ${x + W},${bottom}`,
  top: `${x},${top} ${x + DX},${top + DY} ${x + W + DX},${top + DY} ${x + W},${top}`,
})

// Each column grows over its own slice of one shared timeline (0 → 1), left to right.
const MIN_H = 10
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const grown = (col, i, p) => {
  const t = Math.min(1, Math.max(0, (p - 0.04 - i * 0.1) / 0.5))
  return MIN_H + (col.h - MIN_H) * easeOut(t)
}

function Column({ col, h, i, ids, reflection = false }) {
  const top = BASE - h
  const shell = prism(col.x, top, BASE)
  const lh = Math.max(2, Math.round(h * col.fill))
  const liquid = prism(col.x, BASE - lh, BASE)
  const last = i === COLS.length - 1

  return (
    <g>
      {/* Contact shadow */}
      {!reflection && <ellipse cx={col.x + (W + DX) / 2} cy={BASE + 2} rx={(W + DX) / 1.6} ry={7} fill="#174b43" opacity="0.10" filter={`url(#${ids.soft})`} />}
      {/* Glass shell, back faces first */}
      <polygon points={shell.side} fill={`url(#${ids.side})`} />
      {/* Liquid capital, rising with the column */}
      <rect x={liquid.front[0]} y={liquid.front[1]} width={liquid.front[2]} height={liquid.front[3]} fill={`url(#${ids.liquid})`} />
      <polygon points={liquid.side} fill="#10372f" opacity="0.55" />
      <polygon points={liquid.top} fill={`url(#${ids.meniscus})`} opacity="0.9" />
      <line x1={col.x} y1={BASE - lh} x2={col.x + W} y2={BASE - lh} stroke="#d8bc8a" strokeWidth="1.2" opacity="0.9" />
      <rect x={shell.front[0]} y={shell.front[1]} width={shell.front[2]} height={shell.front[3]} fill={`url(#${ids.front})`} stroke="#ffffff" strokeOpacity="0.85" strokeWidth="0.9" />
      <polygon points={shell.top} fill={last ? `url(#${ids.topGold})` : `url(#${ids.top})`} stroke="#ffffff" strokeOpacity="0.9" strokeWidth="0.9" />
      {/* Edge highlights: what makes it read as glass */}
      {h > 24 && <line x1={col.x + 6} y1={top + 8} x2={col.x + 6} y2={BASE - 6} stroke={`url(#${ids.edge})`} strokeWidth="2" strokeLinecap="round" />}
      <line x1={col.x + W} y1={top} x2={col.x + W} y2={BASE} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="0.8" />
    </g>
  )
}

export default function GrowthSculpture({ className = '' }) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const ids = Object.fromEntries(
    ['front', 'side', 'top', 'topGold', 'liquid', 'meniscus', 'edge', 'plinth', 'halo', 'curve', 'sphere', 'sphereHi', 'soft', 'glow', 'fade', 'reflMask', 'sheenClip', 'sheen'].map((k) => [k, `${k}-${uid}`])
  )
  // Timeline progress: columns grow first (~0.2–2.8s), then the curve draws and the sphere appears.
  const [p, setP] = useState(reduce ? 1 : 0)
  useEffect(() => {
    if (reduce) { setP(1); return undefined }
    const controls = animate(0, 1, { duration: 2.8, delay: 0.5, ease: 'linear', onUpdate: setP })
    return () => controls.stop()
  }, [reduce])
  const heights = COLS.map((c, i) => grown(c, i, p))

  return (
    <div aria-hidden className={`pointer-events-none relative mx-auto w-full select-none ${className}`}>
      <motion.svg
        viewBox="95 20 840 450"
        className="block h-auto w-full overflow-visible"
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={reduce ? undefined : { duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id={ids.front} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.62" />
            <stop offset="0.5" stopColor="#f4f7f3" stopOpacity="0.22" />
            <stop offset="1" stopColor="#e6eee8" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id={ids.side} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c9d9d0" stopOpacity="0.62" />
            <stop offset="1" stopColor="#9fbdb1" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id={ids.top} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#eef3ef" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={ids.topGold} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fbf4e6" />
            <stop offset="1" stopColor="#e7d3ac" />
          </linearGradient>
          <linearGradient id={ids.liquid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4f9a80" stopOpacity="0.78" />
            <stop offset="0.6" stopColor="#2f6b58" stopOpacity="0.86" />
            <stop offset="1" stopColor="#174b43" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={ids.meniscus} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5a9a84" />
            <stop offset="1" stopColor="#2f6b58" />
          </linearGradient>
          <linearGradient id={ids.edge} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={ids.plinth} cx="0.5" cy="0.35" r="0.6">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#f8f5ed" />
            <stop offset="1" stopColor="#efe7d9" />
          </radialGradient>
          <radialGradient id={ids.halo}>
            <stop offset="0" stopColor="#d8bc8a" stopOpacity="0.42" />
            <stop offset="0.6" stopColor="#f1e6d1" stopOpacity="0.18" />
            <stop offset="1" stopColor="#f8f5ed" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={ids.curve} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#d8bc8a" stopOpacity="0" />
            <stop offset="0.35" stopColor="#d8bc8a" />
            <stop offset="1" stopColor="#7a5a28" />
          </linearGradient>
          <radialGradient id={ids.sphere} cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#f6ecd8" />
            <stop offset="1" stopColor="#c9a76c" />
          </radialGradient>
          <radialGradient id={ids.sphereHi} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={ids.sheen} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={ids.fade} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <mask id={ids.reflMask} maskUnits="userSpaceOnUse" x="0" y={BASE} width="1000" height="140">
            <rect x="0" y={BASE} width="1000" height="140" fill={`url(#${ids.fade})`} />
          </mask>
          <clipPath id={ids.sheenClip}>
            {COLS.map((c, i) => <rect key={c.x} x={c.x} y={BASE - heights[i]} width={W} height={heights[i]} />)}
          </clipPath>
          <filter id={ids.soft} x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="6" /></filter>
          <filter id={ids.glow} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>

        {/* Warm light behind the tallest columns */}
        <ellipse cx="610" cy="230" rx="330" ry="230" fill={`url(#${ids.halo})`} />
        {/* A thin glass arc: horizon of the plan */}
        <motion.path
          d="M190 390 A 340 300 0 0 1 870 390"
          fill="none" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.9"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, delay: 0.3, ease: EASE }}
        />
        <path d="M250 390 A 280 236 0 0 1 810 390" fill="none" stroke="#d8bc8a" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 7" />

        {/* Plinth: reflective ivory disc with a soft cast shadow */}
        <ellipse cx="515" cy="410" rx="410" ry="50" fill="#174b43" opacity="0.07" filter={`url(#${ids.soft})`} />
        <ellipse cx="515" cy="396" rx="400" ry="46" fill={`url(#${ids.plinth})`} stroke="#ffffff" strokeWidth="1.2" />
        <ellipse cx="515" cy="396" rx="372" ry="38" fill="none" stroke="#d8bc8a" strokeOpacity="0.28" strokeWidth="0.8" />

        {/* Reflection of the columns in the plinth */}
        <g mask={`url(#${ids.reflMask})`}>
          <g transform={`translate(0 ${BASE * 2}) scale(1 -1)`} opacity="0.55">
            {COLS.map((c, i) => <Column key={c.x} col={c} h={heights[i]} i={i} ids={ids} reflection />)}
          </g>
        </g>

        {/* Columns */}
        {COLS.map((c, i) => <Column key={c.x} col={c} h={heights[i]} i={i} ids={ids} />)}

        {/* Slow light sweep across the glass */}
        {!reduce && (
          <g clipPath={`url(#${ids.sheenClip})`}>
            <g transform="skewX(-18)">
              <motion.rect
                y="60" width="120" height="340" fill={`url(#${ids.sheen})`}
                initial={{ x: 40 }}
                animate={{ x: [40, 1060] }}
                transition={{ duration: 3.2, delay: 4.6, repeat: Infinity, repeatDelay: 6.5, ease: 'easeInOut' }}
              />
            </g>
          </g>
        )}

        {/* Ascending curve: glow, then the line itself */}
        <motion.path
          d={CURVE} fill="none" stroke="#d8bc8a" strokeWidth="9" strokeLinecap="round" opacity="0.28" filter={`url(#${ids.glow})`}
          initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.9, delay: 2.2, ease: EASE }}
        />
        <motion.path
          d={CURVE} fill="none" stroke={`url(#${ids.curve})`} strokeWidth="2.6" strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.9, delay: 2.2, ease: EASE }}
        />

        {/* Glass sphere: value realised */}
        <motion.g
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 3.8, ease: EASE }}
          style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}
        >
          <motion.g animate={reduce ? undefined : { y: [0, -7, 0] }} transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 4 }}>
            <circle cx="840" cy="66" r="34" fill="#d8bc8a" opacity="0.22" filter={`url(#${ids.glow})`} />
            <circle cx="840" cy="66" r="21" fill={`url(#${ids.sphere})`} stroke="#ffffff" strokeWidth="1.2" />
            <ellipse cx="833" cy="58" rx="8" ry="5" fill={`url(#${ids.sphereHi})`} />
            <ellipse cx="840" cy="66" rx="34" ry="9" fill="none" stroke="#7a5a28" strokeOpacity="0.35" strokeWidth="0.9" transform="rotate(-14 840 66)" />
          </motion.g>
        </motion.g>
      </motion.svg>
    </div>
  )
}
