import { useTranslation } from 'react-i18next'
import { Boxes, Globe, Building2, Workflow, Network, Compass } from 'lucide-react'
import Button from '../../ui/Button'
import SoftwarePlatform from './SoftwarePlatform'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'

const capIcons = [Boxes, Globe, Building2, Workflow, Network, Compass]

/**
 * The Software Solutions section. On the home page it is a section; the Software Solutions page
 * reuses this same component as its hero (`hero`), so the two never drift apart. As a hero it only:
 * renders the heading as the page's h1, adds room for the fixed header, and takes the page's own
 * copy and actions. Everything else (layout, type, illustration, motion) is identical.
 */
export default function SoftwareSection({ hero = false, label, title, lead, actions, capabilities = true }) {
  const { t } = useTranslation('home')
  const caps = t('software.caps', { returnObjects: true }).map((c, i) => ({ ...c, icon: capIcons[i] }))
  const headingId = hero ? 'software-hero' : 'home-software'
  return (
    <section
      className="on-dark relative overflow-hidden bg-navy section-y"
      // Hero: the usual section spacing plus the height of the fixed header above it.
      style={hero ? { paddingTop: 'calc(clamp(5rem, 3.5rem + 6vw, 10rem) + 4.5rem)' } : undefined}
      aria-labelledby={headingId}
    >
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Stagger className="lg:col-span-5">
            <StaggerItem as="p" className="font-medium text-champagne">{label ?? t('software.label')}</StaggerItem>
            <StaggerItem as={hero ? 'h1' : 'h2'} id={headingId} className="text-h2 mt-3">{title ?? t('software.title')}</StaggerItem>
            <StaggerItem as="p" className="text-lead mt-6 text-white/80">{lead ?? t('software.lead')}</StaggerItem>
            <StaggerItem className="mt-10 flex flex-wrap gap-3">
              {actions ?? <Button to="/services/software-solutions" variant="champagne" size="lg">{t('software.cta')}</Button>}
            </StaggerItem>
          </Stagger>
          <FadeUp className="lg:col-span-7" y={40} duration={1.1}>
            <SoftwarePlatform />
          </FadeUp>
        </div>
        {capabilities && (
          <Stagger as="ul" stagger={0.07} className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {caps.map((c) => (
              <StaggerItem as="li" key={c.t} y={16} className="group relative bg-navy p-7 transition-colors duration-500 hover:bg-[#2a4054]">
                <span aria-hidden className="absolute inset-x-7 top-0 h-px origin-left scale-x-0 bg-champagne transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                <c.icon aria-hidden strokeWidth={1.6} className="size-6 text-champagne transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
                <h3 className="mt-5 text-[1.08rem] font-semibold">{c.t}</h3>
                <p className="mt-1.5 text-white/70">{c.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  )
}
