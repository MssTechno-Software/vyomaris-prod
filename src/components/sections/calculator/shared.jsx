import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, CircleAlert } from 'lucide-react'

export const EASE = [0.16, 1, 0.3, 1]

/** Currency, number and percentage formatters for the active language (en-CA / fr-CA). */
export function useFormat() {
  const { i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'fr' ? 'fr' : 'en'
  return useMemo(() => {
    const locale = lang === 'fr' ? 'fr-CA' : 'en-CA'
    const cur = new Intl.NumberFormat(locale, { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 })
    const num = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
    const pct = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 })
    return { lang, money: (n) => cur.format(Math.round(n || 0)), number: (n) => num.format(n), pct: (n) => pct.format(n) }
  }, [lang])
}

/** Animates a number towards `value` (eased, ~1.2s); jumps straight there under reduced motion. */
export function useCountUp(value, { duration = 1.2, delay = 0 } = {}) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)
  const last = useRef(reduce ? value : 0)
  useEffect(() => {
    if (reduce) { last.current = value; setShown(value); return }
    const c = animate(last.current, value, { duration, delay, ease: EASE, onUpdate: (v) => { last.current = v; setShown(v) } })
    return () => c.stop()
  }, [value, reduce, duration, delay])
  return shown
}

export const inputCls = (err) =>
  `w-full rounded-2xl bg-white/90 text-ink ring-1 transition-[box-shadow,background-color] duration-300 placeholder:text-slate/60 focus:bg-white focus:outline-none focus:ring-2 ${
    err ? 'ring-danger focus:ring-danger' : 'ring-line hover:ring-ink/25 focus:ring-forest focus:shadow-[0_0_0_6px_rgb(23_75_67/0.08)]'
  }`

/** Label, hint and error around one control, wired up with aria-describedby by the caller. */
export function Field({ id, label, hint, error, optional, children }) {
  const { t } = useTranslation('calculator')
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-[0.95rem] font-medium text-ink">
        <span>{label}</span>
        {optional && <span className="shrink-0 text-sm font-normal text-slate">{t('form.optional')}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-sm leading-relaxed text-slate">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
          <CircleAlert aria-hidden className="size-4 shrink-0" />{error}
        </p>
      )}
    </div>
  )
}

const describedBy = (id, hint, error) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined)

/** Dollar amount input: free typing, validated and tidied (thousands separators) on blur. */
export function MoneyField({ id, label, hint, error, optional, value, onChange, onBlur }) {
  const { lang } = useFormat()
  const sign = (side) => <span aria-hidden className={`pointer-events-none absolute inset-y-0 ${side} grid place-items-center text-slate`}>$</span>
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional}>
      <div className="relative">
        {lang === 'en' && sign('left-4')}
        <input
          id={id}
          name={id}
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={`${inputCls(error)} h-13 text-[1.05rem] tabular-nums ${lang === 'en' ? 'pl-9 pr-4' : 'pl-4 pr-9 text-right'}`}
        />
        {lang === 'fr' && sign('right-4')}
      </div>
    </Field>
  )
}

/** Native select with the site's input styling. */
export function SelectField({ id, label, hint, error, value, onChange, placeholder, options }) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={`${inputCls(error)} h-13 appearance-none pl-4 pr-11 text-[1rem] ${value ? '' : 'text-slate'}`}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate" />
      </div>
    </Field>
  )
}

/** Radio group presented as selectable glass cards (native radios underneath for keyboard and screen readers). */
export function ChoiceCards({ name, legend, hint, value, onChange, options, cols = 'sm:grid-cols-3' }) {
  return (
    <fieldset>
      <legend className="text-[0.95rem] font-medium text-ink">{legend}</legend>
      {hint && <p className="mt-1 text-sm text-slate">{hint}</p>}
      <div className={`mt-3 grid gap-2.5 ${cols}`}>
        {options.map((o) => {
          const on = value === o.value
          return (
            <label
              key={o.value}
              className={`group relative flex cursor-pointer flex-col rounded-2xl p-4 ring-1 transition-[background-color,box-shadow,translate] duration-300 ease-out-expo has-focus-visible:ring-2 has-focus-visible:ring-forest ${
                on ? 'bg-white shadow-[0_14px_30px_-20px_rgb(23_75_67/0.55)] ring-forest/70' : 'bg-white/55 ring-line hover:-translate-y-0.5 hover:bg-white/85 hover:ring-ink/20'
              }`}
            >
              <input type="radio" name={name} value={o.value} checked={on} onChange={() => onChange(o.value)} className="sr-only" />
              <span className="flex items-start justify-between gap-3">
                <span className="text-[0.95rem] font-medium leading-snug text-ink">{o.label}</span>
                <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ring-1 transition-colors duration-300 ${on ? 'bg-forest ring-forest' : 'bg-white ring-line'}`}>
                  <span className={`size-2 rounded-full bg-white transition-transform duration-300 ease-out-expo ${on ? 'scale-100' : 'scale-0'}`} />
                </span>
              </span>
              {o.hint && <span className="mt-1.5 text-[0.85rem] leading-snug text-slate">{o.hint}</span>}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Compact two-option toggle (yes / no). */
export function Segmented({ name, legend, hint, value, onChange, options }) {
  return (
    <fieldset>
      <legend className="text-[0.95rem] font-medium text-ink">{legend}</legend>
      {hint && <p className="mt-1 text-sm leading-relaxed text-slate">{hint}</p>}
      <div className="mt-3 inline-flex rounded-full bg-white/60 p-1 ring-1 ring-line">
        {options.map((o) => {
          const on = value === o.value
          return (
            <label key={o.value} className={`relative cursor-pointer rounded-full px-5 py-2 text-[0.92rem] font-medium transition-colors duration-300 has-focus-visible:ring-2 has-focus-visible:ring-forest ${on ? 'bg-forest text-white shadow-soft' : 'text-slate hover:text-ink'}`}>
              <input type="radio" name={name} value={o.value} checked={on} onChange={() => onChange(o.value)} className="sr-only" />
              {o.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
