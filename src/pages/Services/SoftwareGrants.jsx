import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import Seo from '../../components/common/Seo'
import PageHero from '../../components/common/PageHero'
import OnThisPage from '../../components/common/OnThisPage'
import DocSection from '../../components/common/DocSection'
import Accordion from '../../components/ui/Accordion'
import Disclaimer from '../../components/common/Disclaimer'
import FundingRoadmap from '../../components/illustrations/FundingRoadmap'
import FundingPath from '../../components/visuals/FundingPath'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'

const tocIds = ['intro', 'categories', 'eligibility', 'support', 'documents', 'process', 'faq']

export default function SoftwareGrants() {
  const { t } = useTranslation('services')
  const list = (k) => t(`grants.${k}`, { returnObjects: true })
  const toc = tocIds.map((id) => ({ id, label: t(`grants.toc.${id}`) }))
  return (
    <>
      <Seo title={t('grants.seo.title')} description={t('grants.seo.description')} />
      <PageHero
        tone="sand"
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.services'), to: '/services' }, { label: t('grants.crumb') }]}
        label={t('grants.hero.label')}
        title={t('grants.hero.title')}
        intro={t('grants.hero.intro')}
        actions={<Button to="/contact?service=grants" size="lg">{t('grants.hero.discuss')}</Button>}
        visual={<FundingRoadmap />}
      />

      <div className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <aside className="lg:col-span-3"><OnThisPage items={toc} /></aside>
        <div className="lg:col-span-9">
          <DocSection id="intro" title={t('grants.intro.title')} intro={t('grants.intro.intro')}>
            <p className="measure text-slate">{t('grants.intro.body')}</p>
          </DocSection>

          <DocSection id="categories" title={t('grants.categories.title')} intro={t('grants.categories.intro')}>
            <div className="grid gap-px overflow-hidden rounded-[1.25rem] bg-line ring-1 ring-line md:grid-cols-2">
              {list('categories.items').map(([title, d, ex]) => (
                <div key={title} className="bg-white p-7">
                  <h3 className="text-[1.1rem] font-medium">{title}</h3>
                  <p className="mt-2 text-slate">{d}</p>
                  <p className="mt-4 text-sm text-slate/90">{ex}</p>
                </div>
              ))}
            </div>
          </DocSection>

          <DocSection id="eligibility" title={t('grants.eligibility.title')}>
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {list('eligibility.items').map(([title, d]) => (
                <div key={title} className="border-t border-line py-5"><dt className="font-medium">{title}</dt><dd className="mt-1 text-slate">{d}</dd></div>
              ))}
            </dl>
          </DocSection>

          <DocSection id="support" title={t('grants.support.title')}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {list('support.items').map((item) => (
                <li key={item} className="flex gap-3 border-b border-line pb-4"><Check aria-hidden className="mt-1 size-4 shrink-0 text-gold-ink" />{item}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate">{t('grants.support.note')}</p>
          </DocSection>

          <DocSection id="documents" title={t('grants.documents.title')}>
            <ul className="flex flex-wrap gap-2.5">
              {list('documents.items').map((d) => <li key={d} className="rounded-full bg-mist px-4 py-2 text-[0.95rem]">{d}</li>)}
            </ul>
          </DocSection>

          <DocSection id="process" title={t('grants.process.title')} intro={t('grants.process.intro')}>
            <FundingPath />
          </DocSection>

          <DocSection id="faq" title={t('grants.faq.title')}>
            <Accordion items={list('faq.items')} />
          </DocSection>
          <Disclaimer className="mt-6" />
        </div>
      </div>
      <CtaBand title={t('grants.cta.title')} primary={{ label: t('grants.hero.discuss'), to: '/contact?service=grants' }} secondary={{ label: t('grants.cta.secondary'), to: '/services/sred-consulting' }} />
    </>
  )
}
