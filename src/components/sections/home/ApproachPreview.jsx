import { useTranslation } from 'react-i18next'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useProcessSteps } from '../../../i18n/content'
import Button from '../../ui/Button'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'

/** Six ordered steps, so numbering carries meaning. Alternating tones show the progression. */
const tones = ['bg-paper', 'bg-sage', 'bg-sand', 'bg-paper', 'bg-sage', 'bg-emerald text-white']

function Step({ s, i, total, progress }) {
  const dark = i === total - 1
  // Each card's bar fills during its share of the scroll, in reading order.
  const fill = useTransform(progress, [i / total, (i + 1) / total], [0, 1])
  const badge = useTransform(progress, [i / total, i / total + 0.04], [0.92, 1])
  return (
    <StaggerItem as="li" y={32} className={`group relative flex flex-col overflow-hidden rounded-[1.5rem] p-7 transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-soft ${tones[i]}`}>
      <span aria-hidden className={`absolute inset-x-0 top-0 h-[3px] ${dark ? 'bg-white/20' : 'bg-ink/[0.06]'}`}>
        <motion.span style={{ scaleX: fill }} className={`block h-full origin-left ${dark ? 'bg-champagne' : 'bg-forest'}`} />
      </span>
      <motion.span style={{ scale: badge }} className={`grid size-10 place-items-center rounded-full text-sm font-semibold tabular-nums ${dark ? 'bg-white text-emerald-ink' : 'bg-forest text-white'}`}>{i + 1}</motion.span>
      <h3 className={`mt-6 font-[family-name:var(--font-display)] text-[1.6rem] font-[500] ${dark ? 'text-white' : ''}`}>{s.title}</h3>
      <p className={`mt-2 ${dark ? 'text-white/85' : 'text-slate'}`}>{s.summary}</p>
    </StaggerItem>
  )
}

export default function ApproachPreview() {
  const { t } = useTranslation('home')
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 85%', 'end 60%'] })
  const processSteps = useProcessSteps()
  return (
    <section className="bg-ivory section-y" aria-labelledby="approach-heading">
      <div className="container-x">
        <Stagger className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <StaggerItem as="h2" id="approach-heading" className="text-h2 lg:col-span-6">{t('approach.title')}</StaggerItem>
          <StaggerItem as="p" className="text-lead text-slate lg:col-span-6">{t('approach.lead')}</StaggerItem>
        </Stagger>
        <Stagger as="ol" ref={listRef} stagger={0.1} className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => <Step key={s.n} s={s} i={i} total={processSteps.length} progress={scrollYProgress} />)}
        </Stagger>
        <FadeUp className="mt-12"><Button to="/process" variant="secondary" size="lg">{t('approach.cta')}</Button></FadeUp>
      </div>
    </section>
  )
}
