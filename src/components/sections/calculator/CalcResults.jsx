import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { AlertTriangle, CheckCircle2, Info, PencilLine, RefreshCw, RotateCcw } from 'lucide-react'
import Button from '../../ui/Button'
import { CHECKED, FEDERAL } from '../../../lib/sred/rules'
import { formatDate } from '../../../lib/format'
import { EASE, useCountUp, useFormat } from './shared'

// Assumptions whose underlying rule could not be fully confirmed from an official source.
const CONFIRM = new Set(['contract', 'provincialAssistance', 'phaseOut', 'quebec', 'bcLimit', 'skLimit', 'ontarioPhaseOut', 'albertaPhaseOut'])

/** Federal / provincial split as a ring. */
function Donut({ fedShare, label }) {
  const reduce = useReducedMotion()
  const C = 2 * Math.PI * 42
  const fed = C * fedShare
  const arc = (len, offset, color, delay) => (
    <motion.circle
      cx="50" cy="50" r="42" fill="none" stroke={color} strokeWidth="9" strokeLinecap="butt"
      strokeDashoffset={-offset} transform="rotate(-90 50 50)"
      initial={reduce ? false : { strokeDasharray: `0 ${C}` }}
      animate={{ strokeDasharray: `${len} ${C}` }}
      transition={{ duration: 1.3, delay, ease: EASE }}
    />
  )
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={label} className="size-36 shrink-0 sm:size-40">
      <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="9" />
      {fed > 0 && arc(fed, 0, '#ffffff', 0.2)}
      {C - fed > 0.5 && arc(C - fed, fed, '#d8bc8a', 0.45)}
    </svg>
  )
}

function Bar({ share, tone, delay }) {
  const reduce = useReducedMotion()
  return (
    <div aria-hidden className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink/6">
      <motion.div
        className={`h-full rounded-full ${tone === 'fed' ? 'bg-forest' : 'bg-champagne'}`}
        initial={reduce ? false : { width: 0 }}
        animate={{ width: `${Math.max(2, share * 100)}%` }}
        transition={{ duration: 1, delay, ease: EASE }}
      />
    </div>
  )
}

const card = 'rounded-[1.5rem] bg-white/75 p-6 ring-1 ring-ink/6 sm:p-7'
const h4 = 'text-[1.05rem] font-semibold tracking-[-0.01em] text-ink'

export default function CalcResults({ r, onEdit, onRecalc, onReset }) {
  const { t } = useTranslation('calculator')
  const f = useFormat()
  const total = useCountUp(r.total, { duration: 1.4 })
  const pname = r.province ? t(`provinces.${r.province}`) : ''
  const fedShare = r.total > 0 ? r.federal.total / r.total : 1
  const lowShare = r.range.high > 0 ? r.range.low / r.range.high : 0
  const ex = r.expenditures

  const lines = [
    r.federal.enhanced > 0 && { key: 'enhanced', label: t('results.lines.enhanced'), amount: r.federal.enhanced, detail: t('results.of', { rate: f.pct(FEDERAL.enhancedRate), base: f.money(r.federal.enhancedBase) }), tone: 'fed' },
    r.federal.basic > 0 && { key: 'basic', label: t('results.lines.basic'), amount: r.federal.basic, detail: t('results.of', { rate: f.pct(FEDERAL.basicRate), base: f.money(r.federal.basicBase) }), tone: 'fed' },
    ...r.provincial.lines.filter((l) => l.amount > 0).map((l) => ({
      key: l.id,
      label: t(`results.lines.${l.id}`, { name: pname }),
      amount: l.amount,
      detail: l.rate ? t('results.of', { rate: f.pct(l.rate), base: f.money(l.base) }) : null,
      tone: 'prov',
    })),
  ].filter(Boolean)
  const max = Math.max(1, ...lines.map((l) => l.amount))

  const spendRows = [
    ['salaries', ex.salaries],
    ['proxy', ex.proxy],
    ex.materials > 0 && ['materials', ex.materials],
    ex.contractorsEntered > 0 && ['contracts', ex.contracts],
    ex.capitalEntered > 0 && (ex.capital > 0 ? ['capital', ex.capital] : ['capitalExcluded', 0]),
    ex.assistance > 0 && ['assistance', -ex.assistance],
  ].filter(Boolean)

  return (
    <div className="space-y-4">
      {/* Headline figure */}
      <div className="on-dark relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,var(--color-teal),var(--color-teal-deep))] p-6 text-white shadow-[0_30px_60px_-36px_rgb(15_44_51/0.9)] sm:p-8">
        <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.2),transparent)]" />
        <p role="status" className="sr-only">{t('results.total')}: {f.money(r.total)}</p>
        <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div aria-hidden>
            <p className="text-sm text-white/70">{t('results.total')}</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-[clamp(2.7rem,2rem+2.6vw,4.2rem)] leading-none tracking-[-0.02em] tabular-nums">{f.money(total)}</p>
          </div>
          <div className="flex items-center gap-5">
            <Donut fedShare={fedShare} label={`${t('results.federal')} ${f.money(r.federal.total)}, ${t('results.provincial')} ${f.money(r.provincial.total)}`} />
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="flex items-center gap-2 text-white/70"><span aria-hidden className="size-2.5 rounded-full bg-white" />{t('results.federal')}</dt>
                <dd className="mt-0.5 text-[1.05rem] font-medium tabular-nums">{f.money(r.federal.total)}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-white/70"><span aria-hidden className="size-2.5 rounded-full bg-champagne" />{t('results.provincial')}</dt>
                <dd className="mt-0.5 text-[1.05rem] font-medium tabular-nums">{f.money(r.provincial.total)}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Range: cash refund → total including credits that only reduce tax */}
        <div className="relative mt-8">
          <p className="text-sm text-white/70">{t('results.range')}</p>
          <div aria-hidden className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/10">
            <motion.span className="h-full bg-champagne" initial={{ width: 0 }} animate={{ width: `${lowShare * 100}%` }} transition={{ duration: 1.2, delay: 0.3, ease: EASE }} />
            <motion.span className="h-full bg-champagne/35" initial={{ width: 0 }} animate={{ width: `${(1 - lowShare) * 100}%` }} transition={{ duration: 1.2, delay: 0.5, ease: EASE }} />
          </div>
          <div className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm">
            <p><span className="text-white/65">{t('results.rangeLow')}</span> <span className="font-medium tabular-nums">{f.money(r.range.low)}</span></p>
            <p><span className="text-white/65">{t('results.rangeHigh')}</span> <span className="font-medium tabular-nums">{f.money(r.range.high)}</span></p>
          </div>
        </div>
      </div>

      {/* Refundable vs non-refundable */}
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ['refundable', r.refundable],
          ['nonRefundable', r.nonRefundable],
        ].map(([k, amount]) => (
          <div key={k} className={card}>
            <p className="text-sm text-slate">{t(`results.${k}`)}</p>
            <p className="mt-1 text-[1.6rem] font-semibold tracking-[-0.02em] tabular-nums text-ink">{f.money(amount)}</p>
            <p className="mt-1 text-sm text-slate">{t(`results.${k}Hint`)}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {/* Credit breakdown */}
        <section className={card} aria-labelledby="res-break">
          <h4 id="res-break" className={h4}>{t('results.breakdownTitle')}</h4>
          <ul className="mt-5 space-y-5">
            {lines.map((l, i) => (
              <li key={l.key}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[0.95rem] leading-snug text-ink">{l.label}</span>
                  <span className="shrink-0 font-medium tabular-nums text-ink">{f.money(l.amount)}</span>
                </div>
                {l.detail && <p className="mt-0.5 text-sm text-slate">{l.detail}</p>}
                <Bar share={l.amount / max} tone={l.tone} delay={0.2 + i * 0.1} />
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-2 border-t border-line pt-4 text-sm text-slate">
            <p>{r.federal.limit > 0 ? t('results.limit', { amount: f.money(r.federal.limit) }) : t('results.noLimit')}</p>
            {r.provincial.kind === 'none' && <p>{t('results.noProvincial', { name: pname })}</p>}
            {r.provincial.kind === 'unverified' && <p className="text-gold-ink">{t('results.quebec')}</p>}
          </div>
        </section>

        {/* Expenditure summary */}
        <section className={card} aria-labelledby="res-spend">
          <h4 id="res-spend" className={h4}>{t('results.spendTitle')}</h4>
          <dl className="mt-5 text-[0.95rem]">
            <div className="flex justify-between gap-4 pb-3 text-slate">
              <dt>{t('results.spend.entered')}</dt>
              <dd className="tabular-nums">{f.money(ex.totalEntered)}</dd>
            </div>
            {spendRows.map(([k, amount]) => (
              <div key={k} className="flex justify-between gap-4 border-t border-dashed border-line py-2.5">
                <dt className={k === 'capitalExcluded' ? 'text-slate line-through decoration-slate/40' : 'text-ink'}>{t(`results.spend.${k}`)}</dt>
                <dd className="tabular-nums text-ink">{amount < 0 ? `− ${f.money(-amount)}` : f.money(amount)}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 border-t border-ink/20 pt-3 font-semibold">
              <dt>{t('results.spend.qualified')}</dt>
              <dd className="tabular-nums">{f.money(ex.qualified)}</dd>
            </div>
            {r.provincial.total > 0 && (
              <div className="flex justify-between gap-4 pt-2 text-sm text-slate">
                <dt>{t('results.spend.federalBase')}</dt>
                <dd className="tabular-nums">{f.money(r.federal.qualified)}</dd>
              </div>
            )}
          </dl>
        </section>
      </div>

      {/* Assumptions and notes */}
      <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
        <section className={card} aria-labelledby="res-assume">
          <h4 id="res-assume" className={h4}>{t('results.assumptionsTitle')}</h4>
          <ul className="mt-4 divide-y divide-line">
            {r.flags.map((flag) => {
              const confirm = CONFIRM.has(flag)
              const Icon = confirm ? AlertTriangle : CheckCircle2
              return (
                <li key={flag} className="flex gap-3 py-3 text-[0.92rem] leading-relaxed text-ink/85">
                  <Icon aria-hidden className={`mt-0.5 size-4 shrink-0 ${confirm ? 'text-gold-ink' : 'text-emerald-ink'}`} />
                  <span>
                    {t(`results.flags.${flag}`)}
                    {confirm && <span className="mt-1.5 block w-fit rounded-full bg-champagne-soft px-2 py-0.5 text-[0.72rem] font-medium text-gold-ink">{t('results.confirm')}</span>}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
        <section className={`${card} bg-sage/70`} aria-labelledby="res-notes">
          <h4 id="res-notes" className={h4}>{t('results.notesTitle')}</h4>
          <ul className="mt-4 space-y-3 text-[0.92rem] leading-relaxed text-ink/85">
            {t('results.notes', { returnObjects: true }).map((n) => (
              <li key={n} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" />{n}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Next step */}
      <div className="on-dark grid gap-6 rounded-[1.75rem] bg-forest p-6 text-white sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h4 className="font-[family-name:var(--font-display)] text-[1.7rem] font-[500] leading-tight">{t('results.ctaTitle')}</h4>
          <p className="mt-2 max-w-xl text-white/80">{t('results.ctaText')}</p>
        </div>
        <Button to="/contact?intent=consultation&service=sred" variant="champagne" size="lg" arrow>{t('results.ctaButton')}</Button>
      </div>

      <div className="flex flex-wrap gap-2.5 pt-1">
        <Button variant="secondary" onClick={onEdit}><span className="inline-flex items-center gap-2"><PencilLine aria-hidden className="size-4" />{t('form.edit')}</span></Button>
        <Button variant="secondary" onClick={onRecalc}><span className="inline-flex items-center gap-2"><RefreshCw aria-hidden className="size-4" />{t('form.recalculate')}</span></Button>
        <Button variant="secondary" onClick={onReset}><span className="inline-flex items-center gap-2"><RotateCcw aria-hidden className="size-4" />{t('form.reset')}</span></Button>
      </div>

      <div className="flex gap-3 rounded-2xl bg-white/60 p-4 text-sm leading-relaxed text-slate ring-1 ring-ink/6">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-forest" />
        <p>
          {t('results.disclaimer')} {t('results.sources', { date: formatDate(CHECKED) })}{' '}
          <a href={FEDERAL.source} target="_blank" rel="noopener noreferrer" className="text-forest underline decoration-forest/30 underline-offset-2 hover:decoration-forest">{t('results.sourcesLink')}</a>
        </p>
      </div>
    </div>
  )
}
