import { useInView, useReducedMotion } from 'motion/react'

/** True while the element is on screen and motion is welcome: the value for a scene's data-play. */
export default function usePlay(ref, amount = 0.35) {
  const reduce = useReducedMotion()
  const seen = useInView(ref, { amount })
  return seen && !reduce
}
