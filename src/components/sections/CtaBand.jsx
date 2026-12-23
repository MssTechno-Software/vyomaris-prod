import Button from '../ui/Button'
import { Stagger, StaggerItem } from '../motion/InView'
import { useTranslation } from 'react-i18next'
import DawnRings from '../visuals/DawnRings'

/** Closing enquiry band, shared by every page with tailored copy: first light over the horizon, from the logo.
 * `visual` sits behind the copy; by default, rings of light from a low sun. */
export default function CtaBand({ title, intro, primary, secondary, visual = <DawnRings /> }) {
  const { t } = useTranslation()
  title ??= t('cta.title')
  intro ??= t('cta.intro')
  primary ??= { label: t('actions.bookConsultation'), to: '/contact?intent=consultation' }
  if (secondary === undefined) secondary = { label: t('actions.exploreServices'), to: '/services' }
  return (
    <section className="ground-dawn relative isolate overflow-hidden">
      {visual}
      <Stagger className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <StaggerItem as="h2" className="text-h2 max-w-3xl">{title}</StaggerItem>
          <StaggerItem as="p" className="text-lead mt-6 max-w-2xl text-slate">{intro}</StaggerItem>
        </div>
        <StaggerItem className="flex flex-wrap gap-3 max-sm:*:w-full lg:col-span-4 lg:justify-end">
          <Button to={primary.to} size="lg">{primary.label}</Button>
          {secondary && <Button to={secondary.to} variant="secondary" size="lg">{secondary.label}</Button>}
        </StaggerItem>
      </Stagger>
    </section>
  )
}
