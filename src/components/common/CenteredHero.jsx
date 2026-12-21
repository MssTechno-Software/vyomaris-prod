import { motion, useReducedMotion } from 'motion/react'
import Breadcrumbs from './Breadcrumbs'
import MaskedHeadline from '../motion/MaskedHeadline'
import { EASE } from '../motion/InView'

/**
 * Bright, centred page hero: breadcrumbs, a glass label, a masked headline, intro and actions, then
 * a full-width subject visual below. Used by Corporate Finance Advisory and Knowledge Lab; each page
 * supplies its own visual and light tint (`glows`), so they share a system without looking alike.
 * `split` switches to a left-aligned text column (45%) with the visual on the right (55%) from lg up;
 * below lg the visual stacks under the text.
 */
export default function CenteredHero({ crumbs, label, icon: Icon, title, intro, actions, note, glows = ['rgb(216 188 138 / 0.40)', 'rgb(57 125 104 / 0.18)'], split = false, children }) {
  const reduce = useReducedMotion()
  const step = (d) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: EASE } })
  const pill = 'glass-soft inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-[0.92rem] font-medium text-gold-ink'
  const labelInner = (
    <>
      {Icon && <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-champagne"><Icon aria-hidden className="size-3.5" strokeWidth={2} /></span>}
      {label}
    </>
  )
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--color-ivory)_0%,#fbf9f4_55%,var(--color-paper)_100%)] pb-20 pt-32 md:pb-28 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[12%] -top-[12%] h-[42rem] w-[48rem] animate-[drift_22s_ease-in-out_infinite]" style={{ background: `radial-gradient(closest-side, ${glows[0]}, transparent)` }} />
        <div className="absolute -right-[14%] top-[18%] h-[44rem] w-[50rem] animate-[drift_26s_ease-in-out_infinite_reverse]" style={{ background: `radial-gradient(closest-side, ${glows[1]}, transparent)` }} />
        {/* Fine grid, fading out: structure without weight */}
        <div className="absolute inset-x-0 top-0 h-[38rem] bg-[linear-gradient(to_right,rgb(32_44_48/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(32_44_48/0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>
      <div className="container-x">
        {split ? (
          <div className="grid items-center gap-12 md:gap-14 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-10 xl:gap-14">
            <div className="flex flex-col items-start text-left">
              <motion.div {...step(0)}><Breadcrumbs items={crumbs} /></motion.div>
              {label && <motion.p {...step(0.05)} className={`${pill} mt-7`}>{labelInner}</motion.p>}
              {/* Display face at a column-sized scale: the full-width display size would run to five lines here */}
              <h1 className="mt-6 max-w-[34rem] font-[family-name:var(--font-display)] text-[clamp(2.25rem,1.2rem+2.1vw,3.3rem)] font-[460] leading-[1.06] tracking-[-0.022em] text-balance">
                <MaskedHeadline text={title} reduce={reduce} delay={0.08} />
              </h1>
              {intro && <motion.p {...step(0.4)} className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-slate md:text-[1.125rem]">{intro}</motion.p>}
              {actions && <motion.div {...step(0.55)} className="mt-9 flex flex-wrap gap-3">{actions}</motion.div>}
              {note && <motion.div {...step(0.65)} className="mt-7">{note}</motion.div>}
            </div>
            {children && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
                className="mx-auto w-full max-w-2xl lg:max-w-none"
              >
                {children}
              </motion.div>
            )}
          </div>
        ) : (
          <>
            <motion.div {...step(0)} className="flex justify-center [&_ol]:justify-center"><Breadcrumbs items={crumbs} /></motion.div>
            <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center text-center">
              {label && <motion.p {...step(0.05)} className={pill}>{labelInner}</motion.p>}
              <h1 className="text-display mt-7"><MaskedHeadline text={title} reduce={reduce} delay={0.08} /></h1>
              {intro && <motion.p {...step(0.4)} className="text-lead mt-7 max-w-3xl text-slate">{intro}</motion.p>}
              {actions && <motion.div {...step(0.55)} className="mt-10 flex flex-wrap justify-center gap-3">{actions}</motion.div>}
              {note && <motion.div {...step(0.65)} className="mt-8">{note}</motion.div>}
            </div>
            {children && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
                className="mx-auto mt-16 max-w-6xl md:mt-20"
              >
                {children}
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
