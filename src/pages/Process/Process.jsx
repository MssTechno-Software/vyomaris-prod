import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Check } from 'lucide-react'
import Seo from '../../components/common/Seo'
import PageHero from '../../components/common/PageHero'
import CtaBand from '../../components/sections/CtaBand'
import { useProcessSteps } from '../../i18n/content'

/** Flat sticky panel showing the step in view and overall progress. */
function StepPanel({ active }) {
  const { t } = useTranslation('process')
  const processSteps = useProcessSteps()
  const n = processSteps.length
  const step = processSteps[active]
  return (
    <div className="on-dark rounded-[1.75rem] bg-forest p-8 md:p-10" aria-hidden>
      <div className="flex gap-1.5">
        {processSteps.map((s, i) => <span key={s.n} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-champagne' : 'bg-white/20'}`} />)}
      </div>
      <p className="mt-10 text-white/70 tabular-nums">{t('stepOf', { n: active + 1, total: n })}</p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-[clamp(2.6rem,2rem+2vw,3.6rem)] font-[460] leading-none text-white">{step.title}</p>
      <p className="mt-8 border-t border-white/15 pt-6 text-white/85"><span className="font-semibold text-champagne">{t('receive')}</span>{step.outcome}</p>
    </div>
  )
}

export default function Process() {
  const { t } = useTranslation('process')
  const processSteps = useProcessSteps()
  const [active, setActive] = useState(0)
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const els = listRef.current?.querySelectorAll('[data-step]') ?? []
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.step))),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <PageHero
        tone="sage"
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.process') }]}
        title={t('hero.title')}
        intro={t('hero.intro')}
      />

      <section className="bg-ivory section-y" aria-label={t('aria')}><div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-32"><StepPanel active={active} /></div>
          </div>
          <ol ref={listRef} className="relative lg:col-span-7">
            <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-line" />
            <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-0 left-5 top-0 w-px origin-top bg-forest" />
            {processSteps.map((s, i) => (
              <li key={s.n} data-step={i} className="relative grid grid-cols-[2.5rem_1fr] gap-6 pb-10 last:pb-0 lg:min-h-[46vh]">
                <span className={`relative z-10 grid size-10 place-items-center rounded-full text-sm tabular-nums transition-colors duration-500 ${i <= active ? 'bg-forest text-white' : 'bg-white text-slate ring-1 ring-line'}`}>{i + 1}</span>
                <div className={`rounded-[1.5rem] p-7 md:p-9 ${i % 2 ? 'bg-sage' : 'bg-paper'}`}>
                  <h2 className="text-h2">{s.title}</h2>
                  <p className="text-lead mt-4 text-slate">{s.summary}</p>
                  <ul className="mt-7 space-y-2.5">
                    {s.detail.map((d) => <li key={d} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-emerald-ink" />{d}</li>)}
                  </ul>
                  <p className="mt-7 rounded-xl bg-champagne-soft px-5 py-4 text-[0.97rem]"><span className="font-semibold">{t('receive')}</span>{s.outcome}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div></section>
      <CtaBand title={t('cta.title')} intro={t('cta.intro')} />
    </>
  )
}
