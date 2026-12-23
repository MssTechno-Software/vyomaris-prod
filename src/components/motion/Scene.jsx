import { useEffect, useId, useRef, useState } from 'react'
import usePlay from '../../hooks/usePlay'

/**
 * Plays a small animated illustration while it is on screen. Its parts use the .mg-* classes in
 * styles/motion.css; every `every` seconds the scene fades and starts over (0 plays it once per visit).
 * With `fade={false}` only the parts marked .mg-scene fade, so the setting can stay put.
 * Decorative: whatever it shows is also said in the text beside it. Off screen, or with reduced motion,
 * it rests on the finished picture.
 * `children` may be a function: it receives an id prefix for gradients, which must be unique on the page.
 */
export default function Scene({ every = 7, amount = 0.35, fade = true, className = '', children }) {
  const ref = useRef(null)
  const play = usePlay(ref, amount)
  const [run, setRun] = useState(0)
  const id = `s${useId().replace(/\W/g, '')}`

  useEffect(() => {
    if (!play || !every) return
    const timer = setInterval(() => setRun((r) => r + 1), every * 1000)
    return () => clearInterval(timer)
  }, [play, every])

  return (
    <div ref={ref} aria-hidden data-play={play} className={className} style={every ? { '--every': `${every}s` } : undefined}>
      <div key={run} className={every && fade ? 'mg-scene h-full w-full' : 'h-full w-full'}>
        {typeof children === 'function' ? children(id) : children}
      </div>
    </div>
  )
}
