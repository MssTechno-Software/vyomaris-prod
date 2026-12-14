import { useTranslation } from 'react-i18next'
/** SR&ED research cycle: the steps of a systematic investigation. Flat diagram for dark backgrounds. */

export default function ResearchLoop({ className = '' }) {
  const { t } = useTranslation('services')
  const nodes = t('sred.loop.nodes', { returnObjects: true })
  const center = t('sred.loop.center', { returnObjects: true })
  const R = 150
  const pos = nodes.map((_, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180)
    return [Math.cos(a) * R, Math.sin(a) * R]
  })
  // Arrowed arcs between neighbouring steps show the direction of the cycle.
  const arcs = pos.map(([x1, y1], i) => {
    const [x2, y2] = pos[(i + 1) % pos.length]
    return `M${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2}`
  })
  return (
    <figure className={className}>
      <svg viewBox="-235 -215 470 430" className="w-full" role="img" aria-labelledby="rl-title rl-desc" fontFamily="'Geist Variable', system-ui, sans-serif">
        <title id="rl-title">{t('sred.loop.title')}</title>
        <desc id="rl-desc">{t('sred.loop.desc')}</desc>
        <defs>
          <marker id="rl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#d8bc8a" />
          </marker>
        </defs>
        {arcs.map((d, i) => <path key={i} d={d} fill="none" stroke="#d8bc8a" strokeOpacity=".7" strokeWidth="1.6" markerEnd="url(#rl-arrow)" pathLength="100" strokeDasharray="0 18 64 18" />)}
        <circle r="80" fill="#d8bc8a" />
        <text textAnchor="middle" y="-5" fill="#202c30" fontSize="15" fontWeight="600">{center[0]}</text>
        <text textAnchor="middle" y="15" fill="#202c30" fontSize="15" fontWeight="600">{center[1]}</text>
        {pos.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="-60" y="-20" width="120" height="40" rx="20" fill="#10372f" stroke="#ffffff" strokeOpacity=".3" />
            <text textAnchor="middle" y="5" fontSize="13.5" fill="#fff" fontWeight="500">{nodes[i]}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}
