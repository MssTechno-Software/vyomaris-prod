import { useEffect, useState } from 'react'
import { pageRevealed } from '../lib/preloader'

/** False while the brand loader still covers the page, then true. */
export default function useRevealed() {
  const [revealed, setRevealed] = useState(() => !document.querySelector('#vy-preloader:not(.is-done)'))
  useEffect(() => {
    if (revealed) return
    let live = true
    pageRevealed().then(() => live && setRevealed(true))
    return () => { live = false }
  }, [revealed])
  return revealed
}
