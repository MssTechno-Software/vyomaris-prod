import { useId, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, RotateCcw } from 'lucide-react'
import ProgrammeCard from './ProgrammeCard'
import Button from '../../ui/Button'
import { FadeUp } from '../../motion/InView'
import { fundingFilters, fundingProgrammes, filterProgrammes } from '../../../data/fundingProgrammes'

/** Filter bar and results. `filters` is owned by the page, so the category cards can preset it. */
export default function ProgrammeFinder({ filters, onChange }) {
  const { t } = useTranslation('funding')
  const uid = useId()
  const results = useMemo(() => filterProgrammes(fundingProgrammes, filters), [filters])
  const active = Object.values(filters).some(Boolean)
  return (
    <div>
      <div role="group" aria-labelledby={`${uid}-h`} className="glass-strong rounded-[1.75rem] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h3 id={`${uid}-h`} className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,1.25rem+0.9vw,2rem)] font-[460] leading-tight tracking-[-0.018em]">{t('finder.title')}</h3>
          <button type="button" onClick={() => onChange({})} disabled={!active} className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[0.92rem] font-medium text-forest transition-[background-color,opacity] hover:bg-sage disabled:pointer-events-none disabled:opacity-0 max-sm:disabled:hidden">
            <RotateCcw aria-hidden className="size-4" />{t('finder.reset')}
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(fundingFilters).map(([key, values]) => (
            <div key={key}>
              <label htmlFor={`${uid}-${key}`} className="text-[0.86rem] font-medium">{t(`finder.labels.${key}`)}</label>
              <div className="relative mt-1.5">
                <select
                  id={`${uid}-${key}`}
                  value={filters[key] ?? ''}
                  onChange={(e) => onChange({ ...filters, [key]: e.target.value })}
                  className={`h-12 w-full cursor-pointer appearance-none truncate rounded-xl bg-white pl-3.5 pr-9 text-[0.95rem] text-ink ring-1 transition-shadow focus:outline-none focus:ring-2 focus:ring-forest ${filters[key] ? 'ring-forest' : 'ring-line hover:ring-ink/25'}`}
                >
                  <option value="">{t('finder.any')}</option>
                  {values.map((v) => <option key={v} value={v}>{t(`finder.options.${key}.${v}`)}</option>)}
                </select>
                <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate" />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate">{t('finder.stageNote')}</p>
      </div>

      <p role="status" className="mt-8 font-medium">{t('finder.results', { count: results.length })}</p>
      {results.length ? (
        <ul className="mt-4 grid items-start gap-4 lg:grid-cols-2">
          {results.map((p) => <FadeUp as="li" key={p.id} y={18} duration={0.7}><ProgrammeCard programme={p} /></FadeUp>)}
        </ul>
      ) : (
        <div className="glass-strong mt-4 rounded-[1.6rem] px-6 py-12 text-center">
          <p className="text-[1.15rem] font-semibold">{t('finder.emptyTitle')}</p>
          <p className="mx-auto mt-2 max-w-xl text-slate">{t('finder.emptyBody')}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button onClick={() => onChange({})} variant="secondary">{t('finder.reset')}</Button>
            <Button to="/contact?service=grants">{t('finder.emptyCta')}</Button>
          </div>
        </div>
      )}
    </div>
  )
}
