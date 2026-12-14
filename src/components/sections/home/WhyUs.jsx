import { useTranslation } from 'react-i18next'
import { Stagger, StaggerItem } from '../../motion/InView'

export default function WhyUs() {
  const { t } = useTranslation('home')
  return (
    <section className="bg-sage section-y" aria-labelledby="why-heading">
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
              className={`rounded-[1.5rem] p-7 transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift ${i === 0 ? 'bg-forest text-white' : 'bg-paper'}`}
            >
              <dt className={`font-[family-name:var(--font-display)] text-[1.5rem] font-[500] leading-snug ${i === 0 ? 'text-white' : ''}`}>{title}</dt>
              <dd className={`mt-3 ${i === 0 ? 'text-white/80' : 'text-slate'}`}>{d}</dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
