import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'

/** Illustrative funding roadmap: how different programs can line up with a software plan. */
const rowDefs = [
  { bar: [0, 3], tone: 'bg-emerald text-white' },
  { bar: [1, 4], tone: 'bg-forest text-white' },
  { bar: [1, 3], tone: 'bg-champagne text-ink' },
  { bar: [2, 4], tone: 'bg-navy text-white' },
]
const EASE = [0.16, 1, 0.3, 1]

/** `animated`: bars grow along the timeline in sequence when scrolled into view. */
export default function FundingRoadmap({ className = '', compact = false, animated = false }) {
  const { t } = useTranslation('home')
  const Fig = animated ? motion.figure : 'figure'
  const quarters = t('roadmap.quarters', { returnObjects: true })
  const copy = t('roadmap.rows', { returnObjects: true })
  const rows = rowDefs.map((r, i) => ({ ...r, ...copy[i] }))
  const figProps = animated ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.35 } } : {}
  return (
    <Fig className={`rounded-[1.75rem] bg-white p-6 shadow-soft ring-1 ring-ink/5 md:p-8 ${className}`} {...figProps}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold">{t('roadmap.title')}</p>
        <p className="text-sm text-slate">{t('roadmap.example')}</p>
      </div>
      <div className="mt-6 grid grid-cols-[7.5rem_repeat(4,1fr)] text-sm sm:grid-cols-[9.5rem_repeat(4,1fr)]">
        <span />
        {quarters.map((q) => <span key={q} className="border-l border-line pb-2 pl-2 text-slate">{q}</span>)}
        {rows.map((r, i) => (
          <div key={i} className="contents">
            <span className="flex items-center border-t border-line py-3 pr-3 font-medium leading-tight">{r.lane}</span>
            <div className="relative col-span-4 grid grid-cols-4 border-t border-line">
              {quarters.map((q) => <span key={q} className="border-l border-line" />)}
              {animated ? (
                <motion.span
                  className={`absolute top-1/2 origin-left truncate rounded-full px-3 py-1.5 text-[0.8rem] font-medium ${r.tone}`}
                  style={{ left: `calc(${(r.bar[0] / 4) * 100}% + 6px)`, width: `calc(${((r.bar[1] - r.bar[0]) / 4) * 100}% - 12px)`, translateY: '-50%' }}
                  variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1, transition: { delay: 0.25 + i * 0.16, duration: 1, ease: EASE } } }}
                >
                  <motion.span className="block truncate" variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.75 + i * 0.16, duration: 0.5 } } }}>{r.label}</motion.span>
                </motion.span>
              ) : (
                <span
                  className={`absolute top-1/2 -translate-y-1/2 truncate rounded-full px-3 py-1.5 text-[0.8rem] font-medium ${r.tone}`}
                  style={{ left: `calc(${(r.bar[0] / 4) * 100}% + 6px)`, width: `calc(${((r.bar[1] - r.bar[0]) / 4) * 100}% - 12px)` }}
                >
                  {r.label}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      {!compact && <figcaption className="mt-5 text-sm text-slate">{t('roadmap.caption')}</figcaption>}
    </Fig>
  )
}
