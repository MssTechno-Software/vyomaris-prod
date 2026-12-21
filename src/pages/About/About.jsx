import Seo from '../../components/common/Seo'
import PanelHero from '../../components/common/PanelHero'
import PhotoFrame from '../../components/common/PhotoFrame'
import Placeholder, { PlaceholderNote } from '../../components/common/Placeholder'
import { FadeUp, Stagger, StaggerItem } from '../../components/motion/InView'
import { media } from '../../data/media'
import { FlaskConical, Landmark, ChartNoAxesCombined } from 'lucide-react'
import CtaBand from '../../components/sections/CtaBand'
import Button from '../../components/ui/Button'
import { Trans, useTranslation } from 'react-i18next'

const valueTones = ['bg-forest text-white', 'bg-paper', 'bg-champagne', 'bg-paper']

export default function About() {
  const { t } = useTranslation('about')
  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <PanelHero
        chip={t('hero.chip')}
        actions={<><Button to="/contact?intent=consultation" size="lg">{t('common:actions.bookConsultation')}</Button><Button to="/services" size="lg" variant="secondary">{t('common:actions.exploreServices')}</Button></>}
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.about') }]}
        title={t('hero.title')}
        intro={t('hero.intro')}
        image={media.aboutHero}
        overlay={
          <div className="glass absolute bottom-4 left-4 right-4 z-10 rounded-[1.25rem] p-4 sm:bottom-6 sm:left-6 sm:right-auto sm:w-72 sm:p-5">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-gold-ink">{t('hero.teamTitle')}</p>
            <ul className="mt-3 grid gap-2 text-[0.92rem] text-ink">
              {t('hero.team', { returnObjects: true }).map((label, i) => [[FlaskConical, Landmark, ChartNoAxesCombined][i], label]).map(([I, label]) => (
                <li key={label} className="flex items-center gap-2.5"><span className="grid size-7 place-items-center rounded-lg bg-forest text-champagne"><I aria-hidden className="size-3.5" /></span>{label}</li>
              ))}
            </ul>
          </div>
        }
      />

      {/* Story */}
      <section className="bg-paper section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial photo pair with a glass note on the name */}
          <div className="relative lg:col-span-5">
            <PhotoFrame image={media.aboutStory} className="aspect-[4/5] w-[82%]" parallax />
            <PhotoFrame image={media.aboutDetail} className="absolute -bottom-8 right-0 aspect-square w-[46%] ring-8 ring-paper" rounded="rounded-[1.5rem]" />
            <FadeUp delay={0.3} className="glass absolute left-4 top-4 max-w-[13rem] rounded-2xl p-4">
              <p className="font-[family-name:var(--font-display)] text-[1.35rem] italic leading-none text-forest">vyoma</p>
              <p className="mt-1.5 text-[0.8rem] leading-snug text-slate">{t('story.vyomaNote')}</p>
            </FadeUp>
          </div>
          <Stagger className="space-y-6 text-lead text-slate lg:col-span-6 lg:col-start-7">
            <StaggerItem>
              <h2 className="text-h2 text-ink">{t('story.title')}</h2>
              <PlaceholderNote className="mt-5">{t('story.note')}</PlaceholderNote>
            </StaggerItem>
            <StaggerItem as="p">{t('story.p1')}</StaggerItem>
            <StaggerItem as="p">
              <Placeholder>{t('story.placeholder')}</Placeholder>
            </StaggerItem>
            <StaggerItem as="p"><Trans t={t} i18nKey="story.p3" components={{ em: <em /> }} /></StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="grid md:grid-cols-2">
        <div className="on-dark relative isolate overflow-hidden bg-forest px-6 py-20 md:px-12 md:py-28 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]">
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 animate-[drift_16s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(57_125_104/0.6),transparent)]" />
          <h2 className="font-sans text-base font-semibold text-champagne">{t('vision.title')}</h2>
          <FadeUp as="p" className="mt-5 max-w-xl font-[family-name:var(--font-display)] text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] font-[460] leading-[1.15] text-white">
            {t('vision.text')}
          </FadeUp>
        </div>
        <div className="relative isolate overflow-hidden bg-champagne px-6 py-20 md:px-12 md:py-28">
          <div aria-hidden className="absolute -bottom-32 -left-16 -z-10 size-96 animate-[drift_20s_ease-in-out_infinite_reverse] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.45),transparent)]" />
          <h2 className="font-sans text-base font-semibold text-forest">{t('mission.title')}</h2>
          <FadeUp as="p" delay={0.12} className="mt-5 max-w-xl font-[family-name:var(--font-display)] text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] font-[460] leading-[1.15]">
            {t('mission.text')}
          </FadeUp>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sage section-y">
        <div className="container-x">
          <FadeUp className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-h2 lg:col-span-6">{t('values.title')}</h2>
            <p className="text-lead text-slate lg:col-span-6">{t('values.lead')}</p>
          </FadeUp>
          <Stagger as="dl" stagger={0.1} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t('values.items', { returnObjects: true }).map(([title, d], i) => {
              const tone = valueTones[i]
              const dark = tone.includes('forest')
              return (
                <StaggerItem key={title} y={30} className={`rounded-[1.5rem] p-7 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift ${tone}`}>
                  <dt className={`font-[family-name:var(--font-display)] text-[1.75rem] font-[500] ${dark ? 'text-white' : ''}`}>{title}</dt>
                  <dd className={`mt-3 ${dark ? 'text-white/80' : tone.includes('champagne') ? 'text-ink/80' : 'text-slate'}`}>{d}</dd>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ivory section-y">
        <div className="container-x">
          <PhotoFrame image={media.aboutPhilosophy} decorative parallax className="min-h-[30rem] md:min-h-[34rem]" tint="bg-gradient-to-tr from-forest-deep/85 via-forest/55 to-forest/10">
            <div className="relative flex min-h-[30rem] items-end p-4 sm:p-8 md:min-h-[34rem] md:p-12">
              <FadeUp delay={0.2} className="glass-dark max-w-3xl rounded-[1.5rem] p-7 md:p-10">
                <h2 className="font-sans text-base font-semibold text-champagne">{t('philosophy.title')}</h2>
                <blockquote className="quote mt-4 text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.22] text-white">
                  {t('philosophy.quote')}
                </blockquote>
              </FadeUp>
            </div>
          </PhotoFrame>
        </div>
      </section>

      {/* Expertise + approach */}
      <section className="on-dark bg-navy section-y">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-h2">{t('expertise.title')}</h2>
            <Stagger as="ul" className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {t('expertise.items', { returnObjects: true }).map(([title, d]) => (
                <StaggerItem as="li" y={14} key={title} className="grid gap-2 py-6 transition-colors duration-500 hover:bg-white/[0.03] sm:grid-cols-[11rem_1fr]">
                  <span className="font-semibold text-champagne">{title}</span>
                  <span className="text-white/80">{d}</span>
                </StaggerItem>
              ))}
            </Stagger>
            <p className="mt-6 text-sm text-white/70"><Placeholder>{t('expertise.placeholder')}</Placeholder></p>
          </div>
          <FadeUp delay={0.1} className="glass-dark self-start rounded-[1.75rem] p-8 md:p-10">
            <h2 className="text-h2">{t('approach.title')}</h2>
            <p className="text-lead mt-8 text-white/80">{t('approach.text')}</p>
            <div className="mt-8"><Button to="/process" variant="champagne">{t('approach.cta')}</Button></div>
          </FadeUp>
        </div>
      </section>

      {/* Why */}
      <section className="bg-paper section-y">
        <div className="container-x">
          <FadeUp as="h2" className="text-h2 max-w-2xl">{t('why.title')}</FadeUp>
          <Stagger as="dl" stagger={0.1} className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {t('why.items', { returnObjects: true }).map(([title, d], i) => (
              <StaggerItem key={title} className="border-t-4 pt-6" style={{ borderColor: ['#174b43', '#397d68', '#d8bc8a', '#243747'][i] }}>
                <dt className="text-[1.15rem] font-semibold">{title}</dt>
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
