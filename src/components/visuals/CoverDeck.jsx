import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import usePlay from '../../hooks/usePlay'
import ArticleArt from '../illustrations/ArticleArt'

/** Insights hero: the article covers as a deck that shuffles itself, one cover for each subject. */
const slots = [
  { x: '0%', y: '0%', rotate: -2, scale: 1 },
  { x: '9%', y: '-8%', rotate: 3, scale: 0.94 },
  { x: '17%', y: '-15%', rotate: 7.5, scale: 0.88 },
  { x: '23%', y: '-20%', rotate: 11, scale: 0.82 },
]
const last = slots.length - 1

export default function CoverDeck({ categories, className = '' }) {
  const ref = useRef(null)
  const play = usePlay(ref, 0.3)
  const [front, setFront] = useState(0)
  const n = Math.min(categories.length, slots.length)

  useEffect(() => {
    if (!play) return
    const timer = setInterval(() => setFront((f) => f + 1), 3200)
    return () => clearInterval(timer)
  }, [play])

  return (
    <div ref={ref} aria-hidden className={`relative ${className}`}>
      <div className="absolute inset-[-12%] -z-10 bg-[radial-gradient(closest-side,rgb(240_194_104/0.35),transparent)]" />
      <div className="relative mt-[13%] mr-[20%] aspect-[16/11.6]">
        {categories.slice(0, n).map((category, i) => {
          const place = (((i - front) % n) + n) % n
          const slot = slots[place]
          // The card leaving the front lifts off to the side, then slips in behind the others
          const leaving = front > 0 && place === n - 1
          const to = slots[Math.min(place, last)]
          return (
            <motion.div
              key={category}
              className="absolute inset-0 rounded-[1.75rem] bg-white p-[3%] shadow-[0_0_0_1px_rgb(22_56_107/0.05),0_30px_60px_-32px_rgb(22_56_107/0.5)]"
              initial={false}
              animate={leaving
                ? { x: [null, '-34%', to.x], y: [null, '-10%', to.y], rotate: [null, -13, to.rotate], scale: [null, 0.97, to.scale], zIndex: [5, 5, 0] }
                : { ...slot, zIndex: n - place }}
              transition={leaving
                ? { duration: 1.25, times: [0, 0.45, 1], ease: 'easeInOut', zIndex: { duration: 1.25, times: [0, 0.48, 0.5], ease: 'linear' } }
                : { duration: 0.9, delay: front > 0 ? 0.35 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.25rem]"><ArticleArt category={category} /></div>
              <div className="grid gap-2 px-[4%] pt-[5.5%]">
                <span className="block h-2.5 w-3/4 rounded-full bg-navy/20" />
                <span className="block h-2 w-1/2 rounded-full bg-navy/10" />
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
