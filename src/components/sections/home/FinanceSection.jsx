import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Button from '../../ui/Button'
import { Stagger, StaggerItem } from '../../motion/InView'
import { financeAreas } from '../../../data/financeAreas'

/**
 * Corporate Finance Advisory on the home page: the third practice, closing the services run
 * (SR&ED → funding → finance). Ivory with soft brand light so its Liquid Glass tiles
 * have colour to refract; text always sits on a near-opaque surface.
 */
export default function FinanceSection() {
  const { t } = useTranslation('home')
  const areas = t('finance.areas', { returnObjects: true })
  return (
    <section className="relative isolate overflow-hidden bg-ivory section-y" aria-labelledby="home-finance">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[12%] top-[6%] h-[38rem] w-[46rem] animate-[drift_20s_ease-in-out_infinite] bg-[radial-gradient(closest-side,rgb(23_61_70/0.16),transparent)]" />
        <div className="absolute -left-[10%] bottom-[0%] h-[34rem] w-[40rem] animate-[drift_24s_ease-in-out_infinite_reverse] bg-[radial-gradient(closest-side,rgb(216_188_138/0.32),transparent)]" />
      </div>
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
        <Stagger className="lg:col-span-5">
          <StaggerItem as="p" className="flex items-center gap-3 text-[0.95rem] font-medium text-gold-ink">
            <span aria-hidden className="h-px w-8 bg-gold-ink/50" />
            {t('finance.label')}
          </StaggerItem>
          <StaggerItem as="h2" id="home-finance" className="text-h2 mt-4 leading-[1.06]">{t('finance.title')}</StaggerItem>
          <StaggerItem as="p" className="text-lead mt-6 max-w-[34rem] text-slate">{t('finance.lead')}</StaggerItem>
          <StaggerItem as="p" className="mt-6 max-w-[34rem] border-l-2 border-champagne pl-4 text-slate">{t('finance.note')}</StaggerItem>
          <StaggerItem className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/services/corporate-finance" size="lg">{t('finance.cta')}</Button>
            <Link to="/contact?service=finance" className="group inline-flex items-center gap-1.5 font-medium text-forest">
              <span className="link-sweep">{t('finance.secondary')}</span>
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </StaggerItem>
        </Stagger>

        <Stagger as="ul" stagger={0.07} className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {financeAreas.map((a, i) => {
            const [title, line] = areas[i]
            return (
              <StaggerItem as="li" key={a.id} y={20}>
                <Link
                  to={`/services/corporate-finance#finance-${a.id}`}
                  className="glass group flex h-full gap-4 rounded-[1.35rem] p-5 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_24px_48px_-22px_rgb(16_55_47/0.4)]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal text-champagne transition-transform duration-500 ease-out-expo group-hover:-rotate-6">
                    <a.icon aria-hidden strokeWidth={1.7} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="block text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-ink">{title}</span>
                      <ArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 text-forest opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </span>
                    <span className="mt-1.5 block text-[0.93rem] leading-snug text-slate">{line}</span>
                  </span>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
