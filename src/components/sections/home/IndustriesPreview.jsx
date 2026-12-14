import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'
import { useIndustries } from '../../../i18n/content'

const chip = ['bg-sage text-forest', 'bg-champagne-soft text-gold-ink', 'bg-[#dfe6ec] text-navy']

export default function IndustriesPreview() {
  const { t } = useTranslation('home')
  const industries = useIndustries()
  return (
    <section className="bg-paper section-y" aria-labelledby="ind-heading">
      <div className="container-x">
        <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="ind-heading" className="text-h2">{t('industries.title')}</h2>
            <p className="mt-5 text-slate">{t('industries.lead')}</p>
          </div>
          <Link to="/industries" className="font-medium text-forest underline decoration-champagne decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-forest">{t('industries.link')}</Link>
        </FadeUp>
        <Stagger as="ul" stagger={0.08} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <StaggerItem as="li" key={ind.id}>
              <Link to={`/industries#${ind.id}`} className="group relative flex h-full gap-5 rounded-[1.25rem] border border-line bg-paper p-6 transition-[border-color,background-color,box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-forest/30 hover:bg-ivory hover:shadow-soft">
                <span className={`grid size-12 shrink-0 place-items-center rounded-xl transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:-rotate-6 group-hover:bg-forest group-hover:text-white ${chip[i % 3]}`}><ind.icon aria-hidden strokeWidth={1.6} className="size-6" /></span>
                <span className="pr-4">
                  <span className="block text-[1.1rem] font-semibold tracking-[-0.01em]">{ind.name}</span>
                  <span className="mt-1.5 block text-[0.95rem] text-slate">{ind.summary}</span>
                </span>
                <ArrowRight aria-hidden className="absolute right-5 top-6 size-4 -translate-x-2 text-forest opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
