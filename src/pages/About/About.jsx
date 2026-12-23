import Seo from '../../components/common/Seo'
import PanelHero from '../../components/common/PanelHero'
import PhotoFrame from '../../components/common/PhotoFrame'
import { FadeUp, Stagger, StaggerItem } from '../../components/motion/InView'
import { media } from '../../data/media'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'
import CompanyBuilding from '../../components/visuals/CompanyBuilding'
import IsoBuild from '../../components/visuals/IsoBuild'
import PurposeScene from '../../components/visuals/PurposeScene'
import StrandWeave from '../../components/visuals/StrandWeave'
import ValueGlyph from '../../components/visuals/ValueGlyph'
import WhyScene from '../../components/visuals/WhyScene'
import { useTranslation } from 'react-i18next'

const valueTones = ['card-sky', 'card', 'card-gold', 'card']

export default function About() {
  const { t } = useTranslation('about')
  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <PanelHero
        actions={<><Button to="/contact?intent=consultation" size="lg">{t('common:actions.bookConsultation')}</Button><Button to="/services" size="lg" variant="secondary">{t('common:actions.exploreServices')}</Button></>}
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.about') }]}
        title={t('hero.title')}
        intro={t('hero.intro')}
        visual={<CompanyBuilding firm={t('hero.chip')} team={t('hero.teamTitle')} practices={t('hero.team', { returnObjects: true })} />}
      />

      {/* Vision & mission */}
      <section className="grid md:grid-cols-2">
        <div className="relative isolate flex flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#f1f9fe,#dcf1fc)] px-6 py-20 md:px-12 md:py-24 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]">
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 animate-[drift_16s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(56_180_234/0.3),transparent)]" />
          <h2 className="font-sans text-base font-semibold text-blue-ink">{t('vision.title')}</h2>
          <FadeUp as="p" className="mt-5 max-w-xl text-balance font-[family-name:var(--font-display)] text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] font-semibold leading-[1.15]">
            {t('vision.text')}
          </FadeUp>
          <PurposeScene of="vision" className="mx-auto mt-10 aspect-[400/256] w-full max-w-[34rem] md:mt-14" />
        </div>
        <div className="relative isolate flex flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#fdf8ea,#fae9c2)] px-6 py-20 md:px-12 md:py-24">
          <div aria-hidden className="absolute -bottom-32 -left-16 -z-10 size-96 animate-[drift_20s_ease-in-out_infinite_reverse] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.45),transparent)]" />
          <h2 className="font-sans text-base font-semibold text-gold-ink">{t('mission.title')}</h2>
          <FadeUp as="p" delay={0.12} className="mt-5 max-w-xl text-balance font-[family-name:var(--font-display)] text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] font-semibold leading-[1.15]">
            {t('mission.text')}
          </FadeUp>
          <PurposeScene of="mission" className="mx-auto mt-10 aspect-[400/256] w-full max-w-[34rem] md:mt-14" />
        </div>
      </section>

      {/* Values */}
      <section className="ground-cloud section-y">
        <div className="container-x">
          <FadeUp className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-h2 lg:col-span-6">{t('values.title')}</h2>
            <p className="text-lead text-slate lg:col-span-6">{t('values.lead')}</p>
          </FadeUp>
          <Stagger as="dl" stagger={0.1} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t('values.items', { returnObjects: true }).map(([title, d], i) => (
              <StaggerItem key={title} y={30} className={`card-hover rounded-[1.5rem] p-7 ${valueTones[i]}`}>
                <dt className="text-[1.5rem] font-semibold tracking-[-0.02em]"><ValueGlyph i={i} className="mx-auto mb-7 aspect-[164/124] w-full max-w-[13rem]" />{title}</dt>
                <dd className="mt-3 text-slate">{d}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-paper section-y">
        <div className="container-x">
          <PhotoFrame image={media.aboutPhilosophy} decorative parallax className="min-h-[30rem] md:min-h-[34rem]" tint="bg-gradient-to-tr from-white/60 via-white/15 to-transparent">
            <div className="relative flex min-h-[30rem] items-end p-4 sm:p-8 md:min-h-[34rem] md:p-12">
              <FadeUp delay={0.2} className="glass-strong max-w-3xl rounded-[1.5rem] p-7 md:p-10">
                <h2 className="font-sans text-base font-semibold text-gold-ink">{t('philosophy.title')}</h2>
                <blockquote className="quote mt-4 text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.22]">
                  {t('philosophy.quote')}
                </blockquote>
              </FadeUp>
            </div>
          </PhotoFrame>
        </div>
      </section>

      {/* Expertise + approach */}
      <section className="ground-sky section-y">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-h2">{t('expertise.title')}</h2>
            <Stagger as="ul" className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
              {t('expertise.items', { returnObjects: true }).map(([title, d], i) => (
                <StaggerItem as="li" y={14} key={title} className="grid grid-cols-[7.5rem_1fr] items-center gap-5 py-5 transition-colors duration-500 hover:bg-white/50 sm:grid-cols-[10rem_1fr] sm:gap-7">
                  <IsoBuild practice={['sred', 'grants', 'finance'][i]} className="aspect-[300/192]" />
                  <span>
                    <span className="block text-[1.15rem] font-semibold text-ink">{title}</span>
                    <span className="mt-1.5 block text-slate">{d}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <FadeUp delay={0.1} className="glass flex flex-col self-start overflow-hidden rounded-[1.75rem]">
            <div className="p-8 pb-4 md:p-10 md:pb-4">
              <h2 className="text-h2">{t('approach.title')}</h2>
              <p className="text-lead mt-8 text-slate">{t('approach.text')}</p>
              <div className="mt-8"><Button to="/process">{t('approach.cta')}</Button></div>
            </div>
            <StrandWeave className="h-44 md:h-52" />
          </FadeUp>
        </div>
      </section>

      {/* Why */}
      <section className="bg-paper section-y">
        <div className="container-x">
          <FadeUp as="h2" className="text-h2 max-w-2xl">{t('why.title')}</FadeUp>
          <Stagger as="dl" stagger={0.1} className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {t('why.items', { returnObjects: true }).map(([title, d], i) => (
              <StaggerItem key={title}>
                <dt className="text-[1.15rem] font-semibold"><WhyScene i={i} className="mx-auto mb-5 aspect-[172/132] w-full max-w-[15rem]" /><span aria-hidden className="mb-5 block h-1 rounded-full" style={{ background: ['#0b74c5', '#38b4ea', '#f0c268', '#16386b'][i] }} />{title}</dt>
                <dd className="mt-3 text-slate">{d}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
