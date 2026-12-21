import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, ChartNoAxesCombined, CircleDot, Calculator, Scale, BadgeCheck } from 'lucide-react'
import Seo from '../../components/common/Seo'
import CenteredHero from '../../components/common/CenteredHero'
import SectionHeading from '../../components/common/SectionHeading'
import Accordion from '../../components/ui/Accordion'
import Disclaimer from '../../components/common/Disclaimer'
import Placeholder from '../../components/common/Placeholder'
import GrowthSculpture from '../../components/visuals/GrowthSculpture'
import CapitalFlow from '../../components/visuals/CapitalFlow'
import Button from '../../components/ui/Button'
import { FadeUp, Stagger, StaggerItem, EASE } from '../../components/motion/InView'
import { financeIcon } from '../../data/financeAreas'

const CONTACT = '/contact?service=finance'
const advisorIcons = [Calculator, Scale, BadgeCheck]

/** Soft brand light behind a section, so its glass surfaces have colour to refract. */
function Glow({ a = 'rgb(216 188 138 / 0.30)', b = 'rgb(23 61 70 / 0.10)' }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-[10%] top-[8%] h-[36rem] w-[44rem]" style={{ background: `radial-gradient(closest-side, ${a}, transparent)` }} />
      <div className="absolute -right-[10%] bottom-[4%] h-[36rem] w-[44rem]" style={{ background: `radial-gradient(closest-side, ${b}, transparent)` }} />
    </div>
  )
}

/** Business challenges and solutions: one advisory area at a time, in an accessible tab set. */
function ChallengesTabs({ items, active, setActive, t }) {
  const uid = useId()
  const tabRefs = useRef([])
  const i = Math.max(0, items.findIndex((s) => s.id === active))
  const s = items[i]
  const Icon = financeIcon(s.id)
  const onKeyDown = (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (e.key === 'Home' || e.key === 'End' || dir) {
      e.preventDefault()
      const n = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + dir + items.length) % items.length
      setActive(items[n].id)
      tabRefs.current[n]?.focus()
    }
  }
  return (
    <div>
      <div role="tablist" aria-label={t('challenges.tabs')} onKeyDown={onKeyDown} className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2">
        {items.map((it, n) => {
          const on = n === i
          const TabIcon = financeIcon(it.id)
          return (
            <button
              key={it.id}
              ref={(el) => { tabRefs.current[n] = el }}
              id={`${uid}-tab-${it.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(it.id)}
              className={`relative isolate inline-flex h-11 items-center gap-2 rounded-full px-4 text-[0.92rem] font-medium transition-colors duration-300 ${on ? 'text-white' : 'glass-soft text-ink hover:bg-white/85'}`}
            >
              {on && <motion.span layoutId={`${uid}-pill`} transition={{ duration: 0.45, ease: EASE }} className="absolute inset-0 -z-10 rounded-full bg-forest shadow-[0_10px_24px_-12px_rgb(23_75_67/0.8)]" />}
              <TabIcon aria-hidden className="size-4" strokeWidth={1.8} />
              <span>{it.title}</span>
            </button>
          )
        })}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${s.id}`} tabIndex={0} className="relative mx-auto mt-10 max-w-5xl rounded-[2rem] outline-none focus-visible:ring-2 focus-visible:ring-emerald">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
            transition={{ duration: 0.45, ease: EASE }}
            className="glass rounded-[2rem] p-6 sm:p-10"
          >
            <div className="flex flex-col items-center text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-teal text-champagne"><Icon aria-hidden className="size-6" strokeWidth={1.6} /></span>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] font-[460] leading-tight tracking-[-0.018em]">{s.title}</h3>
              <p className="mt-3 max-w-2xl text-slate">{s.summary}</p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
              <div className="rounded-[1.4rem] bg-sand/60 p-6 ring-1 ring-ink/[0.05]">
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-gold-ink">{t('services.challengesLabel')}</p>
                <ul className="mt-4 grid gap-3">
                  {s.challenges.map((c) => <li key={c} className="flex gap-3 leading-snug"><CircleDot aria-hidden className="mt-0.5 size-4 shrink-0 text-gold-ink" strokeWidth={2} />{c}</li>)}
                </ul>
              </div>
              <div aria-hidden className="grid place-items-center">
                <span className="grid size-10 place-items-center rounded-full bg-white text-forest shadow-soft ring-1 ring-ink/10"><ArrowRight className="size-4 rotate-90 md:rotate-0" /></span>
              </div>
              <div className="rounded-[1.4rem] bg-sage/70 p-6 ring-1 ring-forest/10">
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-forest">{t('services.valueLabel')}</p>
                <ul className="mt-4 grid gap-3">
                  {s.value.map((v) => <li key={v} className="flex gap-3 leading-snug"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-ink" strokeWidth={2.4} />{v}</li>)}
                </ul>
              </div>
            </div>
            <div className="mt-8 flex justify-center"><Button to={CONTACT} size="lg" arrow>{s.cta}</Button></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function CorporateFinance() {
  const { t } = useTranslation('finance')
  const list = (k) => t(k, { returnObjects: true })
  const items = list('services.items')
  const faq = list('faq.items')
  const steps = list('approach.steps')
  const [active, setActive] = useState(items[0].id)
  const { hash } = useLocation()

  // Deep links such as /services/corporate-finance#finance-ma (from the home page): open that area.
  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    const area = id.startsWith('finance-') && items.find((s) => s.id === id.slice(8))
    if (area) setActive(area.id)
    const el = document.getElementById(id)
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  const showChallenges = (id) => {
    setActive(id)
    document.getElementById('challenges')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />

      {/* 1 — Hero */}
      <CenteredHero
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.services'), to: '/services' }, { label: t('crumb') }]}
        label={t('hero.label')}
        icon={ChartNoAxesCombined}
        title={t('hero.title')}
        intro={t('hero.intro')}
        actions={<><Button to={CONTACT} size="lg">{t('hero.primary')}</Button><Button href="#capabilities" variant="secondary" size="lg">{t('hero.secondary')}</Button></>}
        glows={['rgb(216 188 138 / 0.42)', 'rgb(23 61 70 / 0.14)']}
        split
      >
        <GrowthSculpture />
      </CenteredHero>

      {/* 2 — Overview */}
      <section id="overview" aria-labelledby="overview-h" className="scroll-mt-20 bg-paper section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('sections.overview')} title={<span id="overview-h">{t('overview.title')}</span>} intro={t('overview.intro')} />
          <FadeUp className="mx-auto mt-6 max-w-3xl text-center text-slate">{t('overview.lead')}</FadeUp>
          <FadeUp className="mt-14 text-center"><h3 className="text-[1.05rem] font-semibold">{t('overview.situationsTitle')}</h3></FadeUp>
          <Stagger as="ul" stagger={0.07} className="mx-auto mt-6 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list('overview.situations').map((item, n) => (
              <StaggerItem as="li" y={16} key={item} className="flex items-start gap-4 rounded-[1.25rem] bg-ivory p-5 ring-1 ring-ink/[0.05] transition-[background-color,box-shadow] duration-500 ease-out-expo hover:bg-white hover:shadow-soft">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[0.8rem] font-semibold tabular-nums text-forest ring-1 ring-ink/10">{String(n + 1).padStart(2, '0')}</span>
                <span className="pt-1 leading-snug">{item}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 3 — Capabilities */}
      <section id="capabilities" aria-labelledby="capabilities-h" className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,var(--color-sage),var(--color-ivory))] section-y">
        <Glow />
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('sections.capabilities')} title={<span id="capabilities-h">{t('services.title')}</span>} intro={t('services.intro')} />
          <Stagger as="ul" stagger={0.08} className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((s) => {
              const Icon = financeIcon(s.id)
              return (
                <StaggerItem as="li" y={24} key={s.id} id={`finance-${s.id}`} className="scroll-mt-28">
                  <div className="glass group flex h-full flex-col rounded-[1.6rem] p-7 transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.95),0_1px_2px_rgb(16_55_47/0.06),0_32px_60px_-28px_rgb(16_55_47/0.45)]">
                    <span className="grid size-12 place-items-center rounded-2xl bg-teal text-champagne shadow-[0_10px_22px_-12px_rgb(15_44_51/0.9)] transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-105">
                      <Icon aria-hidden strokeWidth={1.6} className="size-6" />
                    </span>
                    <h3 className="mt-6 text-[1.22rem] font-semibold leading-snug tracking-[-0.01em]">{s.title}</h3>
                    <p className="mt-2.5 text-slate">{s.summary}</p>
                    <button type="button" onClick={() => showChallenges(s.id)} aria-label={`${t('capabilities.more')}: ${s.title}`} className="mt-auto inline-flex items-center gap-1.5 self-start pt-7 font-medium text-forest">
                      <span className="link-sweep">{t('capabilities.more')}</span>
                      <ArrowRight aria-hidden className="size-4 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
                    </button>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* 4 — Capital allocation, and how an engagement works */}
      <section id="process" aria-labelledby="process-h" className="scroll-mt-20 bg-paper section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('sections.process')} title={<span id="process-h">{t('flow.title')}</span>} intro={t('flow.intro')} />
          <div className="mx-auto mt-14 max-w-6xl rounded-[2rem] bg-[linear-gradient(135deg,var(--color-ivory),var(--color-sage)_55%,var(--color-champagne-soft))] p-4 sm:p-8">
            <CapitalFlow />
          </div>

          <div className="mx-auto mt-24 max-w-3xl text-center">
            <FadeUp><h3 className="font-[family-name:var(--font-display)] text-[clamp(1.7rem,1.3rem+1.4vw,2.5rem)] font-[460] leading-tight tracking-[-0.018em]">{t('approach.title')}</h3></FadeUp>
            <FadeUp className="text-lead mt-5 text-slate">{t('approach.intro')}</FadeUp>
          </div>
          <div className="relative mx-auto mt-14 max-w-6xl">
            {/* The track linking the steps fills as the section comes into view */}
            <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-line lg:block">
              <motion.span className="block h-full origin-left bg-[linear-gradient(90deg,var(--color-forest),var(--color-champagne))]" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.6, ease: EASE }} />
            </div>
            <Stagger as="ol" stagger={0.14} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {steps.map(([title, d], n) => (
                <StaggerItem as="li" y={20} key={title} className="relative flex flex-col items-center text-center">
                  <span className="relative z-10 grid size-12 place-items-center rounded-full bg-forest font-semibold tabular-nums text-white shadow-[0_0_0_6px_var(--color-paper),0_12px_24px_-12px_rgb(23_75_67/0.8)]">{n + 1}</span>
                  <div className="mt-5 w-full flex-1 rounded-[1.4rem] bg-ivory p-6 ring-1 ring-ink/[0.05]">
                    <h4 className="text-[1.08rem] font-semibold leading-snug">{title}</h4>
                    <p className="mt-2 text-[0.96rem] text-slate">{d}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* 5 — Business challenges and solutions */}
      <section id="challenges" aria-labelledby="challenges-h" className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,var(--color-ivory),var(--color-champagne-soft))] section-y">
        <Glow a="rgb(57 125 104 / 0.14)" b="rgb(216 188 138 / 0.35)" />
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('sections.challenges')} title={<span id="challenges-h">{t('challenges.title')}</span>} intro={t('challenges.intro')} />
          <FadeUp className="mt-12"><ChallengesTabs items={items} active={active} setActive={setActive} t={t} /></FadeUp>
        </div>
      </section>

      {/* 6 — Why Vyomaris */}
      <section id="why" aria-labelledby="why-h" className="scroll-mt-20 bg-paper section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('sections.why')} title={<span id="why-h">{t('why.title')}</span>} intro={t('why.intro')} />

          <div className="mx-auto mt-16 max-w-6xl">
            <FadeUp className="mx-auto max-w-3xl text-center">
              <h3 className="text-[1.35rem] font-semibold tracking-[-0.01em]">{t('connected.title')}</h3>
              <p className="mt-3 text-slate">{t('connected.intro')}</p>
            </FadeUp>
            <Stagger as="ul" stagger={0.1} className="mt-10 grid gap-4 md:grid-cols-3">
              {list('connected.items').map(([title, d, to, name]) => (
                <StaggerItem as="li" y={20} key={title}>
                  <Link to={to} className="on-dark group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-[linear-gradient(160deg,var(--color-forest),var(--color-teal))] p-7 transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift">
                    <span aria-hidden className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent" />
                    <h4 className="text-[1.1rem] font-semibold leading-snug">{title}</h4>
                    <p className="mt-2.5 text-[0.96rem] text-white/80">{d}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[0.92rem] font-medium text-champagne">
                      {name}
                      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>

            <FadeUp className="mx-auto mt-20 max-w-3xl text-center">
              <h3 className="text-[1.35rem] font-semibold tracking-[-0.01em]">{t('advisors.title')}</h3>
              <p className="mt-3 text-slate">{t('advisors.intro')}</p>
            </FadeUp>
            <Stagger as="ul" stagger={0.1} className="mt-10 grid gap-4 md:grid-cols-3">
              {list('advisors.items').map(([title, d], n) => {
                const Icon = advisorIcons[n]
                return (
                  <StaggerItem as="li" y={20} key={title} className="rounded-[1.5rem] bg-ivory p-7 ring-1 ring-ink/[0.05]">
                    <span className="grid size-11 place-items-center rounded-xl bg-white text-forest ring-1 ring-ink/10"><Icon aria-hidden className="size-5" strokeWidth={1.7} /></span>
                    <h4 className="mt-5 text-[1.08rem] font-semibold">{title}</h4>
                    <p className="mt-2 text-[0.96rem] text-slate">{d}</p>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* FAQ and notice */}
      <section id="faq" aria-labelledby="faq-h" className="scroll-mt-20 border-t border-line bg-paper pb-24 pt-20 md:pb-32 md:pt-24">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('sections.faq')} title={<span id="faq-h">{t('faq.title')}</span>} />
          <FadeUp className="mx-auto mt-12 max-w-3xl">
            <Accordion items={faq.map((f) => (f.a.startsWith('[') ? { ...f, a: <Placeholder>{f.a}</Placeholder> } : f))} />
            <Disclaimer className="mt-10" text={t('disclaimer')} />
          </FadeUp>
        </div>
      </section>

      {/* 7 — Consultation CTA: bright, centred glass */}
      <section aria-labelledby="fin-cta-h" className="relative isolate overflow-hidden bg-[linear-gradient(160deg,var(--color-sage),var(--color-ivory)_50%,var(--color-champagne-soft))] py-24 md:py-32">
        <Glow a="rgb(23 75 67 / 0.16)" b="rgb(216 188 138 / 0.45)" />
        <div className="container-x">
          <FadeUp y={32} className="glass mx-auto max-w-4xl rounded-[2.25rem] px-6 py-14 text-center sm:px-14 md:py-16">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-forest text-champagne shadow-[0_14px_28px_-14px_rgb(23_75_67/0.9)]"><ChartNoAxesCombined aria-hidden className="size-7" strokeWidth={1.5} /></span>
            <h2 id="fin-cta-h" className="text-h2 mx-auto mt-7 max-w-2xl">{t('cta.title')}</h2>
            <p className="text-lead mx-auto mt-6 max-w-2xl text-slate">{t('cta.intro')}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button to={CONTACT} size="lg" arrow>{t('hero.primary')}</Button>
              <Button to="/insights/knowledge-lab" variant="secondary" size="lg">{t('cta.secondary')}</Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
