import { useTranslation } from 'react-i18next'
import { Stagger, StaggerItem } from '../../motion/InView'

export default function WhyUs() {
  const { t } = useTranslation('home')
  return (
    <section className="ground-sky section-y" aria-labelledby="why-heading">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Stagger className="lg:col-span-4">
          <StaggerItem as="h2" id="why-heading" className="text-h2">{t('why.title')}</StaggerItem>
          <StaggerItem as="p" className="mt-6 text-slate">
            {t('why.lead')}
          </StaggerItem>
        </Stagger>
        <Stagger as="dl" stagger={0.12} className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {t('why.reasons', { returnObjects: true }).map(([title, d], i) => (
            <StaggerItem
              key={title}
              y={32}
              className={`card-hover rounded-[1.5rem] p-7 ${i === 0 ? 'card-gold' : 'card'}`}
            >
              <dt className="text-[1.4rem] font-semibold leading-snug tracking-[-0.02em]">{title}</dt>
              <dd className="mt-3 text-slate">{d}</dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
