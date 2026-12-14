import { createContext, useContext, useState } from 'react'
import { motion } from 'motion/react'

/**
 * Scroll-entrance primitives shared by the home page.
 * Transform + opacity only (no layout work). Each element animates once.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user"> in RootLayout:
 * transforms are dropped and only a gentle opacity fade remains.
 */
export const EASE = [0.16, 1, 0.3, 1]
const VIEWPORT = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' }

export function FadeUp({ as = 'div', delay = 0, y = 28, duration = 0.9, className, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

/*
 * Whether a <Stagger> has already played its reveal. Items that mount afterwards (new keys after a
 * language switch, data that arrives late, filtered lists) would otherwise wait in their hidden
 * state for a reveal that never replays; with this they render already shown.
 */
const RevealedContext = createContext(false)

/** Parent that reveals its <StaggerItem> children one after another. */
export function Stagger({ as = 'div', stagger = 0.09, delay = 0, amount = 0.15, className, children, onViewportEnter, ...rest }) {
  const Tag = motion[as]
  const [revealed, setRevealed] = useState(false)
  return (
    <RevealedContext.Provider value={revealed}>
      <Tag
        initial="hidden"
        whileInView="show"
        viewport={{ ...VIEWPORT, amount }}
        variants={container(stagger, delay)}
        onViewportEnter={(e) => { setRevealed(true); onViewportEnter?.(e) }}
        className={className}
        {...rest}
      >
        {children}
      </Tag>
    </RevealedContext.Provider>
  )
}

export const itemVariants = (y = 24) => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
})

export function StaggerItem({ as = 'div', y = 24, className, children, ...rest }) {
  const Tag = motion[as]
  // Decided once, at mount: items present before the reveal keep the staggered entrance; items that
  // mount after it (e.g. new keys after a language switch) start, and stay, in the shown state.
  const [mountedLate] = useState(useContext(RevealedContext))
  const late = mountedLate ? { initial: false, animate: 'show' } : null
  return (
    <Tag variants={itemVariants(y)} {...late} className={className} {...rest}>
      {children}
    </Tag>
  )
}
