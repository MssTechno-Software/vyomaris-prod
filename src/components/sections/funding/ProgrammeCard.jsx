import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { currentLanguage } from '../../../i18n'
import { formatDate } from '../../../lib/format'

const badgeTone = {
  grant: 'bg-forest text-white',
  loan: 'bg-champagne text-ink',
  repayable: 'bg-champagne-soft text-ink ring-1 ring-gold-ink/25',
  equity: 'bg-teal text-white',
}
const statusDot = { open: 'bg-emerald', local: 'bg-champagne', confirm: 'bg-champagne', closed: 'bg-danger', indirect: 'bg-slate' }

function useAmount({ fundingAmount: a, currency }) {
  const { t } = useTranslation('funding')
  if (!a) return t('card.amountNone')
  const fmt = (n) => new Intl.NumberFormat(currentLanguage().locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(n)
  return a.min ? t('card.range', { min: fmt(a.min), max: fmt(a.max) }) : t('card.upTo', { max: fmt(a.max) })
}

function Fact({ label, children, className = '' }) {
  return (
    <div className={className}>
      <dt className="text-[0.82rem] font-medium text-slate">{label}</dt>
      <dd className="mt-0.5 leading-snug">{children}</dd>
    </div>
  )
}

/** One funding programme: what it is and what it costs up front, the rest behind a native disclosure. */
export default function ProgrammeCard({ programme: p }) {
  const { t } = useTranslation('funding')
  const copy = t(`items.${p.id}`, { returnObjects: true })
  const amount = useAmount(p)
  return (
    <article aria-labelledby={`fp-${p.id}`} className="glass-strong flex flex-col rounded-[1.6rem] p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className={`rounded-full px-3 py-1 text-[0.8rem] font-medium ${badgeTone[p.fundingType]}`}>{t(`card.badge.${p.fundingType}`)}</span>
        <span className="inline-flex items-center gap-2 text-[0.86rem] font-medium text-ink">
          <span aria-hidden className={`size-2 rounded-full ${statusDot[p.applicationStatus]}`} />
          {t(`finder.options.status.${p.applicationStatus}`)}
        </span>
      </div>
      <h4 id={`fp-${p.id}`} className="mt-5 text-[1.2rem] font-semibold leading-snug tracking-[-0.01em]">{copy.name}</h4>
      <p className="mt-1 text-[0.92rem] text-gold-ink">{copy.provider}</p>
      <p className="mt-3 text-slate">{copy.description}</p>

      <dl className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
        <Fact label={t('card.amount')}><span className="font-semibold">{amount}</span></Fact>
        <Fact label={t('card.repayment')}><span className="text-[0.95rem]">{copy.repayment}</span></Fact>
      </dl>

      <details className="group/d mt-5 border-t border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-forest [&::-webkit-details-marker]:hidden">
          <span>{t('card.details')}<span className="sr-only">: {copy.name}</span></span>
          <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-open/d:rotate-180" />
        </summary>
        <div className="pb-5 text-[0.95rem]">
          <p className="text-[0.82rem] font-medium text-slate">{t('card.eligibility')}</p>
          <ul className="mt-2 grid gap-2">
            {copy.eligibility.map((e) => <li key={e} className="flex gap-2.5 leading-snug"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-ink" />{e}</li>)}
          </ul>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <Fact label={t('card.stages')}>{p.startupStages.map((s) => t(`finder.options.stage.${s}`)).join(', ')}</Fact>
            <Fact label={t('card.geography')}>{copy.geography}</Fact>
            <Fact label={t('card.industry')}>{t(`card.industries.${p.industries}`)}</Fact>
            <Fact label={t('card.deadline')}>{p.deadline ? formatDate(p.deadline) : copy.deadline}</Fact>
            <Fact label={t('card.source')} className="sm:col-span-2">{copy.sourceNotes}</Fact>
          </dl>
        </div>
      </details>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-5 text-[0.92rem]">
        <a href={p.officialUrl} target="_blank" rel="noopener noreferrer" aria-label={t('card.officialAria', { name: copy.name })} className="group inline-flex items-center gap-1 font-medium text-forest">
          <span className="link-sweep">{t('card.official')}</span>
          <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <span className="text-[0.86rem] text-slate">{t(p.verification === 'partial' ? 'card.partial' : 'card.verified', { date: formatDate(p.lastVerified) })}</span>
      </div>
    </article>
  )
}
