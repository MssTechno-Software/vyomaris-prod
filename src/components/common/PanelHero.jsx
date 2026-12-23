import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import SmartImage from './SmartImage'
import MaskedHeadline from '../motion/MaskedHeadline'
import { EASE } from '../motion/InView'

/**
 * Panel hero in the home hero's language: cloud ground, display headline with a masked word reveal,
 * slate lead, primary + secondary buttons, and a rounded blue panel on the right holding a `visual`
 * or a photograph (`image`, with optional glass `overlay`), plus a glass label chip. `wide` gives the panel
 * more room (taller on phones, wider on laptops).
 * Used by the About and Industries pages only; other pages keep the standard PageHero.
 */
export default function PanelHero({ crumbs, title, intro, actions, visual, image, imageAlt, overlay, chip, wide = false, children }) {
  const { t } = useTranslation('common')
  const reduce = useReducedMotion()
  const step = (d) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: EASE } })

  return (
    <section className="relative isolate ground-cloud hero">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-48 top-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(234_245_252/0.9),transparent)]" />
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-12">
        <div className={wide ? 'lg:col-span-5' : 'lg:col-span-6'}>
          <motion.nav {...step(0)} aria-label={t('a11y.breadcrumb')}>
            <ol className="glass-soft inline-flex flex-wrap items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm text-slate">
              {crumbs.map((it, i) => (
                <li key={it.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight aria-hidden className="size-3.5 opacity-60" />}
                  {it.to ? <Link to={it.to} className="transition-colors hover:text-ink">{it.label}</Link> : <span aria-current="page" className="font-medium text-ink">{it.label}</span>}
                </li>
              ))}
            </ol>
          </motion.nav>
          <h1 className="hero-title mt-fit-lg max-w-[22ch]">
            <MaskedHeadline text={title} reduce={reduce} delay={0.08} />
          </h1>
          {intro && <motion.p {...step(0.4)} className="hero-lead mt-fit max-w-[35rem] text-slate">{intro}</motion.p>}
          {actions && <motion.div {...step(0.55)} className="mt-fit-lg flex flex-wrap gap-3 max-sm:*:w-full">{actions}</motion.div>}
          {children && <motion.div {...step(0.65)}>{children}</motion.div>}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
          className={`relative ${wide ? 'lg:col-span-7' : 'lg:col-span-6'}`}
        >
          <div className={`relative isolate ${wide ? 'aspect-[4/5] sm:aspect-[15/14]' : 'aspect-[15/14]'} card-sky overflow-hidden rounded-[2rem] md:aspect-auto md:h-[clamp(24rem,calc(100svh-42rem),40rem)] lg:h-[clamp(25rem,calc(100svh-9rem),40rem)]`}>
            {image && (
              <motion.div className="absolute inset-0" initial={reduce ? false : { scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.8, delay: 0.25, ease: EASE }}>
                <SmartImage image={image} alt={imageAlt} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" />
              </motion.div>
            )}
            {image && <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/45 via-transparent to-transparent" />}
            {visual && <div className="absolute inset-0">{visual}</div>}
            {chip && (
              <motion.p {...step(0.6)} className="glass absolute left-4 top-4 z-10 flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-3.5 text-[0.8rem] font-medium text-ink sm:left-5 sm:top-5">
                <span aria-hidden className="grid size-6 place-items-center rounded-full bg-gold"><span className="size-1.5 rounded-full bg-ink" /></span>
                {chip}
              </motion.p>
            )}
            {overlay}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
