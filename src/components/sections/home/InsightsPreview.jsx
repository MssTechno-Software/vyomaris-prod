import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import useAsync from '../../../hooks/useAsync'
import { listInsights, useLocalizedInsights } from '../../../services/insights'
import { formatDate } from '../../../lib/format'
import { motion } from 'motion/react'
import ArticleArt from '../../illustrations/ArticleArt'
import { FadeUp, Stagger, StaggerItem, EASE } from '../../motion/InView'

export default function InsightsPreview() {
  const { t } = useTranslation('home')
  const { status, data } = useAsync(() => listInsights(), [])
  const articles = useLocalizedInsights(data)
  const [lead, ...rest] = articles?.slice(0, 3) ?? []
  return (
    <section className="bg-paper section-y" aria-labelledby="ins-heading"><div className="container-x">
      <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="ins-heading" className="text-h2">{t('insights.title')}</h2>
          <p className="mt-4 text-slate">{t('insights.lead')}</p>
        </div>
        <Link to="/insights" className="font-medium text-blue-ink underline decoration-gold decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-blue-ink">{t('insights.all')}</Link>
      </FadeUp>
      {status === 'loading' && <div aria-busy="true" className="mt-14 h-80 animate-pulse rounded-[1.75rem] bg-mist" />}
      {status === 'error' && <p className="mt-14 text-slate">{t('insights.error')}</p>}
      {lead && (
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Link to={`/insights/${lead.slug}`} className="group lg:col-span-7">
            {/* Image reveal: the frame fades up while the photo settles from a slight zoom */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE }}
              className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]"
            >
              <motion.div
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.8, ease: EASE }}
                className="absolute inset-0"
              >
                <ArticleArt category={lead.category} className="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]" />
              </motion.div>
            </motion.div>
            <FadeUp delay={0.1}>
              <p className="mt-6 text-sm text-gold-ink">{t(`common:categories.${lead.category}`)}</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.6rem,1.2rem+1.2vw,2.3rem)] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-300 group-hover:text-blue-ink">{lead.title}</h3>
              <p className="mt-3 max-w-xl text-slate">{lead.excerpt}</p>
            </FadeUp>
          </Link>
          <Stagger as="ul" delay={0.2} stagger={0.12} className="divide-y divide-line border-y border-line lg:col-span-5 lg:self-start">
            {rest.map((a) => (
              <StaggerItem as="li" y={16} key={a.slug}>
                <Link to={`/insights/${a.slug}`} className="group block py-7">
                  <p className="text-sm text-gold-ink">{t(`common:categories.${a.category}`)}</p>
                  <h3 className="mt-2 text-[1.2rem] font-medium leading-snug tracking-[-0.015em] transition-colors duration-300 group-hover:text-blue-ink"><span className="link-sweep">{a.title}</span></h3>
                  <p className="mt-2 text-sm text-slate">{!a.isSample && `${a.date ? formatDate(a.date) : t('common:published')} · `}{t('common:readingTime', { count: a.readingMinutes })}</p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      )}
      </div>
    </section>
  )
}

