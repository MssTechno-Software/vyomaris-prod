import { useRef } from 'react'
import { ClipboardList, Gauge, MessagesSquare, Route, FileCheck2, Sprout } from 'lucide-react'
import usePlay from '../../hooks/usePlay'
import { at } from '../illustrations/scenery'

/**
 * Process page hero: the six steps as stops on one rising road. The road is drawn first, each stop opens as
 * it arrives, then the stops light in turn. Icons match the steps in order; the copy below names them.
 */
const ROAD = 'M40 372C150 396 190 330 130 280S70 190 190 190 330 270 410 226 350 110 430 78 520 60 556 40'
const STOPS = [
  { x: 66, y: 374, icon: MessagesSquare, tone: '' },
  { x: 134, y: 285, icon: ClipboardList, tone: 'tile-gold' },
  { x: 176, y: 191, icon: Gauge, tone: 'tile-navy' },
  { x: 322, y: 243, icon: Route, tone: '' },
  { x: 398, y: 142, icon: FileCheck2, tone: 'tile-navy' },
  { x: 540, y: 47, icon: Sprout, tone: 'tile-gold' },
]
const ROUND = 9

export default function JourneyPath({ className = '' }) {
  const ref = useRef(null)
  const play = usePlay(ref, 0.2)
  return (
    <div ref={ref} aria-hidden data-play={play} className={`relative aspect-[600/420] ${className}`} style={{ '--ratio': 600 / 420 }}>
      <svg viewBox="0 0 600 420" className="absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round">
        <defs><linearGradient id="jp-road" gradientUnits="userSpaceOnUse" x1="40" y1="400" x2="560" y2="40"><stop offset="0" stopColor="#38b4ea" /><stop offset=".45" stopColor="#0b74c5" /><stop offset="1" stopColor="#f0c268" /></linearGradient></defs>
        <path d={ROAD} transform="translate(0 14)" stroke="#16386b" strokeOpacity=".07" strokeWidth="34" />
        <path d={ROAD} stroke="#fff" strokeWidth="32" />
        <path d={ROAD} stroke="#16386b" strokeOpacity=".1" strokeWidth="5" />
        <path d={ROAD} stroke="url(#jp-road)" strokeWidth="5" pathLength="1" strokeDasharray="1" className="mg-draw" style={at(0.5, 4.2)} />
      </svg>
      {STOPS.map(({ x, y, icon: Icon, tone }, i) => (
        <span key={i} className="absolute grid aspect-square w-[12%] -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: `${x / 6}%`, top: `${y / 4.2}%` }}>
          <span className="mg-halo absolute -inset-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(255_226_158/0.95),transparent)]" style={at(4.6 + (i * ROUND) / 6, ROUND)} />
          <span className="mg-pop grid h-full w-full place-items-center" style={at(0.5 + i * 0.42, 0.8)}>
            <span className={`tile h-full w-full ring-4 ring-white ${tone}`}><Icon strokeWidth={1.6} className="size-[52%]" /></span>
          </span>
        </span>
      ))}
    </div>
  )
}
