import Scene from '../motion/Scene'
import { at } from '../illustrations/scenery'

/** Contact page: your message as a paper plane, looping once on its way to us. */
const PATH = 'M10 118C80 150 150 130 170 84S132 18 104 48 150 128 236 92 330 34 372 26'

export default function MessageFlight({ className = '' }) {
  return (
    <Scene every={9} amount={0.6} className={className}>
      {(id) => (
        <svg viewBox="0 0 400 150" className="h-full w-full overflow-visible" fill="none">
          <defs>
            <linearGradient id={`${id}-trail`} x1="0" x2="1"><stop offset="0" stopColor="#38b4ea" stopOpacity="0" /><stop offset=".6" stopColor="#38b4ea" /><stop offset="1" stopColor="#f0c268" /></linearGradient>
            <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="440" height="190"><path d={PATH} stroke="#fff" strokeWidth="14" pathLength="1" strokeDasharray="1" className="mg-draw" style={{ ...at(0.3, 3.6), animationTimingFunction: 'cubic-bezier(0.45, 0, 0.35, 1)' }} /></mask>
          </defs>
          <path d={PATH} mask={`url(#${id}-m)`} stroke={`url(#${id}-trail)`} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" />
          <g className="mg-land" style={{ offsetPath: `path('${PATH}')`, '--turn': 'auto', ...at(0.3, 3.6) }}>
            <path d="M-20-17L26 0-20 17l8-17z" fill="#fff" stroke="#16386b" strokeOpacity=".16" strokeLinejoin="round" /><path d="M-20-17L26 0H-12z" fill="#bfe6f8" /><path d="M-12 0H26L-20 17z" fill="#0b74c5" /><path d="M-12 0H26L-9 7z" fill="#075b9e" />
          </g>
        </svg>
      )}
    </Scene>
  )
}
