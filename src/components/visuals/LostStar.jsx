import { useRef } from 'react'
import usePlay from '../../hooks/usePlay'
import { at } from '../illustrations/scenery'

/** Page not found: the logo's star, off its orbit and circling back. */
const orbit = (rx, ry) => `M${200 - rx} 200A${rx} ${ry} 0 1 1 ${200 + rx} 200A${rx} ${ry} 0 1 1 ${200 - rx} 200`

export default function LostStar({ className = '' }) {
  const ref = useRef(null)
  const play = usePlay(ref, 0.2)
  return (
    <div ref={ref} aria-hidden data-play={play} className={className}>
      <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" fill="none">
        <defs>
          <radialGradient id="ls-globe" cx="36%" cy="26%" r="85%"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#cfeafa" /><stop offset="1" stopColor="#58b4e4" /></radialGradient>
          <radialGradient id="ls-glow"><stop offset="0" stopColor="#ffe6a8" /><stop offset="1" stopColor="#ffe6a8" stopOpacity="0" /></radialGradient>
        </defs>
        <g transform="rotate(-18 200 200)">
          <path d={orbit(184, 62)} stroke="#16386b" strokeOpacity=".16" strokeWidth="1.6" strokeDasharray="2 8" strokeLinecap="round" />
          <path d={orbit(140, 47)} stroke="#0b74c5" strokeOpacity=".25" strokeWidth="1.6" />
        </g>
        <circle cx="200" cy="200" r="82" fill="url(#ls-globe)" stroke="#fff" strokeWidth="2" />
        <path d="M118 200a82 82 0 0 0 164 0M200 118c-46 40-46 124 0 164M200 118c46 40 46 124 0 164M129 160h142M129 240h142" stroke="#0b74c5" strokeOpacity=".22" strokeWidth="1.5" />
        <g transform="rotate(-18 200 200)">
          <path d="M16 200A184 62 0 0 0 384 200" stroke="#16386b" strokeOpacity=".28" strokeWidth="1.6" strokeDasharray="2 8" strokeLinecap="round" />
          <g className="mg-orbit" style={{ offsetPath: `path('${orbit(184, 62)}')` }}>
            <circle r="34" fill="url(#ls-glow)" className="mg mg-bob" style={at(0, 3)} />
            <path d="M0-19l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#f0c268" stroke="#fff" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  )
}
