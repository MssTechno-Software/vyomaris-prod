import { useTranslation } from 'react-i18next'
import { Boxes, Globe, Building2, Workflow, Network, Compass, Monitor, Database, Cloud } from 'lucide-react'
import Seo from '../../components/common/Seo'
import SoftwareSection from '../../components/sections/home/SoftwareSection'
import DevelopmentJourney from '../../components/sections/software/DevelopmentJourney'
import TechCapabilities from '../../components/sections/software/TechCapabilities'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'

const capabilities = [
  { icon: Boxes, span: 'md:col-span-2 md:row-span-2', tone: 'bg-forest text-white', big: true },
  { icon: Globe, span: '', tone: 'bg-sage' },
  { icon: Building2, span: '', tone: 'bg-champagne-soft' },
  { icon: Workflow, span: '', tone: 'bg-ivory ring-1 ring-line' },
  { icon: Network, span: '', tone: 'bg-sand' },
  { icon: Compass, span: 'md:col-span-2', tone: 'bg-teal text-white', dark: true },
]

const layers = [
  { icon: Monitor, tone: 'bg-paper' },
  { icon: Workflow, tone: 'bg-forest text-white', dark: true },
  { icon: Database, tone: 'bg-champagne' },
  { icon: Cloud, tone: 'bg-navy text-white', dark: true },
]

export default function SoftwareSolutions() {
  const { t } = useTranslation('services')
  const list = (k) => t(`software.${k}`, { returnObjects: true })
  const capText = list('cap.items')
  const layerText = list('arch.layers')
  return (
    <>
      <Seo title={t('software.seo.title')} description={t('software.seo.description')} />
      {/* Hero: the home page's Software Solutions section, reused as-is with this page's copy */}
      <SoftwareSection
        hero
        capabilities={false}
        label={t('software.hero.label')}
        title={t('software.hero.title')}
        lead={t('software.hero.intro')}
        actions={<><Button to="/contact?service=software" variant="champagne" size="lg">{t('software.hero.start')}</Button><Button to="#approach" variant="outlineLight" size="lg">{t('software.hero.how')}</Button></>}
      />

      <section className="bg-paper section-y" aria-labelledby="cap-h"><div className="container-x">
        <h2 id="cap-h" className="text-h2 max-w-2xl">{t('software.cap.title')}</h2>
        <div className="mt-14 grid auto-rows-[minmax(14rem,auto)] gap-4 md:grid-cols-4">
          {capabilities.map((c, ci) => (
            <article key={ci} className={`flex flex-col justify-between rounded-[1.5rem] p-8 ${c.span} ${c.tone}`}>
              <c.icon aria-hidden strokeWidth={1.4} className={`${c.big ? 'size-10 text-champagne' : c.dark ? 'size-7 text-champagne' : 'size-7 text-forest'}`} />
              <div className="mt-10">
                <h3 className={c.big ? 'font-[family-name:var(--font-display)] text-[clamp(1.9rem,1.5rem+1.3vw,2.8rem)] font-[500] leading-tight tracking-[-0.02em] text-white' : 'text-[1.15rem] font-semibold tracking-[-0.01em]' + (c.dark ? ' text-white' : '')}>{capText[ci][0]}</h3>
                <p className={`mt-3 ${c.big ? 'max-w-md text-lead text-white/80' : c.dark ? 'text-[0.97rem] text-white/80' : 'text-[0.97rem] text-slate'}`}>{capText[ci][1]}</p>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="bg-sage section-y" aria-labelledby="arch-h">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="arch-h" className="text-h2 lg:col-span-7">{t('software.arch.title')}</h2>
            <p className="text-lead text-slate lg:col-span-5">{t('software.arch.lead')}</p>
          </div>
          <ol className="mt-12 grid gap-3">
            {layers.map((l, i) => (
              <li key={i} className={`grid gap-4 rounded-[1.25rem] p-6 md:grid-cols-[14rem_1fr_auto] md:items-center md:p-7 ${l.tone}`} style={{ marginInline: `${i * 2}%` }}>
                <span className="flex items-center gap-3 text-[1.1rem] font-semibold"><l.icon aria-hidden className="size-5" strokeWidth={1.7} />{layerText[i].name}</span>
                <span className={l.dark ? 'text-white/80' : 'text-slate'}>{layerText[i].desc}</span>
                <span className="flex flex-wrap gap-2">{layerText[i].chips.map((c) => <span key={c} className={`rounded-full px-3 py-1 text-sm ${l.dark ? 'bg-white/12 text-white' : 'bg-white text-ink'}`}>{c}</span>)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <DevelopmentJourney />

      <TechCapabilities>
        <aside className="on-dark mt-20 grid gap-6 rounded-[1.75rem] bg-forest p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[1.9rem] font-[500] leading-tight">{t('software.aside.title')}</h2>
            <p className="mt-3 max-w-2xl text-white/80">{t('software.aside.body')}</p>
          </div>
          <Button to="/services/sred-consulting" variant="champagne">{t('software.aside.cta')}</Button>
        </aside>
      </TechCapabilities>
      <CtaBand title={t('software.cta.title')} primary={{ label: t('software.hero.start'), to: '/contact?service=software' }} secondary={{ label: t('software.cta.secondary'), to: '/process' }} />
    </>
  )
}
