import { Fragment } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Breadcrumbs from './Breadcrumbs'

const EASE = [0.16, 1, 0.3, 1]

/** Headline revealed word by word from behind a mask (same motion as the home hero). */
function MaskedHeadline({ text, reduce, delay = 0 }) {
  if (reduce) return text
  const words = text.split(' ')
  // The space sits between the masks: inside an inline-block it would collapse and join the words.
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
        <motion.span
          className="inline-block"
          initial={{ y: '108%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.95, delay: delay + i * 0.05, ease: EASE }}
        >
          {w}
        </motion.span>
      </span>
      {i < words.length - 1 && ' '}
    </Fragment>
  ))
}

/**
 * Opt-in (animated) version of the hero below: identical markup and styling, with the home hero's
 * entrance motion: masked headline, copy and buttons rising in sequence, and the visual settling in.
 */
function AnimatedPageHero({ crumbs, label, title, intro, actions, visual, t, children }) {
  const reduce = useReducedMotion()
  const step = (d) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: EASE } })
  return (
    <section className={`${t.bg} ${t.dark ? 'on-dark' : ''} pt-32 pb-20 md:pt-40 md:pb-28`}>
      <div className="container-x">
        {crumbs && <motion.div {...step(0)}><Breadcrumbs items={crumbs} dark={t.dark} /></motion.div>}
        <div className={`mt-10 grid gap-14 ${visual ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
          <div className={visual ? 'lg:col-span-6' : 'max-w-4xl'}>
            {label && <motion.p {...step(0.05)} className={`font-medium ${t.dark ? 'text-champagne' : 'text-gold-ink'}`}>{label}</motion.p>}
            <h1 className="text-h1 mt-4"><MaskedHeadline text={title} reduce={reduce} delay={0.05} /></h1>
            {intro && <motion.p {...step(0.4)} className={`text-lead measure mt-7 ${t.dark ? 'text-white/80' : 'text-slate'}`}>{intro}</motion.p>}
            {actions && <motion.div {...step(0.55)} className="mt-10 flex flex-wrap gap-3">{actions}</motion.div>}
          </div>
          {visual && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
              className="lg:col-span-6"
            >
              {visual}
            </motion.div>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}

const tones = {
  ivory: { bg: 'bg-ivory', dark: false },
  sage: { bg: 'bg-sage', dark: false },
  sand: { bg: 'bg-sand', dark: false },
  paper: { bg: 'bg-paper', dark: false },
  forest: { bg: 'bg-forest', dark: true },
  navy: { bg: 'bg-navy', dark: true },
  teal: { bg: 'bg-teal', dark: true },
}

/**
 * Inner-page hero. Each page picks its own background tone and visual,
 * so pages share one system without looking identical.
 * `animated` (opt-in) adds the home hero's entrance motion without changing the layout.
 */
export default function PageHero({ crumbs, label, title, intro, actions, visual, tone = 'ivory', animated = false, children }) {
  const t = tones[tone] ?? tones.ivory
  if (animated) return <AnimatedPageHero {...{ crumbs, label, title, intro, actions, visual, t }}>{children}</AnimatedPageHero>
  return (
    <section className={`${t.bg} ${t.dark ? 'on-dark' : ''} pt-32 pb-20 md:pt-40 md:pb-28`}>
      <div className="container-x">
        {crumbs && <Breadcrumbs items={crumbs} dark={t.dark} />}
        <div className={`mt-10 grid gap-14 ${visual ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
          <div className={visual ? 'lg:col-span-6' : 'max-w-4xl'}>
            {label && <p className={`font-medium ${t.dark ? 'text-champagne' : 'text-gold-ink'}`}>{label}</p>}
            <h1 className="text-h1 mt-4">{title}</h1>
            {intro && <p className={`text-lead measure mt-7 ${t.dark ? 'text-white/80' : 'text-slate'}`}>{intro}</p>}
            {actions && <div className="mt-10 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {visual && <div className="lg:col-span-6">{visual}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}
