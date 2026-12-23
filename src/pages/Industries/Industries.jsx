import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Seo from '../../components/common/Seo'
import PanelHero from '../../components/common/PanelHero'
import IndustryIndex from '../../components/sections/industries/IndustryIndex'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'
import { Paint } from '../../components/illustrations/scenery'
import { PeoplePaint } from '../../components/illustrations/people'
import { FadeUp, Stagger, StaggerItem } from '../../components/motion/InView'
import Scene from '../../components/motion/Scene'
import ChallengeGlyph from '../../components/visuals/industries/ChallengeGlyph'
import PracticeStage from '../../components/visuals/industries/PracticeStage'
import SectorIsland from '../../components/visuals/industries/SectorIsland'
import SectorOrbit from '../../components/visuals/industries/SectorOrbit'
import { useIndustries } from '../../i18n/content'

const practices = ['sred', 'grants', 'finance']

/** The sector's own place, as in the hero, at the head of its section. */
const Place = ({ sector }) => (
  <Scene every={0} className="mx-auto w-full max-w-[21rem] md:max-w-none">
    {(id) => <svg viewBox="-20 0 300 250" className="block w-full overflow-visible"><Paint id={id} /><PeoplePaint id={id} /><SectorIsland sector={sector} id={id} /></svg>}
  </Scene>
)

/** Deep links such as /industries#healthcare, once the page has loaded. Apart, so a jump redraws nothing else. */
function DeepLink() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
  }, [hash])
  return null
}

export default function Industries() {
  const { t } = useTranslation('industries')
  const industries = useIndustries()
  return (
    <>
      <DeepLink />
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <PanelHero
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.industries') }]}
        visual={<SectorOrbit industries={industries} label={t('hero.featured')} />}
        chip={t('hero.chip')}
        wide
        actions={<><Button to="/contact?intent=consultation" size="lg">{t('common:actions.bookConsultation')}</Button><Button to="/services" size="lg" variant="secondary">{t('common:actions.exploreServices')}</Button></>}
        title={t('hero.title')}
        intro={t('hero.intro')}
      />

      <div className="container-x grid gap-12 py-12 pb-24 lg:grid-cols-12">
        <aside className="lg:col-span-3"><IndustryIndex items={industries.map((i) => ({ id: i.id, label: i.name, icon: i.icon }))} /></aside>
        <div className="lg:col-span-9">
          {industries.map((ind) => (
            <section key={ind.id} id={ind.id} aria-labelledby={`${ind.id}-h`} className="scroll-mt-4 border-t border-line py-16 first:border-t-0 first:pt-4 md:py-20">
              <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12">
                <FadeUp className="max-md:order-last">
                  <h2 id={`${ind.id}-h`} className="text-balance font-[family-name:var(--font-display)] text-[clamp(1.9rem,1.5rem+1.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em]">{ind.name}</h2>
                  <p className="text-lead mt-5 text-slate">{ind.summary}</p>
                </FadeUp>
                <Place sector={ind.id} />
              </div>

              <h3 className="mt-14 text-[1.3rem] font-semibold tracking-[-0.015em]">{t('challenges')}</h3>
              <Stagger as="ul" className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-3" stagger={0.1}>
                {ind.challenges.map((c, i) => (
                  <StaggerItem as="li" y={16} key={c} className="max-sm:grid max-sm:grid-cols-[8.5rem_1fr] max-sm:items-center max-sm:gap-5">
                    <ChallengeGlyph sector={ind.id} i={i} className="mx-auto aspect-[180/152] w-full max-w-[15rem]" />
                    <p className="font-medium leading-snug sm:mt-4">{c}</p>
                  </StaggerItem>
                ))}
              </Stagger>

              <FadeUp className="mt-14"><PracticeStage sector={ind.id} items={practices.map((k) => ({ key: k, name: t(`practices.${k}`), text: ind.help[k] }))} /></FadeUp>
            </section>
          ))}
        </div>
      </div>
      <CtaBand title={t('cta.title')} intro={t('cta.intro')} />
    </>
  )
}
