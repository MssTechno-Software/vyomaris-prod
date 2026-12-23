import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, Landmark, Sprout, Compass } from 'lucide-react'
import Button from '../../ui/Button'
import { Stagger, StaggerItem } from '../../motion/InView'
import WaveLines from '../../visuals/home/WaveLines'

const PAGE = '/services/startup-grants-funding'
const cards = [
  { icon: Landmark, to: `${PAGE}?type=grant#programmes` },
  { icon: Sprout, to: `${PAGE}?type=equity#programmes` },
  { icon: Compass, to: `${PAGE}#documents` },
]

const tiles = ['tile-gold', '', 'tile-navy']

/**
 * Startup Investment, Grants & Funding on the home page: the second practice, between SR&ED and
 * corporate finance. Pale gold, with the logo's two ribbons turning behind three glass cards.
 */
export default function FundingSection() {
  const { t } = useTranslation('home')
  const copy = t('funding.cards', { returnObjects: true })
  return (
    <section className="relative isolate overflow-hidden ground-sand section-y" aria-labelledby="home-grants">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[12%] top-[4%] h-[36rem] w-[44rem] animate-[drift_22s_ease-in-out_infinite] bg-[radial-gradient(closest-side,rgb(255_255_255/0.75),transparent)]" />
        <WaveLines className="absolute inset-0 h-full w-full" />
      </div>
      <div className="container-x">
        <Stagger className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <StaggerItem as="p" className="flex items-center gap-3 text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-gold-ink">
              <span aria-hidden className="h-px w-8 bg-gold-ink/50" />
              {t('funding.label')}
            </StaggerItem>
            <StaggerItem as="h2" id="home-grants" className="text-h2 mt-4 leading-[1.06]">{t('funding.title')}</StaggerItem>
          </div>
          <StaggerItem as="p" className="text-lead text-slate lg:col-span-5">{t('funding.lead')}</StaggerItem>
        </Stagger>

        <Stagger as="ul" stagger={0.1} className="mt-14 grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <StaggerItem as="li" key={c.to} y={24}>
              <Link to={c.to} className="glass group flex h-full flex-col rounded-[1.6rem] p-7 transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.95),0_1px_2px_rgb(22_56_107/0.06),0_30px_56px_-28px_rgb(22_56_107/0.45)]">
                <span className={`tile size-12 ${tiles[i]}`}>
                  <c.icon aria-hidden strokeWidth={1.6} className="size-6" />
                </span>
                <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.01em]">{copy[i].title}</h3>
                <p className="mt-2.5 text-slate">{copy[i].text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-7 font-medium text-blue-ink">
                  <span className="link-sweep">{copy[i].link}</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Stagger className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <StaggerItem className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to={PAGE} size="lg" arrow>{t('funding.cta')}</Button>
            <Link to="/contact?service=grants&intent=consultation" className="group inline-flex items-center gap-1.5 font-medium text-blue-ink">
              <span className="link-sweep">{t('funding.secondary')}</span>
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </StaggerItem>
          <StaggerItem as="p" className="max-w-[32rem] text-sm text-slate">{t('funding.note')}</StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
