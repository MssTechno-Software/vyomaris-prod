import Button from '../ui/Button'
import { Stagger, StaggerItem } from '../motion/InView'
import { useTranslation } from 'react-i18next'

/** Closing enquiry band on emerald, shared by every page with tailored copy. */
export default function CtaBand({ title, intro, primary, secondary }) {
  const { t } = useTranslation()
  title ??= t('cta.title')
  intro ??= t('cta.intro')
  primary ??= { label: t('actions.bookConsultation'), to: '/contact?intent=consultation' }
  if (secondary === undefined) secondary = { label: t('actions.exploreServices'), to: '/services' }
  return (
    <section className="on-dark relative isolate overflow-hidden bg-emerald">
      {/* Slow-drifting light keeps the band alive without competing with the copy */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-1/4 -top-1/2 h-[160%] w-3/4 animate-[drift_16s_ease-in-out_infinite] bg-[radial-gradient(closest-side,rgb(255_255_255/0.13),transparent)]" />
        <div className="absolute -bottom-1/2 right-0 h-[140%] w-1/2 animate-[drift_20s_ease-in-out_infinite_reverse] bg-[radial-gradient(closest-side,rgb(23_75_67/0.55),transparent)]" />
      </div>
      <Stagger className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <StaggerItem as="h2" className="text-h2 max-w-3xl">{title}</StaggerItem>
          <StaggerItem as="p" className="text-lead mt-6 max-w-2xl text-white/90">{intro}</StaggerItem>
        </div>
        <StaggerItem className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Button to={primary.to} variant="champagne" size="lg">{primary.label}</Button>
          {secondary && <Button to={secondary.to} variant="outlineLight" size="lg">{secondary.label}</Button>}
        </StaggerItem>
      </Stagger>
    </section>
  )
}
