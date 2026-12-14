import { useTranslation } from 'react-i18next'
import { BadgeCheck, Cloud, Database, Monitor, Plug, Server } from 'lucide-react'
import Placeholder from '../../common/Placeholder'
import { Stagger, StaggerItem } from '../../motion/InView'

/* Six capability cards: what we build, and the technologies we build it with. */
const cards = [
  { id: 'frontend', icon: Monitor },
  { id: 'backend', icon: Server },
  { id: 'data', icon: Database },
  { id: 'cloud', icon: Cloud },
  { id: 'integration', icon: Plug },
  { id: 'quality', icon: BadgeCheck, dark: true }, // quality runs through everything, so it carries the accent
]

export default function TechCapabilities({ children }) {
  const { t } = useTranslation('services')
  const L = t('software.tech.layers', { returnObjects: true })

  return (
    <section className="bg-paper section-y" aria-labelledby="tech-h">
      <div className="container-x">
        <Stagger className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <StaggerItem as="p" className="font-medium text-gold-ink">{t('software.tech.eyebrow')}</StaggerItem>
            <StaggerItem as="h2" id="tech-h" className="text-h2 mt-3">{t('software.tech.title')}</StaggerItem>
          </div>
          <StaggerItem as="div" className="lg:col-span-5">
            <p className="text-lead text-slate">{t('software.tech.lead')}</p>
            <p className="mt-4 text-sm text-slate"><Placeholder>{t('software.tech.placeholder')}</Placeholder></p>
          </StaggerItem>
        </Stagger>

        <Stagger as="ul" stagger={0.08} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {cards.map(({ id, icon: Icon, dark }) => {
            const d = L[id]
            return (
              <StaggerItem
                as="li"
                key={id}
                y={20}
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 transition-[translate,box-shadow,background-color] duration-500 ease-out-expo hover:-translate-y-1 motion-reduce:hover:translate-y-0 xl:p-8 ${
                  dark
                    ? 'on-dark bg-[linear-gradient(155deg,var(--color-teal)_0%,var(--color-teal-deep)_100%)] text-white shadow-[0_24px_48px_-32px_rgb(15_44_51/0.7)] ring-1 ring-white/10 hover:shadow-[0_34px_64px_-30px_rgb(15_44_51/0.8)]'
                    : 'bg-ivory shadow-[0_1px_2px_rgb(32_44_48/0.04)] ring-1 ring-[rgb(32_44_48/0.07)] hover:bg-white hover:shadow-[0_30px_60px_-34px_rgb(32_44_48/0.35)] hover:ring-champagne/60'
                }`}
              >
                {dark && <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.12),transparent)]" />}
                <span
                  className={`relative grid size-12 place-items-center rounded-2xl transition-[transform,background-color,color] duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-105 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100 ${
                    dark ? 'bg-champagne text-ink' : 'bg-white text-forest ring-1 ring-[rgb(32_44_48/0.08)] group-hover:bg-champagne-soft'
                  }`}
                >
                  <Icon aria-hidden className="size-[1.375rem]" strokeWidth={1.6} />
                </span>
                <h3 className={`relative mt-7 text-[1.3rem] font-semibold tracking-[-0.015em] ${dark ? 'text-white' : 'text-ink'}`}>{d.title}</h3>
                <p className={`relative mb-7 mt-2.5 text-[0.98rem] leading-relaxed ${dark ? 'text-white/75' : 'text-slate'}`}>{d.text}</p>
                <ul aria-label={d.title} className={`relative mt-auto flex flex-wrap gap-1.5 border-t pt-5 ${dark ? 'border-white/12' : 'border-[rgb(32_44_48/0.08)]'}`}>
                  {d.tech.map((x) => (
                    <li
                      key={x}
                      className={`rounded-full px-3 py-1 text-[0.82rem] transition-colors duration-500 ${
                        dark ? 'bg-white/10 text-white/90 ring-1 ring-white/15' : 'bg-white text-ink ring-1 ring-[rgb(32_44_48/0.09)] group-hover:ring-champagne/50'
                      }`}
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            )
          })}
        </Stagger>
        {children}
      </div>
    </section>
  )
}
