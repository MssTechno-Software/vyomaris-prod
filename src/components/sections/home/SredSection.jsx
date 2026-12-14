import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import Button from '../../ui/Button'
import SredJourney from './SredJourney'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'
import { useService } from '../../../i18n/content'

export default function SredSection() {
  const { t } = useTranslation('home')
  const s = useService('sred')
  return (
    <section className="on-dark bg-forest section-y" aria-labelledby="home-sred">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <Stagger className="lg:col-span-6">
            <StaggerItem as="p" className="font-medium text-champagne">{t('sred.label')}</StaggerItem>
            <StaggerItem as="h2" id="home-sred" className="text-h2 mt-3">{t('sred.title')}</StaggerItem>
          </Stagger>
          <Stagger className="lg:col-span-5 lg:col-start-8" delay={0.15}>
            <StaggerItem as="p" className="text-lead text-white/80">{t('sred.lead')}</StaggerItem>
            <StaggerItem as="p" className="mt-5 text-white/70">{t('sred.body')}</StaggerItem>
          </Stagger>
        </div>

        <FadeUp className="mt-16 rounded-[1.75rem] bg-forest-deep/60 p-7 ring-1 ring-white/10 md:p-10">
          <h3 className="text-[1.05rem] font-semibold text-champagne">{t('sred.journeyTitle')}</h3>
          <SredJourney className="mt-8" />
        </FadeUp>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Stagger as="ul" stagger={0.06} className="grid gap-x-10 gap-y-3.5 sm:grid-cols-2 lg:col-span-8">
            {s.points.map((p) => (
              <StaggerItem as="li" y={12} key={p} className="flex gap-3 text-white/90"><Check aria-hidden className="mt-1 size-4 shrink-0 text-champagne" />{p}</StaggerItem>
            ))}
          </Stagger>
          <FadeUp className="lg:col-span-4 lg:text-right">
            <Button to={s.to} variant="champagne" size="lg">{t('sred.cta')}</Button>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
