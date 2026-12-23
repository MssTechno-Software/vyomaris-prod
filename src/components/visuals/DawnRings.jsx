import { useRef } from 'react'
import usePlay from '../../hooks/usePlay'

/** Closing band: rings of first light widening slowly from a low sun, behind the copy. */
export default function DawnRings() {
  const ref = useRef(null)
  const play = usePlay(ref, 0.2)
  return (
    <div ref={ref} aria-hidden data-play={play} className="dawn pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {[0, 1, 2, 3].map((i) => <span key={i} className="dawn-ring" style={{ '--i': i }} />)}
      <span className="dawn-sun" />
    </div>
  )
}
