import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Calculator, Check, Sparkles } from 'lucide-react'
import Breadcrumbs from '../../common/Breadcrumbs'
import Button from '../../ui/Button'
import { estimateSred } from '../../../lib/sred/calculate'
import { EASE, useCountUp, useFormat } from './shared'

// The preview runs the real engine on a sample company, so its numbers are genuine estimates.
const SAMPLE = estimateSred({ province: 'ON', corpType: 'ccpc', rules: 'new', qualifying: true, salaries: 500_000, contractors: 100_000, materials: 50_000, priorTaxableIncome: 300_000, taxableCapital: 5_000_000 })

function Preview() {
  const { t } = useTranslation('calculator')
  const f = useFormat()
  const reduce = useReducedMotion()
  const total = useCountUp(SAMPLE.total, { duration: 1.6, delay: 0.6 })
  const fedShare = SAMPLE.federal.total / SAMPLE.total
  return (
    <div className="relative mx-auto w-full max-w-[30rem] lg:mr-0">
      {/* Depth: a teal slab behind the glass and a champagne halo */}
      <div aria-hidden className="absolute -bottom-6 -right-6 left-10 top-14 -z-10 rotate-[3deg] rounded-[2.5rem] bg-[linear-gradient(150deg,var(--color-teal),var(--color-forest-deep))] opacity-90 shadow-[0_40px_80px_-40px_rgb(15_44_51/0.8)]" />
      <div aria-hidden className="absolute -right-10 -top-10 -z-10 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.55),transparent)] blur-xl" />

      <div className="glass-strong rounded-[2rem] p-6 pb-14 sm:p-8 sm:pb-16">
        <div className="flex items-center justify-between gap-4">
          <span className="grid size-11 place-items-center rounded-2xl bg-forest text-champagne shadow-soft">
            <Calculator aria-hidden className="size-5" strokeWidth={1.7} />
          </span>
          <span className="rounded-full bg-champagne-soft px-3 py-1 text-xs font-medium text-gold-ink">{t('hero.preview.sample')}</span>
        </div>
        <p className="mt-6 text-sm text-slate">{t('hero.preview.label')}</p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-[clamp(2.4rem,1.9rem+1.8vw,3.3rem)] leading-none tracking-[-0.02em] text-ink tabular-nums">{f.money(total)}</p>
        <p className="mt-2 text-sm text-slate">{t('hero.preview.company')}</p>

        {/* Federal / provincial split */}
        <div className="mt-7 flex h-2.5 overflow-hidden rounded-full bg-ink/8" aria-hidden>
          <motion.span className="h-full bg-forest" initial={reduce ? false : { width: 0 }} animate={{ width: `${fedShare * 100}%` }} transition={{ duration: 1.3, delay: 0.7, ease: EASE }} />
          <motion.span className="h-full bg-champagne" initial={reduce ? false : { width: 0 }} animate={{ width: `${(1 - fedShare) * 100}%` }} transition={{ duration: 1.3, delay: 0.85, ease: EASE }} />
        </div>
        <dl className="mt-5 grid gap-3 text-[0.95rem]">
          <div className="flex items-center justify-between gap-4">
            <dt className="flex items-center gap-2 text-slate"><span aria-hidden className="size-2.5 rounded-full bg-forest" />{t('hero.preview.federal')}</dt>
            <dd className="font-medium tabular-nums text-ink">{f.money(SAMPLE.federal.total)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="flex items-center gap-2 text-slate"><span aria-hidden className="size-2.5 rounded-full bg-champagne" />{t('hero.preview.provincial')}</dt>
            <dd className="font-medium tabular-nums text-ink">{f.money(SAMPLE.provincial.total)}</dd>
          </div>
        </dl>
      </div>

      {/* Floating refundable chip */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
        className="glass-strong absolute -bottom-7 left-4 flex items-center gap-3 rounded-2xl py-3 pl-3 pr-5 sm:-left-8"
      >
        <span className="grid size-9 place-items-center rounded-xl bg-champagne text-ink"><Sparkles aria-hidden className="size-4" strokeWidth={1.8} /></span>
        <span>
          <span className="block text-xs text-slate">{t('hero.preview.refundable')}</span>
          <span className="block font-medium tabular-nums text-ink">{f.money(SAMPLE.refundable)}</span>
        </span>
      </motion.div>
    </div>
  )
}

export default function CalcHero() {
  const { t } = useTranslation('calculator')
  const reduce = useReducedMotion()
  const step = (d) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: EASE } })
  const points = t('hero.points', { returnObjects: true })
  return (
    <section className="relative isolate overflow-hidden bg-ivory pb-24 pt-32 md:pb-32 md:pt-40">
      {/* Ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(57_125_104/0.16),transparent)]" />
        <div className="absolute -right-32 top-24 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.28),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ivory" />
      </div>
      <div className="container-x">
        <motion.div {...step(0)}>
          <Breadcrumbs items={[{ label: t('common:nav.home'), to: '/' }, { label: t('crumb') }]} />
        </motion.div>
        <div className="mt-10 grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <motion.p {...step(0.05)} className="font-medium text-gold-ink">{t('hero.eyebrow')}</motion.p>
            <motion.h1 {...step(0.12)} className="text-h1 mt-4">{t('hero.title')}</motion.h1>
            <motion.p {...step(0.3)} className="text-lead measure mt-7 text-slate">{t('hero.intro')}</motion.p>
            <motion.div {...step(0.42)} className="mt-10 flex flex-wrap gap-3">
              <Button href="#calculator" size="lg" arrow>{t('hero.start')}</Button>
              <Button href="#how-it-works" variant="secondary" size="lg">{t('hero.how')}</Button>
            </motion.div>
            <motion.ul {...step(0.55)} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.92rem] text-slate">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2"><Check aria-hidden className="size-4 text-emerald-ink" strokeWidth={2} />{p}</li>
              ))}
            </motion.ul>
          </div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
            className="lg:col-span-6"
          >
            <Preview />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
