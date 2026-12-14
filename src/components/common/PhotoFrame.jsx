import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import SmartImage from './SmartImage'
import { EASE } from '../motion/InView'

/**
 * Photograph with an image reveal: the frame rises in while the photo settles from a slight zoom.
 * Optional slow parallax, hover zoom (inside a `group`), and overlay children (e.g. a glass caption).
 * Images come from src/data/media.js so they can be swapped without touching layouts.
 */
export default function PhotoFrame({ image, alt, className = 'aspect-[4/3]', rounded = 'rounded-[1.75rem]', sizes = '(min-width: 1024px) 50vw, 100vw', priority = false, parallax = false, tint = '', decorative = false, children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ['-6%', '6%'] : ['0%', '0%'])
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE }}
      className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden ${rounded} ${className}`}
    >
      <motion.div style={{ y }} className={`absolute inset-x-0 ${parallax ? '-inset-y-[8%]' : 'inset-y-0'}`}>
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          <SmartImage image={image} alt={alt} decorative={decorative} sizes={sizes} priority={priority} className="h-full w-full" imgClassName="group-hover:scale-[1.04]" />
        </motion.div>
      </motion.div>
      {tint && <div aria-hidden className={`pointer-events-none absolute inset-0 ${tint}`} />}
      {children}
    </motion.div>
  )
}
