import { useTranslation } from 'react-i18next'
import Accordion from '../../ui/Accordion'
import Button from '../../ui/Button'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'

export default function CalcFaq() {
  const { t } = useTranslation('calculator')
  return (
    <section className="bg-paper section-y" aria-labelledby="faq-h">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Stagger className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <StaggerItem as="p" className="font-medium text-gold-ink">{t('faq.eyebrow')}</StaggerItem>
            <StaggerItem as="h2" id="faq-h" className="text-h2 mt-3">{t('faq.title')}</StaggerItem>
            <StaggerItem as="p" className="mt-5 text-slate">{t('faq.lead')}</StaggerItem>
            <StaggerItem className="mt-8">
              <Button to="/contact?intent=consultation&service=sred" variant="secondary">{t('results.ctaButton')}</Button>
            </StaggerItem>
          </div>
        </Stagger>
        <FadeUp className="lg:col-span-8">
          <Accordion items={t('faq.items', { returnObjects: true })} />
        </FadeUp>
      </div>
    </section>
  )
}
