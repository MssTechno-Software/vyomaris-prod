import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import usePlay from '../../hooks/usePlay'
import { at } from '../illustrations/scenery'

/**
 * SR&ED research cycle: the steps of a systematic investigation, as frosted pills around a gold core.
 * While on screen, light runs round the ring in the direction of the cycle and each step glows as it passes.
 */
const R = 150
const ROUND = 12 // seconds for one lap

export default function ResearchLoop({ className = '' }) {
  const { t } = useTranslation('services')
  const ref = useRef(null)
  const play = usePlay(ref)
  const nodes = t('sred.loop.nodes', { returnObjects: true })
  const center = t('sred.loop.center', { returnObjects: true })
  const pos = nodes.map((_, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180)
    return [Math.cos(a) * R, Math.sin(a) * R]
  })
  // Arrowed arcs between neighbouring steps show the direction of the cycle.
  const arcs = pos.map(([x1, y1], i) => {
    const [x2, y2] = pos[(i + 1) % pos.length]
    return `M${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2}`
  })
  const ring = `M0 ${-R}A${R} ${R} 0 1 1 0 ${R}A${R} ${R} 0 1 1 0 ${-R}`
  return (
    <figure ref={ref} data-play={play} className={className}>
      <svg viewBox="-235 -215 470 430" className="w-full" role="img" aria-labelledby="rl-title rl-desc" fontFamily="'Geist Variable', system-ui, sans-serif">
        <title id="rl-title">{t('sred.loop.title')}</title>
        <desc id="rl-desc">{t('sred.loop.desc')}</desc>
        <defs>
          <marker id="rl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#38b4ea" />
          </marker>
          <radialGradient id="rl-core" cx="36%" cy="22%" r="90%">
            <stop offset="0" stopColor="#fff6dc" />
            <stop offset=".55" stopColor="#f5cf82" />
            <stop offset="1" stopColor="#e6ae49" />
          </radialGradient>
          <radialGradient id="rl-glow"><stop offset="0" stopColor="#ffe9b3" /><stop offset="1" stopColor="#ffe9b3" stopOpacity="0" /></radialGradient>
        </defs>
        {arcs.map((d, i) => <path key={i} d={d} fill="none" stroke="#38b4ea" strokeOpacity=".8" strokeWidth="1.6" markerEnd="url(#rl-arrow)" pathLength="100" strokeDasharray="0 18 64 18" />)}
        {play && [[0.14, 2.5, 0.35], [0.07, 4, 0.75], [0.012, 7, 1]].map(([len, w, o]) => (
          // Three strokes ending at the same point: a tail that narrows
          <g key={w} transform={`rotate(${-len * 360})`}>
            <path d={ring} fill="none" stroke="#eeb64e" strokeOpacity={o} strokeWidth={w} strokeLinecap="round" pathLength="1" strokeDasharray={`${len} ${1 - len}`} className="mg-dash" style={{ '--t': `${ROUND}s` }} />
          </g>
        ))}
        <circle r="112" fill="#fff" fillOpacity=".5" />
        <circle r="80" fill="none" stroke="#e6ae49" strokeWidth="2" className="mg mg-ripple" style={at(0, 4)} />
        <circle r="80" fill="none" stroke="#38b4ea" strokeWidth="1.5" className="mg mg-ripple" style={at(2, 4)} />
        <circle r="80" cy="8" fill="#b27c20" fillOpacity=".12" />
        <circle r="80" fill="url(#rl-core)" stroke="#fff" strokeWidth="1.5" />
        <text textAnchor="middle" y="-5" fill="#11264a" fontSize="15" fontWeight="600">{center[0]}</text>
        <text textAnchor="middle" y="15" fill="#11264a" fontSize="15" fontWeight="600">{center[1]}</text>
        {pos.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse rx="96" ry="58" fill="url(#rl-glow)" className="mg-halo" style={at((i * ROUND) / nodes.length - 0.6, ROUND)} />
            <rect x="-62" y="-15" width="124" height="42" rx="21" fill="#16386b" fillOpacity=".07" />
            <rect x="-62" y="-21" width="124" height="42" rx="21" fill="#fff" stroke="#16386b" strokeOpacity=".1" />
            <rect x="-62" y="-21" width="124" height="42" rx="21" fill="#fff8e6" stroke="#e6ae49" strokeWidth="2" className="mg-halo" style={at((i * ROUND) / nodes.length - 0.6, ROUND)} />
            <text textAnchor="middle" y="5" fontSize="13.5" fill="#11264a" fontWeight="600">{nodes[i]}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}
