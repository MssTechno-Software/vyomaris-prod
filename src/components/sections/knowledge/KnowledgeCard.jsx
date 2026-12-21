import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import KnowledgeArt from '../../illustrations/KnowledgeArt'
import { formatDate } from '../../../lib/format'

/** Topic and format, as two quiet labels. */
export function KnowledgeMeta({ entry, dark = false }) {
  const { t } = useTranslation('knowledge')
  return (
    <p className="flex flex-wrap items-center gap-2 text-[0.8rem] font-medium">
      <span className={`rounded-full px-2.5 py-1 ${dark ? 'bg-white/12 text-champagne ring-1 ring-white/15' : 'bg-white/80 text-gold-ink ring-1 ring-ink/10'}`}>{t(`topics.${entry.topic}`)}</span>
      <span className={`rounded-full px-2.5 py-1 ${dark ? 'text-white/75 ring-1 ring-white/15' : 'text-slate ring-1 ring-ink/10'}`}>{t(`formats.${entry.format}`)}</span>
    </p>
  )
}

/** "Editorial sample · Not yet published" and reading time: honest metadata where a date would go. */
export function KnowledgeStatus({ entry, className = '' }) {
  const { t } = useTranslation('knowledge')
  return (
    <p className={`text-[0.85rem] text-slate ${className}`}>
      {entry.date ? <time dateTime={entry.date}>{formatDate(entry.date)}</time> : t('status')}
      <span aria-hidden> · </span>
      {t('common:readingTime', { count: entry.readingMinutes })}
    </p>
  )
}

/**
 * A Knowledge Lab piece as a Liquid Glass card. The whole card is one link (its name is the title);
 * "Read more" is its visible affordance.
 */
export default function KnowledgeCard({ entry, headingLevel: H = 'h3' }) {
  const { t } = useTranslation('knowledge')
  return (
    <Link
      to={`/insights/knowledge-lab/${entry.slug}`}
      className="glass-soft group flex h-full flex-col overflow-hidden rounded-[1.5rem] p-2 transition-[transform,box-shadow,background-color] duration-500 ease-out-expo hover:-translate-y-1 hover:bg-white/75 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_24px_48px_-24px_rgb(32_44_48/0.35)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem]">
        <KnowledgeArt topic={entry.topic} className="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        <KnowledgeMeta entry={entry} />
        <H className="mt-4 font-[family-name:var(--font-display)] text-[1.4rem] font-[420] leading-snug tracking-[-0.015em] transition-colors duration-300 group-hover:text-forest">{entry.title}</H>
        <p className="mt-2.5 text-[0.96rem] text-slate">{entry.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6">
          <KnowledgeStatus entry={entry} />
          <span className="inline-flex items-center gap-1 text-[0.92rem] font-medium text-forest">
            {t('readMore')}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}
