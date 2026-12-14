import { useTranslation } from 'react-i18next'
import { Check, X } from 'lucide-react'
import Seo from '../../components/common/Seo'
import PageHero from '../../components/common/PageHero'
import OnThisPage from '../../components/common/OnThisPage'
import DocSection from '../../components/common/DocSection'
import Accordion from '../../components/ui/Accordion'
import Disclaimer from '../../components/common/Disclaimer'
import Placeholder from '../../components/common/Placeholder'
import ResearchLoop from '../../components/visuals/ResearchLoop'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'

const tocIds = ['what', 'who', 'activities', 'benefits', 'assessment', 'documentation', 'faq']

export default function SredConsulting() {
  const { t } = useTranslation('services')
  const list = (k) => t(`sred.${k}`, { returnObjects: true })
  const toc = tocIds.map((id) => ({ id, label: t(`sred.toc.${id}`) }))
  const criteria = list('what.criteria')
  const steps = list('assessment.steps')
  const faq = list('faq.items')
  return (
    <>
      <Seo title={t('sred.seo.title')} description={t('sred.seo.description')} />
      <PageHero
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.services'), to: '/services' }, { label: t('sred.crumb') }]}
        tone="forest"
        label={t('sred.hero.label')}
        title={t('sred.hero.title')}
        intro={t('sred.hero.intro')}
        actions={<><Button to="/contact?service=sred" variant="champagne" size="lg">{t('sred.hero.request')}</Button><Button to="#faq" variant="outlineLight" size="lg">{t('sred.hero.questions')}</Button></>}
        visual={<ResearchLoop className="mx-auto max-w-[480px]" />}
      />

      <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <aside className="lg:col-span-3"><OnThisPage items={toc} /></aside>
        <div className="lg:col-span-9">
          <DocSection id="what" title={t('sred.what.title')} intro={t('sred.what.intro')}>
            <p className="measure text-slate">{t('sred.what.lead')}</p>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-[1.25rem] bg-line ring-1 ring-line md:grid-cols-3">
              {criteria.map(([title, d], i) => (
                <li key={title} className="bg-white p-7">
                  <span className="grid size-9 place-items-center rounded-full bg-forest text-sm text-white tabular-nums">{i + 1}</span>
                  <h3 className="mt-5 text-[1.1rem] font-medium leading-snug">{title}</h3>
                  <p className="mt-2 text-[0.97rem] text-slate">{d}</p>
                </li>
              ))}
            </ol>
          </DocSection>

          <DocSection id="who" title={t('sred.who.title')} intro={t('sred.who.intro')}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {list('who.items').map((item) => (
                <li key={item} className="flex gap-3 border-b border-line pb-4"><Check aria-hidden className="mt-1 size-4 shrink-0 text-gold-ink" />{item}</li>
              ))}
            </ul>
            <p className="measure mt-8 text-slate">{t('sred.who.note')}</p>
          </DocSection>

          <DocSection id="activities" title={t('sred.activities.title')}>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[1.25rem] bg-sage/60 p-8">
                <h3 className="text-[1.1rem] font-medium">{t('sred.activities.may')}</h3>
                <ul className="mt-5 space-y-3">{list('activities.eligible').map((e) => <li key={e} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-forest" />{e}</li>)}</ul>
              </div>
              <div className="rounded-[1.25rem] bg-mist p-8">
                <h3 className="text-[1.1rem] font-medium">{t('sred.activities.excludedTitle')}</h3>
                <ul className="mt-5 space-y-3 text-slate">{list('activities.excluded').map((e) => <li key={e} className="flex gap-3"><X aria-hidden className="mt-1 size-4 shrink-0" />{e}</li>)}</ul>
              </div>
            </div>
          </DocSection>

          <DocSection id="benefits" title={t('sred.benefits.title')} intro={t('sred.benefits.intro')}>
            <dl className="divide-y divide-line border-y border-line">
              {list('benefits.items').map(([title, d]) => (
                <div key={title} className="grid gap-2 py-6 md:grid-cols-[18rem_1fr]">
                  <dt className="font-medium">{title}</dt>
                  <dd className="text-slate">{d}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-slate">{t('sred.benefits.note')}</p>
          </DocSection>

          <DocSection id="assessment" title={t('sred.assessment.title')}>
            <ol className="relative space-y-0">
              {steps.map(([title, d], i) => (
                <li key={title} className="grid grid-cols-[3rem_1fr] gap-4 pb-8 last:pb-0">
                  <div className="relative flex justify-center">
                    <span className="relative z-10 grid size-10 place-items-center rounded-full bg-white text-sm text-forest ring-1 ring-line tabular-nums">{i + 1}</span>
                    {i < steps.length - 1 && <span aria-hidden className="absolute bottom-[-2rem] top-10 w-px bg-line" />}
                  </div>
                  <div className="pt-1.5">
                    <h3 className="text-[1.1rem] font-medium">{title}</h3>
                    <p className="mt-1 text-slate">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </DocSection>

          <DocSection id="documentation" title={t('sred.documentation.title')} intro={t('sred.documentation.intro')}>
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {list('documentation.records').map(([title, d]) => (
                <div key={title} className="border-t border-line py-5">
                  <dt className="font-medium">{title}</dt>
                  <dd className="mt-1 text-slate">{d}</dd>
                </div>
              ))}
            </dl>
          </DocSection>

          <DocSection id="faq" title={t('sred.faq.title')}>
            <Accordion items={faq.map((f) => (f.a.startsWith('[') ? { ...f, a: <Placeholder>{f.a}</Placeholder> } : f))} />
          </DocSection>

          <Disclaimer className="mt-6" />
        </div>
      </div>
      <CtaBand title={t('sred.cta.title')} primary={{ label: t('sred.hero.request'), to: '/contact?service=sred' }} secondary={{ label: t('sred.cta.secondary'), to: '/insights?category=SR%26ED' }} />
    </>
  )
}
