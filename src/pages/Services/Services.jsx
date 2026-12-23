import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Check } from 'lucide-react'
import JumpLink from '../../components/common/JumpLink'
import Seo from '../../components/common/Seo'
import PageHero from '../../components/common/PageHero'
import IncentiveVsGrant from '../../components/sections/home/IncentiveVsGrant'
import Disclaimer from '../../components/common/Disclaimer'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'
import IsoBuild from '../../components/visuals/IsoBuild'
import { useServices } from '../../i18n/content'

/* Each practice keeps its ground and icon colour across the site. */
const band = {
  sred: 'bg-paper',
  grants: 'ground-sand',
  finance: 'ground-cloud',
}

const stage = {
  sred: 'bg-[linear-gradient(165deg,#f3fafe,#d8eefb)]',
  grants: 'bg-[linear-gradient(165deg,#fffaf0,#faecc9)]',
  finance: 'bg-[linear-gradient(165deg,#f5f8fc,#dde7f2)]',
}

/** Overview tiles shown in the hero: one icon colour per practice. */
function ServiceTiles() {
  const services = useServices()
  const tone = { sred: '', grants: 'tile-gold', finance: 'tile-navy' }
  return (
    <ul className="grid gap-3">
      {services.map((s) => (
        <li key={s.id}>
          <JumpLink to={`#${s.slug}`} className="glass card-hover flex items-center gap-5 rounded-[1.4rem] p-5">
            <span className={`tile size-14 ${tone[s.id]}`}><s.icon aria-hidden strokeWidth={1.6} className="size-7" /></span>
            <span>
              <span className="block text-[1.15rem] font-semibold">{s.name}</span>
              <span className="block text-[0.95rem] text-slate">{s.short}</span>
            </span>
          </JumpLink>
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
        tone="sky"
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.services') }]}
        title={t('overview.hero.title')}
        intro={t('overview.hero.intro')}
        actions={<Button to="/contact?intent=consultation" size="lg">{t('common:actions.bookConsultation')}</Button>}
        visual={<ServiceTiles />}
      />

      {services.map((s) => {
        return (
          <section key={s.id} id={s.slug} aria-labelledby={`${s.slug}-h`} className={`${band[s.id]} section-y scroll-mt-20`}>
            <div className="container-x grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-medium text-gold-ink">{s.kind}</p>
                <h2 id={`${s.slug}-h`} className="text-h2 mt-3">{s.name}</h2>
                <p className="text-lead mt-6 text-slate">{s.long}</p>
                <p className="mt-6 border-l-2 border-gold pl-4 text-slate"><span className="font-semibold">{t('overview.bestLabel')}</span>{t(`overview.bestFor.${s.id}`)}</p>
                <div className="mt-10"><Button to={s.to} size="lg" className="h-auto! min-h-14 py-3 text-center whitespace-normal!">{t('overview.explore', { name: s.name })}</Button></div>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <div className="card rounded-[1.75rem] p-3">
                  <div className={`rounded-[1.25rem] px-6 py-5 ${stage[s.id]}`}><IsoBuild practice={s.id} className="mx-auto aspect-[300/192] max-w-[21rem]" /></div>
                  <div className="p-5 pt-8 md:p-7 md:pt-9">
                  <h3 className="text-[1.05rem] font-semibold">{t('overview.included')}</h3>
                  <ul className="mt-6 space-y-3.5">
                    {s.points.map((p) => <li key={p} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-blue-ink" />{p}</li>)}
                  </ul>
                  <Link to={s.to} className="mt-8 inline-flex font-medium underline decoration-gold decoration-2 underline-offset-[6px]">{t('overview.details')}</Link>
                  </div>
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
