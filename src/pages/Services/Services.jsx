import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Check } from 'lucide-react'
import Seo from '../../components/common/Seo'
import PageHero from '../../components/common/PageHero'
import IncentiveVsGrant from '../../components/sections/home/IncentiveVsGrant'
import Disclaimer from '../../components/common/Disclaimer'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'
import { useServices } from '../../i18n/content'

const band = {
  sred: { bg: 'bg-forest on-dark', sub: 'text-white/80', label: 'text-champagne', check: 'text-champagne', panel: 'bg-forest-deep/60 ring-1 ring-white/10', btn: 'champagne' },
  grants: { bg: 'bg-sand', sub: 'text-slate', label: 'text-gold-ink', check: 'text-emerald-ink', panel: 'bg-paper', btn: 'primary' },
  finance: { bg: 'bg-ivory', sub: 'text-slate', label: 'text-gold-ink', check: 'text-emerald-ink', panel: 'glass', btn: 'primary' },
}

/** Overview tiles shown in the hero: one colour per practice. */
function ServiceTiles() {
  const services = useServices()
  const tone = { sred: 'bg-forest text-white', grants: 'bg-champagne text-ink', finance: 'bg-teal text-white' }
  return (
    <ul className="grid gap-3">
      {services.map((s) => (
        <li key={s.id}>
          <a href={`#${s.slug}`} className={`flex items-center gap-5 rounded-[1.25rem] p-6 transition-transform duration-300 hover:-translate-y-0.5 ${tone[s.id]}`}>
            <s.icon aria-hidden strokeWidth={1.6} className="size-8 shrink-0" />
            <span>
              <span className="block text-[1.15rem] font-semibold">{s.name}</span>
              <span className={`block text-[0.95rem] ${s.id === 'grants' ? 'text-ink/75' : 'text-white/75'}`}>{s.short}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Services() {
  const { t } = useTranslation('services')
  const services = useServices()
  return (
    <>
      <Seo title={t('overview.seo.title')} description={t('overview.seo.description')} />
      <PageHero
        tone="sage"
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.services') }]}
        title={t('overview.hero.title')}
        intro={t('overview.hero.intro')}
        actions={<Button to="/contact?intent=consultation" size="lg">{t('common:actions.bookConsultation')}</Button>}
        visual={<ServiceTiles />}
      />

      {services.map((s) => {
        const b = band[s.id]
        return (
          <section key={s.id} id={s.slug} aria-labelledby={`${s.slug}-h`} className={`${b.bg} section-y scroll-mt-20`}>
            <div className="container-x grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className={`font-medium ${b.label}`}>{s.kind}</p>
                <h2 id={`${s.slug}-h`} className="text-h2 mt-3">{s.name}</h2>
                <p className={`text-lead mt-6 ${b.sub}`}>{s.long}</p>
                <p className={`mt-6 border-l-2 border-champagne pl-4 ${b.sub}`}><span className="font-semibold">{t('overview.bestLabel')}</span>{t(`overview.bestFor.${s.id}`)}</p>
                <div className="mt-10"><Button to={s.to} variant={b.btn} size="lg" className="h-auto! min-h-14 py-3 text-center whitespace-normal!">{t('overview.explore', { name: s.name })}</Button></div>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <div className={`rounded-[1.5rem] p-8 md:p-10 ${b.panel}`}>
                  <h3 className="text-[1.05rem] font-semibold">{t('overview.included')}</h3>
                  <ul className="mt-6 space-y-3.5">
                    {s.points.map((p) => <li key={p} className="flex gap-3"><Check aria-hidden className={`mt-1 size-4 shrink-0 ${b.check}`} />{p}</li>)}
                  </ul>
                  <Link to={s.to} className="mt-8 inline-flex font-medium underline decoration-champagne decoration-2 underline-offset-[6px]">{t('overview.details')}</Link>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <IncentiveVsGrant />
      <div className="bg-paper pb-24"><div className="container-x"><Disclaimer /></div></div>
      <CtaBand />
    </>
  )
}
