import { useTranslation } from 'react-i18next'
import { Link, useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, ShieldCheck, Tags, BadgeCheck, LibraryBig } from 'lucide-react'
import Seo from '../../components/common/Seo'
import CenteredHero from '../../components/common/CenteredHero'
import SectionHeading from '../../components/common/SectionHeading'
import { PlaceholderNote } from '../../components/common/Placeholder'
import Button from '../../components/ui/Button'
import KnowledgeArt from '../../components/illustrations/KnowledgeArt'
import KnowledgeConstellation from '../../components/visuals/KnowledgeConstellation'
import KnowledgeCard, { KnowledgeMeta, KnowledgeStatus } from '../../components/sections/knowledge/KnowledgeCard'
import { FadeUp, Stagger, StaggerItem, EASE } from '../../components/motion/InView'
import { knowledgeTopics } from '../../data/knowledgeLab'
import { useKnowledgeLab } from '../../i18n/content'

const standardIcons = [ShieldCheck, Tags, BadgeCheck]
const REPORT_FORMATS = ['brief', 'article', 'case']
const href = (e) => `/insights/knowledge-lab/${e.slug}`

/** Large editorial lead card for the featured spread. */
function LeadStory({ entry, t }) {
  return (
    <Link to={href(entry)} className="glass group flex h-full flex-col overflow-hidden rounded-[2rem] p-3 transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_36px_70px_-34px_rgb(16_55_47/0.5)]">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem]">
        <KnowledgeArt topic={entry.topic} className="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.78rem] font-semibold text-forest shadow-soft">{t('featured')}</span>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-6 sm:pb-6">
        <KnowledgeMeta entry={entry} />
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.6rem,1.25rem+1.2vw,2.35rem)] font-[440] leading-[1.12] tracking-[-0.02em] transition-colors duration-300 group-hover:text-forest">{entry.title}</h3>
        <p className="mt-4 text-slate">{entry.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-7">
          <KnowledgeStatus entry={entry} />
          <span className="inline-flex items-center gap-1 font-medium text-forest">{t('readMore')}<ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
        </div>
      </div>
    </Link>
  )
}

/** Compact horizontal story for the side of the featured spread. */
function SideStory({ entry, t }) {
  return (
    <Link to={href(entry)} className="glass group grid h-full gap-5 rounded-[1.6rem] p-3 transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_28px_56px_-30px_rgb(16_55_47/0.45)] sm:grid-cols-[11rem_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem] sm:aspect-auto sm:h-full sm:min-h-[9rem]"><KnowledgeArt topic={entry.topic} className="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]" /></div>
      <div className="flex flex-col px-2 pb-2 sm:px-0 sm:py-2 sm:pr-3">
        <KnowledgeMeta entry={entry} />
        <h3 className="mt-3 font-[family-name:var(--font-display)] text-[1.3rem] font-[440] leading-snug tracking-[-0.015em] transition-colors duration-300 group-hover:text-forest">{entry.title}</h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-4">
          <KnowledgeStatus entry={entry} />
          <span className="inline-flex items-center gap-1 text-[0.92rem] font-medium text-forest">{t('readMore')}<ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
        </div>
      </div>
    </Link>
  )
}

/** A report or case study shown as a document preview: a page, with sheets behind it. */
function DocumentPreview({ entry, t }) {
  return (
    <Link to={href(entry)} className="group relative block h-full">
      <span aria-hidden className="absolute inset-x-5 -bottom-3 top-6 rounded-[1.5rem] bg-white/50 ring-1 ring-ink/[0.05] transition-transform duration-500 ease-out-expo group-hover:translate-y-1" />
      <span aria-hidden className="absolute inset-x-2.5 -bottom-1.5 top-3 rounded-[1.5rem] bg-white/70 ring-1 ring-ink/[0.05] transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
      <article className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-paper shadow-[0_1px_2px_rgb(32_44_48/0.06),0_24px_48px_-28px_rgb(32_44_48/0.4)] ring-1 ring-ink/[0.06] transition-[translate,box-shadow] duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:shadow-[0_1px_2px_rgb(32_44_48/0.06),0_36px_64px_-30px_rgb(32_44_48/0.5)]">
        <div className="relative h-28 overflow-hidden"><KnowledgeArt topic={entry.topic} /></div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-3 border-b border-line pb-3 text-[0.75rem] font-semibold uppercase tracking-[0.12em]">
            <span className="text-gold-ink">{t(`formats.${entry.format}`)}</span>
            <span className="text-slate">{t('common:readingTime', { count: entry.readingMinutes })}</span>
          </div>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-[1.4rem] font-[440] leading-snug tracking-[-0.015em] transition-colors duration-300 group-hover:text-forest">{entry.title}</h3>
          <p className="mt-3 text-[0.95rem] text-slate">{entry.summary}</p>
          {/* Faux body text: reads as a document page */}
          <div aria-hidden className="mt-5 grid gap-1.5">
            {[100, 94, 97, 70].map((w, i) => <span key={i} className="block h-1.5 rounded-full bg-ink/[0.06]" style={{ width: `${w}%` }} />)}
          </div>
          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <span className="text-[0.85rem] text-slate">{t(`topics.${entry.topic}`)}</span>
            <span className="grid size-9 place-items-center rounded-full bg-forest text-white transition-transform duration-500 ease-out-expo group-hover:rotate-45"><ArrowUpRight aria-hidden className="size-4" /><span className="sr-only">{t('readMore')}</span></span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default function KnowledgeLab() {
  const { t } = useTranslation('knowledge')
  const entries = useKnowledgeLab()
  const [params, setParams] = useSearchParams()
  const requested = params.get('topic')
  const topic = knowledgeTopics.some((tp) => tp.id === requested) ? requested : 'all'
  const visible = entries.filter((e) => topic === 'all' || e.topic === topic)
  const countFor = (id) => (id === 'all' ? entries.length : entries.filter((e) => e.topic === id).length)

  // Featured spread: the lead piece plus two more guides/perspectives; reports: notes, articles, cases.
  const lead = entries.find((e) => e.featured) ?? entries[0]
  const side = entries.filter((e) => e !== lead && !REPORT_FORMATS.includes(e.format)).slice(0, 2)
  const reports = entries.filter((e) => REPORT_FORMATS.includes(e.format)).slice(0, 3)

  const setTopic = (id, scroll = false) => {
    const next = new URLSearchParams(params)
    id === 'all' ? next.delete('topic') : next.set('topic', id)
    setParams(next, { replace: true, preventScrollReset: true })
    if (scroll) document.getElementById('latest')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />

      {/* 1 — Hero */}
      <CenteredHero
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.insights'), to: '/insights' }, { label: t('crumb') }]}
        label={t('hero.label')}
        icon={LibraryBig}
        title={t('hero.title')}
        intro={t('hero.intro')}
        actions={<><Button href="#latest" size="lg">{t('hero.browse')}</Button><Button href="#standards" variant="secondary" size="lg">{t('hero.standards')}</Button></>}
        note={<PlaceholderNote>{t('hero.note')}</PlaceholderNote>}
        glows={['rgb(216 188 138 / 0.45)', 'rgb(57 125 104 / 0.16)']}
        split
      >
        <KnowledgeConstellation entries={entries} />
      </CenteredHero>

      {/* 2 — About Knowledge Lab and its editorial standards */}
      <section id="standards" aria-labelledby="about-h" className="scroll-mt-20 bg-paper section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('about.label')} title={<span id="about-h">{t('about.title')}</span>} intro={t('about.body')} />
          <FadeUp className="mx-auto mt-16 max-w-3xl text-center">
            <h3 className="text-[1.35rem] font-semibold tracking-[-0.01em]">{t('standards.title')}</h3>
            <p className="mt-3 text-slate">{t('standards.intro')}</p>
          </FadeUp>
          <Stagger as="ul" stagger={0.1} className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
            {t('standards.items', { returnObjects: true }).map(([title, d], i) => {
              const Icon = standardIcons[i]
              return (
                <StaggerItem as="li" key={title} y={24} className="relative overflow-hidden rounded-[1.6rem] bg-ivory p-7 ring-1 ring-ink/[0.05]">
                  <span aria-hidden className="absolute -right-3 -top-6 font-[family-name:var(--font-display)] text-[7rem] leading-none text-ink/[0.04]">{i + 1}</span>
                  <span className="relative grid size-11 place-items-center rounded-xl bg-forest text-champagne"><Icon aria-hidden strokeWidth={1.7} className="size-5" /></span>
                  <h4 className="relative mt-5 text-[1.12rem] font-semibold leading-snug">{title}</h4>
                  <p className="relative mt-2 text-[0.96rem] text-slate">{d}</p>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* 3 — Featured research and insights: an editorial spread */}
      <section aria-labelledby="featured-h" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--color-ivory),var(--color-sage))] section-y">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-[10%] top-[12%] h-[38rem] w-[44rem] bg-[radial-gradient(closest-side,rgb(216_188_138/0.30),transparent)]" />
          <div className="absolute -right-[10%] bottom-[0%] h-[38rem] w-[44rem] bg-[radial-gradient(closest-side,rgb(23_75_67/0.12),transparent)]" />
        </div>
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('featuredSection.label')} title={<span id="featured-h">{t('featuredSection.title')}</span>} />
          <div className="mx-auto mt-14 grid max-w-6xl gap-5 lg:grid-cols-12">
            <FadeUp y={32} className="lg:col-span-7"><LeadStory entry={lead} t={t} /></FadeUp>
            <Stagger stagger={0.12} className="grid gap-5 lg:col-span-5 lg:grid-rows-2">
              {side.map((e) => <StaggerItem key={e.slug} y={24}><SideStory entry={e} t={t} /></StaggerItem>)}
            </Stagger>
          </div>
        </div>
      </section>

      {/* 4 — Research categories */}
      <section aria-labelledby="categories-h" className="bg-paper section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('categories.label')} title={<span id="categories-h">{t('categories.title')}</span>} intro={t('categories.intro')} />
          <Stagger as="ul" stagger={0.06} className="mx-auto mt-14 flex max-w-6xl flex-wrap justify-center gap-4">
            {knowledgeTopics.map((tp) => (
              <StaggerItem as="li" y={20} key={tp.id} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
                <button
                  type="button"
                  onClick={() => setTopic(tp.id, true)}
                  aria-label={t('categories.browse', { topic: t(`topics.${tp.id}`) })}
                  className="group flex h-full w-full flex-col rounded-[1.5rem] bg-ivory p-6 text-left ring-1 ring-ink/[0.05] transition-[background-color,box-shadow,translate] duration-500 ease-out-expo hover:-translate-y-1 hover:bg-white hover:shadow-soft"
                >
                  <span className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-white text-forest ring-1 ring-ink/10 transition-colors duration-500 group-hover:bg-forest group-hover:text-champagne"><tp.icon aria-hidden strokeWidth={1.7} className="size-5" /></span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[0.78rem] font-medium tabular-nums text-slate ring-1 ring-ink/10">{t('list.count', { count: countFor(tp.id) })}</span>
                  </span>
                  <span className="mt-5 block text-[1.08rem] font-semibold leading-snug text-ink">{t(`topics.${tp.id}`)}</span>
                  <span className="mt-2 block text-[0.93rem] leading-snug text-slate">{t(`categories.descriptions.${tp.id}`)}</span>
                  <span aria-hidden className="mt-auto inline-flex items-center gap-1 pt-5 text-[0.9rem] font-medium text-forest">{t('readMore')}<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
                </button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 5 — Reports and case studies, as document previews */}
      <section aria-labelledby="reports-h" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--color-sand),var(--color-ivory))] section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('reports.label')} title={<span id="reports-h">{t('reports.title')}</span>} intro={t('reports.intro')} />
          <Stagger as="ul" stagger={0.12} className="mx-auto mt-14 grid max-w-6xl gap-8 md:grid-cols-3 md:gap-6">
            {reports.map((e) => <StaggerItem as="li" key={e.slug} y={28}><DocumentPreview entry={e} t={t} /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      {/* 6 — Latest insights: the full library, filterable by topic */}
      <section id="latest" aria-labelledby="latest-h" className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,var(--color-paper),var(--color-sage)_60%,var(--color-ivory))] section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow={t('latest.label')} title={<span id="latest-h">{t('latest.title')}</span>} />
          <div role="group" aria-label={t('list.filter')} className="-mx-1 mt-10 flex gap-2 overflow-x-auto px-1 pb-2 lg:flex-wrap lg:justify-center lg:overflow-visible">
            {['all', ...knowledgeTopics.map((tp) => tp.id)].map((id) => {
              const on = topic === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTopic(id)}
                  className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[0.92rem] transition-[background-color,color,box-shadow] duration-300 ${on ? 'bg-forest text-white shadow-[0_8px_20px_-12px_rgb(23_75_67/0.7)]' : 'glass-soft text-ink hover:bg-white/80'}`}
                >
                  {t(`topics.${id}`)}
                  <span className={`text-[0.78rem] tabular-nums ${on ? 'text-white/75' : 'text-slate'}`}>{countFor(id)}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-4 text-center text-sm text-slate" aria-live="polite">{t('list.count', { count: visible.length })}</p>

          {visible.length === 0 ? (
            <div className="glass-soft mx-auto mt-10 max-w-xl rounded-[1.5rem] p-10 text-center">
              <p className="font-medium">{t('list.empty')}</p>
              <button type="button" onClick={() => setTopic('all')} className="mt-5 h-10 rounded-full bg-white px-5 ring-1 ring-line">{t('list.showAll')}</button>
            </div>
          ) : (
            <motion.ul layout className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence initial={false} mode="popLayout">
                {visible.map((e) => (
                  <motion.li
                    key={e.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <KnowledgeCard entry={e} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </section>

      {/* 7 — Final CTA: an editorial invitation */}
      <section aria-labelledby="kl-cta-h" className="relative isolate overflow-hidden bg-[linear-gradient(160deg,var(--color-champagne-soft),var(--color-ivory)_50%,var(--color-sage))] py-24 md:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/2 h-[34rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(216_188_138/0.35),transparent)]" />
        </div>
        <div className="container-x">
          <FadeUp y={32} className="glass mx-auto max-w-4xl rounded-[2.25rem] px-6 py-14 text-center sm:px-14 md:py-16">
            <ul aria-hidden className="flex justify-center -space-x-2">
              {knowledgeTopics.map((tp) => (
                <li key={tp.id} className="grid size-10 place-items-center rounded-full bg-white text-forest shadow-soft ring-2 ring-ivory"><tp.icon className="size-4" strokeWidth={1.8} /></li>
              ))}
            </ul>
            <h2 id="kl-cta-h" className="text-h2 mx-auto mt-8 max-w-2xl">{t('cta.title')}</h2>
            <p className="text-lead mx-auto mt-6 max-w-2xl text-slate">{t('cta.intro')}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button to="/contact" size="lg" arrow>{t('cta.primary')}</Button>
              <Button to="/services" variant="secondary" size="lg">{t('common:actions.exploreServices')}</Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
