import { useTranslation } from 'react-i18next'
import Piece from './Piece'

/** Flat integration map: one platform connecting the systems a business already runs. */
const F = "'Geist Variable', system-ui, sans-serif"
const nodes = [
  { x: 30, y: 40 },
  { x: 30, y: 160 },
  { x: 30, y: 280 },
  { x: 410, y: 40 },
  { x: 410, y: 160 },
  { x: 410, y: 280 },
  { x: 220, y: 330 },
]
/** With `animated`, parts settle in sequence exactly like the home hero illustration (see Piece). */
const Seq = ({ animated, i, children }) => (animated ? <Piece i={i}>{children}</Piece> : children)

export default function SystemMap({ className = '', animated = false }) {
  const { t } = useTranslation('services')
  const labels = t('software.map.nodes', { returnObjects: true })
  const cx = 280, cy = 190
  return (
    <svg viewBox="0 0 560 400" className={className} role="img" aria-labelledby="sm-t" fontFamily={F}>
      <title id="sm-t">{t('software.map.title')}</title>
      {nodes.map((n, k) => {
        const nx = n.x + 60, ny = n.y + 20
        const midX = (nx + cx) / 2
        return <Seq key={k} animated={animated} i={1.5 + k * 0.5}><path d={`M${nx} ${ny} C ${midX} ${ny}, ${midX} ${cy}, ${cx} ${cy}`} fill="none" stroke="#d8bc8a" strokeOpacity=".55" strokeWidth="1.5" /></Seq>
      })}
      {nodes.map((n, k) => (
        <Seq key={k} animated={animated} i={1 + k * 0.5}>
        <g transform={`translate(${n.x} ${n.y})`}>
          <rect width="120" height="40" rx="10" fill="#ffffff" fillOpacity=".08" stroke="#ffffff" strokeOpacity=".28" />
          <text x="60" y="25" textAnchor="middle" fontSize="13" fill="#fff">{labels[k]}</text>
        </g>
        </Seq>
      ))}
      <Seq animated={animated} i={0}>
      <g transform={`translate(${cx - 85} ${cy - 46})`}>
        <rect width="170" height="92" rx="16" fill="#d8bc8a" />
        <text x="85" y="40" textAnchor="middle" fontSize="15" fontWeight="600" fill="#202c30">{t('software.map.platform')}</text>
        <text x="85" y="61" textAnchor="middle" fontSize="11.5" fill="#202c30" opacity=".75">{t('software.map.platformSub')}</text>
      </g>
      </Seq>
    </svg>
  )
}
