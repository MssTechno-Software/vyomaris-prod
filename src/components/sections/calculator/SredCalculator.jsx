import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Check, CircleAlert, LockKeyhole } from 'lucide-react'
import Button from '../../ui/Button'
import { FadeUp, Stagger, StaggerItem } from '../../motion/InView'
import { estimateSred } from '../../../lib/sred/calculate'
import { parseAmount } from '../../../lib/sred/parse'
import { PROVINCE_CODES } from '../../../lib/sred/rules'
import CalcResults from './CalcResults'
import { ChoiceCards, EASE, MoneyField, Segmented, SelectField, useCountUp, useFormat } from './shared'

const MONEY = ['taxableCapital', 'priorTaxableIncome', 'albertaBase', 'salaries', 'contractors', 'materials', 'capital', 'assistance']
const SPEND = ['salaries', 'contractors', 'materials', 'capital']
const INITIAL = { province: '', corpType: 'ccpc', rules: 'new', qualifying: 'yes', ...Object.fromEntries(MONEY.map((k) => [k, ''])) }

/** Fields shown on each step for the current answers (hidden fields are neither validated nor used). */
function visibleFields(v) {
  return [
    ['province', 'taxableCapital', v.province === 'ON' && 'priorTaxableIncome', v.province === 'AB' && 'albertaBase'].filter(Boolean),
    [...SPEND, 'assistance', 'spend'],
  ]
}

function toEngine(v, p) {
  const fields = visibleFields(v)[0]
  const val = (k) => (fields.includes(k) || SPEND.includes(k) || k === 'assistance' ? (p[k].value ?? 0) : 0)
  return {
    province: v.province,
    corpType: v.corpType,
    rules: v.rules,
    qualifying: v.qualifying === 'yes',
    taxableCapital: val('taxableCapital'),
    priorTaxableIncome: val('priorTaxableIncome'),
    albertaBase: v.province === 'AB' && !p.albertaBase.empty ? p.albertaBase.value ?? null : null,
    salaries: val('salaries'), contractors: val('contractors'), materials: val('materials'), capital: val('capital'), assistance: val('assistance'),
  }
}

/** Running totals while amounts are typed. */
function Totals({ live, className = '' }) {
  const { t } = useTranslation('calculator')
  const f = useFormat()
  const entered = useCountUp(live.expenditures.totalEntered, { duration: 0.6 })
  const qualified = useCountUp(live.expenditures.qualified, { duration: 0.6 })
  return (
    <dl className={`grid gap-3 ${className}`}>
      <div>
        <dt className="text-sm text-slate">{t('form.spend.entered')}</dt>
        <dd className="mt-0.5 text-[1.15rem] font-medium tabular-nums text-ink">{f.money(entered)}</dd>
      </div>
      <div>
        <dt className="text-sm text-slate">{t('form.spend.qualified')}</dt>
        <dd className="mt-0.5 text-[1.15rem] font-medium tabular-nums text-forest">{f.money(qualified)}</dd>
      </div>
    </dl>
  )
}

export default function SredCalculator() {
  const { t } = useTranslation('calculator')
  const f = useFormat()
  const reduce = useReducedMotion()
  const [v, setV] = useState(INITIAL)
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [touched, setTouched] = useState({})
  const [tried, setTried] = useState({})
  const [status, setStatus] = useState('idle') // idle | calculating | done | error
  const [result, setResult] = useState(null)
  const headRef = useRef(null)
  const panelRef = useRef(null)
  const timer = useRef()
  const moved = useRef(false)
  useEffect(() => () => clearTimeout(timer.current), [])

  const set = (k) => (val) => setV((p) => ({ ...p, [k]: val }))
  const parsed = useMemo(() => Object.fromEntries(MONEY.map((k) => [k, parseAmount(v[k], f.lang)])), [v, f.lang])
  const fields = visibleFields(v)
  const errors = useMemo(() => {
    const e = {}
    if (!v.province) e.province = 'province'
    for (const k of MONEY) if (parsed[k].error) e[k] = parsed[k].error
    if (SPEND.every((k) => !(parsed[k].value > 0))) e.spend = 'empty'
    return e
  }, [v.province, parsed])
  const live = useMemo(() => estimateSred(toEngine(v, parsed)), [v, parsed])
  const shown = (k, s) => (errors[k] && (tried[s] || touched[k]) ? t(`form.errors.${errors[k]}`) : null)

  // Keep the panel in view as steps change (not on first render). Focus follows once the new step has entered.
  useEffect(() => {
    if (!moved.current) return
    const top = panelRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0 || top > window.innerHeight * 0.6) panelRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [step, reduce])

  const go = (n) => { moved.current = true; setDir(n > step ? 1 : -1); setStep(n) }

  const calculate = () => {
    go(2)
    setStatus('calculating')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      try {
        setResult(estimateSred(toEngine(v, parsed)))
        setStatus('done')
      } catch (err) {
        console.error(err)
        setStatus('error')
      }
    }, reduce ? 200 : 900)
  }

  /** Returns the first step (0 or 1) with a problem, flagging it, or -1 when everything up to `upTo` is valid. */
  const check = (upTo) => {
    for (let s = 0; s <= upTo; s++) {
      const bad = fields[s].filter((k) => errors[k])
      if (!bad.length) continue
      setTried((p) => ({ ...p, [s]: true }))
      const first = bad[0] === 'spend' ? 'salaries' : bad[0]
      if (s === step) requestAnimationFrame(() => document.getElementById(`calc-${first}`)?.focus())
      return s
    }
    return -1
  }

  const next = () => {
    const bad = check(step)
    if (bad >= 0) { if (bad !== step) go(bad); return }
    if (step === 1) calculate()
    else go(step + 1)
  }

  // Jumping to Results always recalculates from the current inputs, so it is never stale.
  const toResults = () => {
    const bad = check(1)
    if (bad >= 0) go(bad)
    else calculate()
  }

  const reset = () => {
    clearTimeout(timer.current)
    setV(INITIAL); setTouched({}); setTried({}); setResult(null); setStatus('idle'); go(0)
  }

  const steps = t('form.steps', { returnObjects: true })
  const canVisit = (i) => i < step || (i === 2 && status === 'done') || (i === 1 && step === 2)
  const money = (k, extra = {}) => (
    <MoneyField
      id={`calc-${k}`}
      value={v[k]}
      onChange={set(k)}
      onBlur={() => {
        setTouched((p) => ({ ...p, [k]: true }))
        if (parsed[k].value > 0 && !parsed[k].error) setV((p) => ({ ...p, [k]: f.number(parsed[k].value) }))
      }}
      error={shown(k, k === 'taxableCapital' || k === 'priorTaxableIncome' || k === 'albertaBase' ? 0 : 1)}
      {...extra}
    />
  )
  const slide = {
    enter: (d) => ({ opacity: 0, x: reduce ? 0 : d * 32 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
    exit: (d) => ({ opacity: 0, x: reduce ? 0 : d * -32, transition: { duration: 0.25, ease: 'easeIn' } }),
  }
  const heading = (title, lead) => (
    <div>
      <h3 ref={headRef} tabIndex={-1} className="text-[1.55rem] font-semibold tracking-[-0.02em] text-ink focus:outline-none">{title}</h3>
      {lead && <p className="mt-1.5 text-slate">{lead}</p>}
    </div>
  )

  return (
    <section id="calculator" className="relative isolate scroll-mt-20 overflow-hidden bg-sage section-y" aria-labelledby="calc-h">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.85),transparent)]" />
        <div className="absolute -right-40 bottom-0 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.3),transparent)]" />
        <div className="absolute left-1/3 top-1/3 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(57_125_104/0.14),transparent)]" />
      </div>
      <div className="container-x">
        <Stagger className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <StaggerItem as="p" className="font-medium text-gold-ink">{t('form.eyebrow')}</StaggerItem>
            <StaggerItem as="h2" id="calc-h" className="text-h2 mt-3">{t('form.title')}</StaggerItem>
          </div>
          <StaggerItem as="p" className="flex gap-2.5 text-slate lg:col-span-5">
            <LockKeyhole aria-hidden className="mt-1 size-4 shrink-0 text-forest" />{t('form.lead')}
          </StaggerItem>
        </Stagger>

        <FadeUp y={32} duration={1} className="mt-12">
          <div ref={panelRef} className="glass-strong scroll-mt-24 overflow-hidden rounded-[2.25rem] lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
            {/* Progress */}
            <aside className="border-b border-ink/6 bg-white/45 p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
              <p className="text-sm text-slate">{t('form.stepOf', { n: step + 1, total: steps.length })}</p>
              <nav aria-label={t('form.progress')} className="mt-4">
                <div aria-hidden className="mb-5 h-1 overflow-hidden rounded-full bg-ink/8 lg:hidden">
                  <motion.div className="h-full rounded-full bg-forest" animate={{ width: `${((step + 1) / steps.length) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
                </div>
                <ol className="relative grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-0">
                  <span aria-hidden className="absolute bottom-5 left-[1.1875rem] top-5 hidden w-px bg-ink/10 lg:block">
                    <motion.span className="block w-full origin-top bg-forest" animate={{ height: `${(step / (steps.length - 1)) * 100}%` }} transition={{ duration: 0.7, ease: EASE }} />
                  </span>
                  {steps.map((label, i) => {
                    const done = i < step || (i === 2 && status === 'done')
                    const active = i === step
                    const Tag = canVisit(i) ? 'button' : 'span'
                    return (
                      <li key={label} className="relative lg:py-2.5">
                        <Tag
                          {...(Tag === 'button' ? { type: 'button', onClick: () => (i === 2 ? toResults() : go(i)) } : {})}
                          aria-current={active ? 'step' : undefined}
                          className={`group flex w-full flex-col items-start gap-2 rounded-xl text-left lg:flex-row lg:items-center lg:gap-3.5 ${Tag === 'button' ? 'cursor-pointer' : ''}`}
                        >
                          <span className={`relative grid size-10 shrink-0 place-items-center rounded-full text-sm font-medium tabular-nums ring-1 transition-[background-color,color,box-shadow] duration-500 ${
                            active ? 'bg-forest text-white ring-forest shadow-[0_0_0_6px_rgb(23_75_67/0.12)]' : done ? 'bg-white text-forest ring-forest/40' : 'bg-white/70 text-slate ring-line'
                          }`}>
                            {done && !active ? <Check aria-hidden className="size-4" strokeWidth={2.2} /> : i + 1}
                          </span>
                          <span className={`text-[0.92rem] font-medium transition-colors ${active ? 'text-ink' : 'text-slate'} ${Tag === 'button' ? 'group-hover:text-ink' : ''}`}>{label}</span>
                        </Tag>
                      </li>
                    )
                  })}
                </ol>
              </nav>
              {step < 2 && (
                <div className="mt-8 hidden border-t border-ink/8 pt-6 lg:block">
                  <Totals live={live} />
                </div>
              )}
            </aside>

            {/* Step content */}
            <div className="relative min-h-[36rem] p-5 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div
                  key={step === 2 ? `r-${status}` : step}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  onAnimationComplete={(def) => def === 'center' && moved.current && headRef.current?.focus({ preventScroll: true })}
                >
                  {step === 0 && (
                    <div className="space-y-8">
                      {heading(t('form.company.title'), t('form.company.lead'))}
                      <SelectField
                        id="calc-province"
                        label={t('form.company.province.label')}
                        placeholder={t('form.company.province.placeholder')}
                        value={v.province}
                        onChange={set('province')}
                        error={shown('province', 0)}
                        options={PROVINCE_CODES.map((c) => ({ value: c, label: t(`provinces.${c}`) })).sort((a, b) => a.label.localeCompare(b.label, f.lang))}
                      />
                      <ChoiceCards
                        name="corpType"
                        legend={t('form.company.corpType.label')}
                        value={v.corpType}
                        onChange={set('corpType')}
                        options={['ccpc', 'ecpc', 'other'].map((o) => ({ value: o, label: t(`form.company.corpType.options.${o}.label`), hint: t(`form.company.corpType.options.${o}.hint`) }))}
                      />
                      <ChoiceCards
                        name="rules"
                        legend={t('form.company.year.label')}
                        value={v.rules}
                        onChange={set('rules')}
                        cols="sm:grid-cols-2"
                        options={['new', 'old'].map((o) => ({ value: o, label: t(`form.company.year.options.${o}.label`), hint: t(`form.company.year.options.${o}.hint`) }))}
                      />
                      {v.corpType === 'ccpc' && (
                        <Segmented
                          name="qualifying"
                          legend={t('form.company.qualifying.label')}
                          hint={t('form.company.qualifying.hint')}
                          value={v.qualifying}
                          onChange={set('qualifying')}
                          options={[{ value: 'yes', label: t('form.company.qualifying.yes') }, { value: 'no', label: t('form.company.qualifying.no') }]}
                        />
                      )}
                      <div className="grid gap-6 md:grid-cols-2">
                        {money('taxableCapital', { label: t(`form.company.capital.${v.corpType}.label`), hint: t(`form.company.capital.${v.corpType}.hint`), optional: true })}
                        {v.province === 'ON' && money('priorTaxableIncome', { label: t('form.company.income.label'), hint: t('form.company.income.hint'), optional: true })}
                        {v.province === 'AB' && money('albertaBase', { label: t('form.company.albertaBase.label'), hint: t('form.company.albertaBase.hint'), optional: true })}
                      </div>
                      <div className="flex justify-end border-t border-ink/8 pt-6">
                        <Button onClick={next} size="lg" arrow>{t('form.next')}</Button>
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-8">
                      {heading(t('form.spend.title'), t('form.spend.lead'))}
                      <div className="grid gap-6 md:grid-cols-2">
                        {money('salaries', { label: t('form.spend.salaries.label'), hint: t('form.spend.salaries.hint') })}
                        {money('contractors', { label: t('form.spend.contractors.label'), hint: t('form.spend.contractors.hint') })}
                        {money('materials', { label: t('form.spend.materials.label'), hint: t('form.spend.materials.hint') })}
                        {money('capital', { label: t('form.spend.capital.label'), hint: t(`form.spend.capital.${v.rules === 'old' ? 'hintOld' : 'hint'}`) })}
                        <div className="md:col-span-2">
                          {money('assistance', { label: t('form.spend.assistance.label'), hint: t('form.spend.assistance.hint'), optional: true })}
                        </div>
                      </div>
                      {tried[1] && errors.spend && (
                        <p role="alert" className="flex items-center gap-2 rounded-2xl bg-danger/8 px-4 py-3 text-sm text-danger">
                          <CircleAlert aria-hidden className="size-4 shrink-0" />{t('form.errors.empty')}
                        </p>
                      )}
                      <Totals live={live} className="grid-cols-2 rounded-2xl bg-white/70 p-4 ring-1 ring-ink/6 lg:hidden" />
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 pt-6">
                        <Button variant="secondary" size="lg" onClick={() => go(0)}>
                          <span className="inline-flex items-center gap-2"><ArrowLeft aria-hidden className="size-4" />{t('form.back')}</span>
                        </Button>
                        <Button onClick={next} size="lg" arrow>{t('form.calculate')}</Button>
                      </div>
                    </div>
                  )}

                  {step === 2 && status === 'calculating' && (
                    <div role="status" aria-live="polite" className="grid min-h-[30rem] place-items-center text-center">
                      <div>
                        <div className="relative mx-auto size-20">
                          <motion.span
                            aria-hidden
                            className="absolute inset-0 rounded-full border-2 border-forest/15 border-t-forest"
                            animate={reduce ? {} : { rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          />
                          <span aria-hidden className="absolute inset-3 rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.5),transparent)]" />
                        </div>
                        <p ref={headRef} tabIndex={-1} className="mt-6 text-[1.1rem] font-medium text-ink focus:outline-none">{t('form.calculating')}</p>
                      </div>
                    </div>
                  )}

                  {step === 2 && status === 'error' && (
                    <div role="alert" className="grid min-h-[30rem] place-items-center text-center">
                      <div>
                        <CircleAlert aria-hidden className="mx-auto size-10 text-danger" strokeWidth={1.5} />
                        <h3 ref={headRef} tabIndex={-1} className="mt-4 text-[1.3rem] font-semibold text-ink focus:outline-none">{t('form.errorTitle')}</h3>
                        <p className="mt-2 text-slate">{t('form.errorBody')}</p>
                        <div className="mt-6 flex justify-center gap-3">
                          <Button variant="secondary" onClick={() => go(1)}>{t('form.edit')}</Button>
                          <Button onClick={calculate}>{t('form.recalculate')}</Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && status === 'done' && result && (
                    <div className="space-y-6">
                      {heading(t('results.title'))}
                      <CalcResults r={result} onEdit={() => go(1)} onRecalc={calculate} onReset={reset} />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

