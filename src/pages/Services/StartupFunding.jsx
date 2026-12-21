import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useSearchParams } from 'react-router'
import { ArrowRight, Check, Landmark, HandCoins, Sprout, TrendingUp, ReceiptText, Info } from 'lucide-react'
import Seo from '../../components/common/Seo'
import JsonLd from '../../components/common/JsonLd'
import CenteredHero from '../../components/common/CenteredHero'
import SectionHeading from '../../components/common/SectionHeading'
import SmartImage from '../../components/common/SmartImage'
import Accordion from '../../components/ui/Accordion'
import Disclaimer from '../../components/common/Disclaimer'
import FundingPath from '../../components/visuals/FundingPath'
import ProgrammeFinder from '../../components/sections/funding/ProgrammeFinder'
import Button from '../../components/ui/Button'
import { FadeUp, Stagger, StaggerItem } from '../../components/motion/InView'
import { fundingFilters, fundingProgrammes } from '../../data/fundingProgrammes'
import { media } from '../../data/media'
import { config } from '../../lib/config'
import { formatDate } from '../../lib/format'

const CONTACT = '/contact?service=grants'
const CONSULT = `${CONTACT}&intent=consultation`
// The four funding categories, each with the filter it applies to the programme list.
const categories = [
  { icon: Landmark, filter: { type: 'grant' } },
  { icon: HandCoins, filter: { type: 'loan' } },
  { icon: Sprout, filter: { type: 'equity' } },
  { icon: TrendingUp, filter: { stage: 'expansion' } },
]
const typeIcons = [Landmark, HandCoins, Sprout, ReceiptText]
const lastChecked = fundingProgrammes.reduce((d, p) => (p.lastVerified > d ? p.lastVerified : d), '')

/** Soft brand light behind a section, so its glass surfaces have colour to refract. */
function Glow({ a, b }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-[10%] top-[4%] h-[38rem] w-[46rem]" style={{ background: `radial-gradient(closest-side, ${a}, transparent)` }} />
      <div className="absolute -right-[10%] bottom-[4%] h-[38rem] w-[46rem]" style={{ background: `radial-gradient(closest-side, ${b}, transparent)` }} />
    </div>
  )
}

/** Hero visual: a working session, with glass panels naming the four kinds of funding and how fresh the list is. */
function HeroVisual({ t, types }) {
  return (
    <div className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[5/4] lg:aspect-[1/1]">
        <SmartImage image={media.fundingPlanning} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-forest-deep/5 to-transparent" />
      </div>
      <p className="glass-strong absolute left-4 top-4 flex max-w-[calc(100%-2rem)] items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-[0.78rem] font-medium leading-snug sm:left-6 sm:top-6 sm:text-[0.82rem]">
        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-forest text-champagne"><Check className="size-3.5" strokeWidth={2.6} /></span>
        {t('hero.panelChip', { count: fundingProgrammes.length, date: formatDate(lastChecked) })}
      </p>
      <div className="glass-strong absolute inset-x-4 bottom-4 rounded-[1.4rem] p-5 sm:inset-x-6 sm:bottom-6 sm:p-6">
        <p className="text-[0.92rem] font-semibold">{t('hero.panelTitle')}</p>
        <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {types.map((ty, i) => {
            const Icon = typeIcons[i]
            return (
              <li key={ty.name} className="flex items-center gap-3 sm:items-start">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sage text-forest"><Icon aria-hidden className="size-4" strokeWidth={1.8} /></span>
                <span className="leading-tight"><span className="block text-[0.92rem] font-medium">{ty.name}</span><span className="mt-0.5 block text-[0.8rem] leading-snug text-slate max-sm:hidden">{ty.repay}</span></span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default function StartupFunding() {
  const { t } = useTranslation('funding')
  const list = (k) => t(k, { returnObjects: true })
  const [params] = useSearchParams()
  const { hash, pathname } = useLocation()
  // Links such as ?type=grant#programmes (from the home page) open with that filter applied.
  const [filters, setFilters] = useState(() =>
    Object.fromEntries(Object.entries(fundingFilters).filter(([k, v]) => v.includes(params.get(k))).map(([k]) => [k, params.get(k)])),
  )
  const types = list('types.items')
  const cards = list('opportunities.cards')
  const faq = list('faq.items')

  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
  }, [hash])

  const showCategory = (filter) => {
    setFilters(filter)
    document.getElementById('finder')?.scrollIntoView({ block: 'start' })
  }

  const crumbs = [{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.services'), to: '/services' }, { label: t('crumb') }]
  const url = `${config.siteUrl}${pathname}`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${url}#service`, name: t('common:services.grants.name'), description: t('common:services.grants.long'), serviceType: t('common:services.grants.kind'), url, areaServed: { '@type': 'Country', name: 'Canada' }, provider: { '@type': 'Organization', name: 'Vyomaris', url: config.siteUrl } },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: c.to ? `${config.siteUrl}${c.to}` : url })) },
      { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  }

  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <JsonLd data={schema} />

      {/* A — Hero */}
      <CenteredHero
        crumbs={crumbs}
        label={t('hero.label')}
        icon={Landmark}
        title={t('hero.title')}
        intro={t('hero.intro')}
        actions={<><Button href="#programmes" size="lg">{t('hero.primary')}</Button><Button to={CONSULT} variant="secondary" size="lg">{t('hero.secondary')}</Button></>}
        glows={['rgb(216 188 138 / 0.40)', 'rgb(57 125 104 / 0.20)']}
        split
      >
        <HeroVisual t={t} types={types} />
      </CenteredHero>

      {/* B — Funding opportunities, and what separates one type from another */}
      <section id="opportunities" aria-labelledby="opportunities-h" className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,var(--color-sage),var(--color-ivory))] section-y">
        <Glow a="rgb(255 255 255 / 0.8)" b="rgb(216 188 138 / 0.32)" />
        <div className="container-x">
          <SectionHeading align="split" eyebrow={t('opportunities.eyebrow')} title={<span id="opportunities-h">{t('opportunities.title')}</span>} intro={t('opportunities.intro')} />
          <Stagger as="ul" stagger={0.08} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <StaggerItem as="li" key={i} y={24} className="glass flex flex-col rounded-[1.6rem] p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-forest text-champagne shadow-[0_10px_22px_-12px_rgb(23_75_67/0.9)]"><c.icon aria-hidden strokeWidth={1.6} className="size-6" /></span>
                <h3 className="mt-6 text-[1.18rem] font-semibold leading-snug tracking-[-0.01em]">{cards[i].title}</h3>
                <ul className="mt-4 grid gap-2.5 text-[0.96rem] text-slate">
                  {cards[i].points.map((p) => <li key={p} className="flex gap-2.5 leading-snug"><span aria-hidden className="mt-[0.55em] h-px w-3 shrink-0 bg-gold-ink" />{p}</li>)}
                </ul>
                <button type="button" onClick={() => showCategory(c.filter)} className="group mt-auto inline-flex items-center gap-1.5 self-start pt-7 text-left font-medium text-forest">
                  <span className="link-sweep">{cards[i].link}</span>
                  <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeUp className="mt-20 grid gap-4 lg:grid-cols-12 lg:items-end">
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.7rem,1.3rem+1.4vw,2.5rem)] font-[460] leading-tight tracking-[-0.018em] lg:col-span-6">{t('types.title')}</h3>
            <p className="text-slate lg:col-span-6">{t('types.intro')}</p>
          </FadeUp>
          <Stagger as="dl" stagger={0.07} className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {types.map((ty) => (
              <StaggerItem key={ty.name} y={12} className="bg-white p-6">
                <dt className="text-[1.08rem] font-semibold">{ty.name}</dt>
                <dd className="mt-1.5 font-medium leading-snug text-gold-ink">{ty.repay}</dd>
                <dd className="mt-3 text-[0.95rem] text-slate">{ty.text}</dd>
                {ty.link && <dd className="mt-3"><Link to="/services/sred-consulting" className="link-sweep text-[0.95rem] font-medium text-forest">{ty.link}</Link></dd>}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* C + D — Programmes, with the finder above them */}
      <section id="programmes" aria-labelledby="programmes-h" className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,var(--color-ivory),var(--color-champagne-soft))] section-y">
        <Glow a="rgb(57 125 104 / 0.16)" b="rgb(216 188 138 / 0.40)" />
        <div className="container-x">
          <SectionHeading align="split" eyebrow={t('programmes.eyebrow')} title={<span id="programmes-h">{t('programmes.title')}</span>} intro={t('programmes.intro')} />
          <FadeUp className="mt-8 flex gap-3 text-[0.95rem] text-slate"><Info aria-hidden className="mt-1 size-4 shrink-0 text-forest" /><p className="measure">{t('programmes.independence')}</p></FadeUp>
          <div id="finder" className="mt-10 scroll-mt-28"><ProgrammeFinder filters={filters} onChange={setFilters} /></div>
        </div>
      </section>

      {/* E — Eligibility */}
      <section id="eligibility" aria-labelledby="eligibility-h" className="scroll-mt-20 bg-paper section-y">
        <div className="container-x">
          <SectionHeading align="split" eyebrow={t('eligibility.eyebrow')} title={<span id="eligibility-h">{t('eligibility.title')}</span>} intro={t('eligibility.intro')} />
          <Stagger as="dl" stagger={0.05} className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {list('eligibility.items').map(([title, d]) => (
              <StaggerItem key={title} y={14} className="border-t border-line py-6">
                <dt className="text-[1.08rem] font-semibold">{title}</dt>
                <dd className="mt-2 text-slate">{d}</dd>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeUp className="on-dark relative isolate mt-12 grid gap-8 overflow-hidden rounded-[2rem] bg-[linear-gradient(140deg,var(--color-forest),var(--color-teal))] p-8 md:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h3 className="max-w-2xl font-[family-name:var(--font-display)] text-[clamp(1.7rem,1.3rem+1.4vw,2.5rem)] font-[460] leading-tight tracking-[-0.018em]">{t('eligibility.ctaTitle')}</h3>
              <p className="mt-4 max-w-2xl text-white/80">{t('eligibility.ctaBody')}</p>
            </div>
            <div><Button to={CONTACT} variant="champagne" size="lg" arrow>{t('eligibility.ctaButton')}</Button></div>
          </FadeUp>
        </div>
      </section>

      {/* F — How Vyomaris helps */}
      <section id="process" aria-labelledby="process-h" className="scroll-mt-20 bg-sage section-y">
        <div className="container-x">
          <SectionHeading align="split" eyebrow={t('process.eyebrow')} title={<span id="process-h">{t('process.title')}</span>} intro={t('process.intro')} />
          <FadeUp className="mt-14"><FundingPath /></FadeUp>
          <p className="measure mt-12 border-l-2 border-champagne pl-4 text-slate">{t('process.note')}</p>
        </div>
      </section>

      {/* G — Documents */}
      <section id="documents" aria-labelledby="documents-h" className="relative isolate scroll-mt-20 overflow-hidden bg-ivory section-y">
        <Glow a="rgb(216 188 138 / 0.30)" b="rgb(57 125 104 / 0.14)" />
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow={t('documents.eyebrow')} title={<span id="documents-h">{t('documents.title')}</span>} intro={t('documents.intro')} className="lg:sticky lg:top-32" /></div>
          <Stagger as="ul" stagger={0.05} className="glass-strong divide-y divide-line rounded-[1.75rem] px-6 sm:px-9 lg:col-span-8">
            {list('documents.items').map(([title, d]) => (
              <StaggerItem as="li" y={10} key={title} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[1fr_1.15fr]">
                <span className="font-semibold">{title}</span>
                <span className="text-slate">{d}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* H — FAQ and notice */}
      <section id="faq" aria-labelledby="faq-h" className="scroll-mt-20 bg-paper section-y">
        <div className="container-x">
          <SectionHeading align="center" className="mx-auto" eyebrow={t('faq.eyebrow')} title={<span id="faq-h">{t('faq.title')}</span>} />
          <FadeUp className="mx-auto mt-12 max-w-3xl">
            <Accordion items={faq} />
            <Disclaimer className="mt-10" text={t('disclaimer')} />
          </FadeUp>
        </div>
      </section>

      {/* I — Final CTA */}
      <section aria-labelledby="funding-cta-h" className="relative isolate overflow-hidden bg-[linear-gradient(160deg,var(--color-sage),var(--color-ivory)_50%,var(--color-champagne-soft))] py-24 md:py-32">
        <Glow a="rgb(23 75 67 / 0.16)" b="rgb(216 188 138 / 0.45)" />
        <div className="container-x">
          <FadeUp y={32} className="glass mx-auto max-w-4xl rounded-[2.25rem] px-6 py-14 text-center sm:px-14 md:py-16">
            <h2 id="funding-cta-h" className="text-h2 mx-auto max-w-2xl">{t('cta.title')}</h2>
            <p className="text-lead mx-auto mt-6 max-w-2xl text-slate">{t('cta.intro')}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button href="#programmes" size="lg">{t('hero.primary')}</Button>
              <Button to={CONSULT} variant="secondary" size="lg">{t('hero.secondary')}</Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
