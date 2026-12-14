import { motion } from 'motion/react'
import { EASE } from './InView'

/** Headline revealed word by word from behind a mask. */
export default function MaskedHeadline({ text, reduce, delay = 0 }) {
  if (reduce) return text
  const words = text.split(' ')
  return words.map((w, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: '108%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.95, delay: delay + i * 0.05, ease: EASE }}
      >
        {w}
      </motion.span>
      {i < words.length - 1 && ' '}
    </span>
  ))
}
