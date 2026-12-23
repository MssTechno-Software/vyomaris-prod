import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import CalcGlyph from '../../visuals/CalcGlyph'
import { Stagger, StaggerItem } from '../../motion/InView'
import { EASE } from './shared'

/** Three steps on one connected track: the line draws itself, then light keeps running along it. */
export default function HowItWorks() {
  const { t } = useTranslation('calculator')
  const reduce = useReducedMotion()
  const steps = t('how.steps', { returnObjects: true })
  const draw = (axis) => ({
    initial: reduce ? false : { [axis]: 0 },
    whileInView: { [axis]: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 1.6, delay: 0.2, ease: EASE },
  })

  return (
    <section id="how-it-works" className="relative isolate scroll-mt-24 overflow-hidden bg-cloud section-y" aria-labelledby="how-h">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(56_180_234/0.1),transparent)]" />
      <div className="container-x">
        <Stagger className="mx-auto max-w-2xl text-center">
          <StaggerItem as="p" className="font-medium text-gold-ink">{t('how.eyebrow')}</StaggerItem>
          <StaggerItem as="h2" id="how-h" className="text-h2 mt-3">{t('how.title')}</StaggerItem>
        </Stagger>

        <div className="relative mt-16 md:mt-20">
          {/* Track: horizontal on wide screens, vertical on narrow ones; runs through the centre of each marker */}
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-11 hidden h-px bg-line md:block">
            <motion.div {...draw('scaleX')} className="h-full origin-left bg-gradient-to-r from-blue via-aqua to-gold" />
            {!reduce && <span className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 animate-[travel_6s_linear_2s_infinite_both] rounded-full bg-gold shadow-[0_0_0_5px_rgb(240_194_104/0.3)]" />}
          </div>
          <div aria-hidden className="absolute bottom-12 left-11 top-11 w-px bg-line md:hidden">
            <motion.div {...draw('scaleY')} className="h-full origin-top bg-gradient-to-b from-blue via-aqua to-gold" />
          </div>

          <Stagger as="ol" stagger={0.18} delay={0.15} className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => {
              return (
                <StaggerItem as="li" key={i} className="group grid grid-cols-[5.5rem_1fr] items-start gap-5 md:flex md:flex-col md:items-center md:text-center">
                  <span className="relative grid size-22 place-items-center">
                    <span aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgb(240_194_104/0.35),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="glass relative grid size-22 place-items-center rounded-full transition-transform duration-500 ease-out-expo group-hover:scale-105 motion-reduce:group-hover:scale-100">
                      <CalcGlyph i={i} className="size-12" />
                      <span className="absolute -right-1 -top-1 grid size-8 place-items-center rounded-full gloss-blue text-[0.78rem] font-medium tabular-nums text-white ring-4 ring-cloud">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </span>
                  </span>
                  <div className="pt-3 md:pt-7">
                    <h3 className="text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">{s.title}</h3>
                    <p className="mt-2 max-w-xs text-[0.98rem] leading-relaxed text-slate md:mx-auto">{s.text}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
