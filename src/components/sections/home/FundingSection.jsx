import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Check, ArrowRight } from 'lucide-react'
import Button from '../../ui/Button'
import FundingRoadmap from '../../illustrations/FundingRoadmap'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'

/** Left: refined copy and grouped points. Right: the approved funding roadmap, unchanged. */
export default function FundingSection() {
  const { t } = useTranslation('home')
  return (
    <section className="bg-sand section-y" aria-labelledby="home-grants">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
        <Stagger className="lg:col-span-5">
          <StaggerItem as="p" className="flex items-center gap-3 text-[0.95rem] font-medium text-gold-ink">
            <span aria-hidden className="h-px w-8 bg-gold-ink/50" />
            {t('funding.label')}
          </StaggerItem>
          <StaggerItem as="h2" id="home-grants" className="text-h2 mt-4 leading-[1.06]">
            {t('funding.title')}
          </StaggerItem>
          <StaggerItem as="p" className="text-lead mt-6 max-w-[34rem] text-slate">
            {t('funding.lead')}
          </StaggerItem>

          <StaggerItem className="mt-8 grid gap-7 border-t border-ink/10 pt-7 sm:grid-cols-2 sm:gap-x-8">
            {t('funding.groups', { returnObjects: true }).map((g) => (
              <div key={g.title}>
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink/70">{g.title}</p>
                <ul className="mt-3.5 grid gap-3">
                  {g.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.98rem] leading-snug text-ink">
                      <span aria-hidden className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-forest text-champagne shadow-[0_4px_10px_-4px_rgb(23_75_67/0.6)]">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </StaggerItem>

          <StaggerItem className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/services/software-grants" size="lg">{t('funding.cta')}</Button>
            <Link to="/contact?intent=consultation" className="group inline-flex items-center gap-1.5 font-medium text-forest">
              <span className="link-sweep">{t('common:actions.bookConsultation')}</span>
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </StaggerItem>
        </Stagger>
        <FadeUp y={36} duration={1.1} className="lg:col-span-7">
          <FundingRoadmap animated className="transition-shadow duration-500 hover:shadow-lift" />
        </FadeUp>
      </div>
    </section>
  )
}
