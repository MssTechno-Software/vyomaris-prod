import { useTranslation } from 'react-i18next'
import { Link2, Scale, FileCheck2 } from 'lucide-react'
import { Stagger, StaggerItem } from '../../motion/InView'

const icons = [Scale, Link2, FileCheck2]
const tiles = ['', 'tile-gold', 'tile-navy']

export default function Intro() {
  const { t } = useTranslation('home')
  const links = t('intro.links', { returnObjects: true }).map((l, i) => ({ ...l, icon: icons[i] }))
  return (
    <section className="bg-paper pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Stagger className="lg:col-span-5">
          <StaggerItem as="h2" className="text-h2">{t('intro.title')}</StaggerItem>
          <StaggerItem as="p" className="text-lead mt-6 text-slate">{t('intro.lead')}</StaggerItem>
        </Stagger>
        <Stagger as="ul" stagger={0.12} className="grid gap-4 lg:col-span-7">
          {links.map((l, i) => (
            <StaggerItem as="li" key={l.title} className="card card-hover group grid grid-cols-[3rem_1fr] gap-5 rounded-[1.4rem] p-6">
              <span className={`tile size-12 ${tiles[i]}`}><l.icon aria-hidden className="size-5" /></span>
              <div>
                <h3 className="text-[1.12rem] font-semibold tracking-[-0.01em]">{l.title}</h3>
                <p className="mt-1.5 text-slate">{l.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
