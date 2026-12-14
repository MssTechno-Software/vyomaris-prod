import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Seo from '../../components/common/Seo'
import PanelHero from '../../components/common/PanelHero'
import IndustryIndex from '../../components/sections/industries/IndustryIndex'
import { PlaceholderNote } from '../../components/common/Placeholder'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'
import SmartImage from '../../components/common/SmartImage'
import PhotoFrame from '../../components/common/PhotoFrame'
import { Stagger, StaggerItem } from '../../components/motion/InView'
import { industryImage } from '../../data/media'
import { useIndustries } from '../../i18n/content'

const practices = ['sred', 'grants', 'software']

/** Hero panel: four sector photographs in a mosaic, each with a glass name label that links to its section. */
function IndustryMosaic() {
  const { t } = useTranslation('industries')
  const industries = useIndustries()
  const picks = industries.slice(0, 4)
  return (
    <Stagger as="ul" aria-label={t('hero.featured')} className="grid h-full grid-cols-2 grid-rows-2 gap-1.5 p-1.5" stagger={0.1} delay={0.4}>
      {picks.map((ind) => (
        <StaggerItem as="li" key={ind.id} y={0} className="relative overflow-hidden rounded-[1.6rem]">
          <a href={`#${ind.id}`} className="group block h-full">
            <SmartImage image={industryImage[ind.id]} decorative sizes="(min-width: 1024px) 25vw, 50vw" className="absolute inset-0 h-full w-full" imgClassName="group-hover:scale-[1.06]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
            <span className="glass-dark absolute inset-x-2.5 bottom-2.5 flex items-center gap-2 rounded-xl px-3 py-2 text-[0.8rem] font-medium leading-tight text-white sm:inset-x-3 sm:bottom-3">
              <ind.icon aria-hidden className="size-4 shrink-0 text-champagne" />{ind.name}
            </span>
          </a>
        </StaggerItem>
      ))}
    </Stagger>
  )
}

export default function Industries() {
  const { t } = useTranslation('industries')
  const industries = useIndustries()
  const { hash } = useLocation()
  // Support deep links such as /industries#healthcare after lazy load.
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
  }, [hash])

  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <PanelHero
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.industries') }]}
        visual={<IndustryMosaic />}
        chip={t('hero.chip')}
        actions={<><Button to="/contact?intent=consultation" size="lg">{t('common:actions.bookConsultation')}</Button><Button to="/services" size="lg" variant="secondary">{t('common:actions.exploreServices')}</Button></>}
        title={t('hero.title')}
        intro={t('hero.intro')}
      >
        <PlaceholderNote className="mt-8">{t('hero.note')}</PlaceholderNote>
      </PanelHero>

      <div className="container-x grid gap-12 py-12 pb-24 lg:grid-cols-12">
        <aside className="lg:col-span-3"><IndustryIndex items={industries.map((i) => ({ id: i.id, label: i.name }))} /></aside>
        <div className="lg:col-span-9">
          {industries.map((ind, n) => (
            <section key={ind.id} id={ind.id} aria-labelledby={`${ind.id}-h`} className="scroll-mt-28 border-t border-line py-16 first:border-t-0 first:pt-4 md:py-20">
              <PhotoFrame image={industryImage[ind.id]} decorative parallax className="group mb-10 aspect-[16/9] sm:aspect-[21/8]" sizes="(min-width: 1024px) 70vw, 100vw" tint={n % 2 ? 'bg-gradient-to-l from-navy-deep/55 to-transparent' : 'bg-gradient-to-r from-forest-deep/55 to-transparent'}>
                <span aria-hidden className={`glass-dark absolute top-4 flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[0.82rem] font-medium text-white sm:top-5 ${n % 2 ? 'right-4 sm:right-5' : 'left-4 sm:left-5'}`}>
                  <span className="grid size-7 place-items-center rounded-full bg-champagne text-ink"><ind.icon className="size-3.5" /></span>{String(n + 1).padStart(2, '0')}
                </span>
              </PhotoFrame>
              <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-14">
                <div>
                  <h2 id={`${ind.id}-h`} className=" font-[family-name:var(--font-display)] text-[clamp(1.9rem,1.5rem+1.2vw,2.6rem)] font-[460] leading-tight tracking-[-0.02em]">{ind.name}</h2>
                  <p className="mt-4 text-slate">{ind.summary}</p>
                  <h3 className="mt-8 text-sm font-medium text-slate">{t('challenges')}</h3>
                  <Stagger as="ul" className="mt-3 flex flex-wrap gap-2" stagger={0.05}>
                    {ind.challenges.map((c) => <StaggerItem as="li" y={8} key={c} className="rounded-lg bg-sage px-3 py-1.5 text-sm">{c}</StaggerItem>)}
                  </Stagger>
                </div>
                <Stagger as="dl" className="self-start overflow-hidden rounded-[1.25rem] shadow-[0_24px_50px_-36px_rgb(16_55_47/0.6)]" stagger={0.1}>
                  {practices.map((k) => (
                    <StaggerItem key={k} y={12} className={`grid gap-1 p-6 sm:grid-cols-[6.5rem_1fr] sm:gap-6 ${k === 'sred' ? 'bg-forest text-white' : k === 'grants' ? 'bg-champagne' : 'bg-navy text-white'}`}>
                      <dt className={`font-semibold ${k === 'grants' ? 'text-forest' : 'text-champagne'}`}>{t(`practices.${k}`)}</dt>
                      <dd>{ind.help[k]}</dd>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </section>
          ))}
        </div>
      </div>
      <CtaBand title={t('cta.title')} intro={t('cta.intro')} />
    </>
  )
}
