import { motion } from 'motion/react'

/**
 * One artefact in a hero illustration. Wraps an SVG group so it can settle into place
 * (fade + short rise) in sequence. Motion's transform goes on this outer <g>, the
 * artefact's own translate/rotate stays on the inner <g>, so the two never conflict.
 */
export default function Piece({ i = 0, animated = true, transform, children }) {
  const inner = <g transform={transform}>{children}</g>
  if (!animated) return inner
  return (
    <motion.g
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      {inner}
    </motion.g>
  )
}
