import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { PlaceholderNote } from '../../common/Placeholder'
import KnowledgeCard from '../knowledge/KnowledgeCard'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'
import { useKnowledgeLab } from '../../../i18n/content'

/**
 * Knowledge Lab on the home page, after the Insights articles and before the closing CTA.
 * Research and perspectives rather than services: the featured piece plus two from other topics.
 */
export default function KnowledgeLabPreview() {
  const { t } = useTranslation('home')
  const entries = useKnowledgeLab()
  const featured = entries.find((e) => e.featured) ?? entries[0]
  const picks = [featured, ...entries.filter((e) => e !== featured && e.topic !== featured.topic)].slice(0, 3)
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--color-sage),var(--color-ivory))] section-y" aria-labelledby="home-kl">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[8%] top-[10%] h-[34rem] w-[42rem] animate-[drift_22s_ease-in-out_infinite] bg-[radial-gradient(closest-side,rgb(216_188_138/0.30),transparent)]" />
        <div className="absolute -right-[10%] bottom-[5%] h-[34rem] w-[42rem] animate-[drift_26s_ease-in-out_infinite_reverse] bg-[radial-gradient(closest-side,rgb(23_75_67/0.12),transparent)]" />
      </div>
      <div className="container-x">
        <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[0.95rem] font-medium text-gold-ink">
              <span aria-hidden className="h-px w-8 bg-gold-ink/50" />
              {t('knowledgeLab.label')}
            </p>
            <h2 id="home-kl" className="text-h2 mt-4">{t('knowledgeLab.title')}</h2>
            <p className="mt-5 text-slate">{t('knowledgeLab.lead')}</p>
            <PlaceholderNote className="mt-6">{t('knowledge:hero.note')}</PlaceholderNote>
          </div>
          <Link to="/insights/knowledge-lab" className="group inline-flex shrink-0 items-center gap-1.5 font-medium text-forest">
            <span className="underline decoration-champagne decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover:decoration-forest">{t('knowledgeLab.cta')}</span>
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeUp>
        <Stagger as="ul" stagger={0.1} className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {picks.map((e) => (
            <StaggerItem as="li" key={e.slug} y={28}><KnowledgeCard entry={e} /></StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
