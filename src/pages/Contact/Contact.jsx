import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { useSearchParams, Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { CircleAlert, LoaderCircle, Mail, Phone, MapPin } from 'lucide-react'
import Seo from '../../components/common/Seo'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import MessageFlight from '../../components/visuals/MessageFlight'
import usePlay from '../../hooks/usePlay'
import JsonLd from '../../components/common/JsonLd'
import { useServices } from '../../i18n/content'
import { contactText, organizationSchema, site } from '../../data/site'
import { rules, validate, isFreeMailDomain } from '../../lib/validation'
import { submitEnquiry } from '../../services/enquiries'
import { toUserMessage } from '../../lib/api/errors'
import { config, isMockMode } from '../../lib/config'

const serviceValues = ['sred', 'grants', 'finance', 'unsure']

const schema = {
  service: [rules.choice('service')],
  name: [rules.required('name'), rules.maxLength(120, 'name')],
  email: [rules.required('email'), rules.email()],
  company: [rules.required('company'), rules.maxLength(160, 'company')],
  phone: [rules.phone()],
  message: [rules.required('message'), rules.minLength(20, 'message'), rules.maxLength(4000, 'message')],
  consent: [rules.checked('consent')],
}

const empty = { service: '', name: '', email: '', company: '', phone: '', message: '', consent: false }

/** "What happens next": light runs down from step to step, and each number answers as it arrives. */
function NextSteps({ steps }) {
  const ref = useRef(null)
  const play = usePlay(ref)
  const round = steps.length * 1.8
  return (
    <ol ref={ref} data-play={play} className="relative mt-5 space-y-5">
      <span aria-hidden className="absolute bottom-6 left-[calc(1rem-1px)] top-4 w-0.5 rounded-full bg-blue/15">
        {play && <span className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_0_4px_rgb(240_194_104/0.35)]" style={{ animation: `travel-y ${round}s ease-in-out infinite` }} />}
      </span>
      {steps.map((step, i) => (
        <li key={i} className="grid grid-cols-[2rem_1fr] gap-3">
          <span className="relative grid size-8 place-items-center">
            <span aria-hidden className="mg-halo absolute -inset-1.5 rounded-full bg-gold/45" style={{ '--t': `${round}s`, '--d': `${i * round * 0.46 - 0.1}s` }} />
            <span className="relative grid size-8 place-items-center rounded-full gloss-blue text-sm font-semibold text-white tabular-nums">{i + 1}</span>
          </span>
          <span className="pt-1 text-slate">{step}</span>
        </li>
      ))}
    </ol>
  )
}

/** Sent: the tick draws itself while rings spread out from it. */
function SentMark() {
  return (
    <svg aria-hidden data-play="true" viewBox="0 0 96 96" className="mx-auto size-24 overflow-visible" fill="none">
      <circle cx="48" cy="48" r="30" stroke="#f0c268" strokeWidth="2" className="mg mg-ripple" style={{ '--d': '0.7s', '--t': '2.6s' }} />
      <circle cx="48" cy="48" r="30" fill="#2f7546" className="mg mg-pop" style={{ '--t': '0.7s' }} />
      <path d="M35 49l9 9 18-20" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" className="mg-draw" style={{ '--d': '0.4s', '--t': '0.7s' }} />
    </svg>
  )
}

function Field({ id, label, optional, error, hint, children }) {
  const { t } = useTranslation('contact')
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-[0.95rem] font-medium">
        {label}
        {optional && <span className="text-sm font-normal text-slate">{t('form.optional')}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-sm text-slate">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-danger"><CircleAlert aria-hidden className="size-4" />{error}</p>}
    </div>
  )
}

const inputCls = (err) =>
  `w-full rounded-xl bg-white px-4 text-ink ring-1 transition-shadow placeholder:text-slate/70 focus:outline-none focus:ring-2 ${err ? 'ring-danger focus:ring-danger' : 'ring-line hover:ring-ink/25 focus:ring-blue'}`

export default function Contact() {
  const { t, i18n } = useTranslation('contact')
  const services = useServices()
  const serviceOptions = [
    ...services.map((s) => ({ value: s.id, label: s.name, hint: s.kind })),
    { value: 'unsure', label: t('unsure.label'), hint: t('unsure.hint') },
  ]
  const [params] = useSearchParams()
  const initialService = useMemo(() => {
    const s = params.get('service')
    return serviceValues.includes(s) ? s : ''
  }, [params])
  const isConsult = params.get('intent') === 'consultation'

  const [values, setValues] = useState({ ...empty, service: initialService })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [serverError, setServerError] = useState(null)
  const [receipt, setReceipt] = useState(null)
  const formRef = useRef(null)
  const uid = useId()
  const id = (k) => `${uid}-${k}`

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    const next = { ...values, [k]: v }
    setValues(next)
    if (touched[k]) setErrors((er) => ({ ...er, [k]: validate(next, { [k]: schema[k] })[k] }))
  }
  const blur = (k) => () => {
    setTouched((tc) => ({ ...tc, [k]: true }))
    setErrors((er) => ({ ...er, [k]: validate(values, { [k]: schema[k] })[k] }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values, schema)
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(schema).map((k) => [k, true])))
    const first = Object.keys(schema).find((k) => errs[k])
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('submitting')
    setServerError(null)
    try {
      const res = await submitEnquiry(values)
      setReceipt(res)
      setStatus('success')
    } catch (err) {
      setServerError(err)
      if (err?.fieldErrors) setErrors((er) => ({ ...er, ...err.fieldErrors }))
      setStatus('error')
    }
  }

  // Re-validate visible errors so their messages follow a language switch.
  useEffect(() => {
    setErrors((er) => {
      const keys = Object.keys(er).filter((k) => er[k] && touched[k] && schema[k])
      return keys.length ? { ...er, ...validate(values, Object.fromEntries(keys.map((k) => [k, schema[k]]))) } : er
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i18n.resolvedLanguage])

  const describedBy = (k, hasHint) => (errors[k] ? `${id(k)}-error` : hasHint ? `${id(k)}-hint` : undefined)
  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <JsonLd data={{ '@context': 'https://schema.org', ...organizationSchema(config.siteUrl) }} />
      <section className="ground-sky pt-27 pb-20 md:pt-33 md:pb-28 lg:pt-[clamp(6rem,4.6rem+4svh,8.5rem)]">
        <div className="container-x">
          <Breadcrumbs items={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.contact') }]} />
          <div className="mt-fit-lg grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: context */}
            <div className="lg:col-span-5">
              <h1 className="hero-title">{isConsult ? t('titleConsult') : t('title')}</h1>
              <p className="hero-lead mt-fit text-slate">{t('lead')}</p>
              <MessageFlight className="mt-fit aspect-[400/150] max-w-[24rem]" />

              <h2 className="mt-fit font-sans text-[1.05rem] font-medium">{t('nextTitle')}</h2>
              <NextSteps steps={t('next', { returnObjects: true })} />

              <ul className="mt-fit-lg space-y-3 border-t border-blue/15 pt-6 text-[0.97rem]">
                <li className="flex gap-3"><Mail aria-hidden className="mt-0.5 size-5 text-blue-ink" /><span><a href={`mailto:${site.email}`} className="block w-fit hover:text-blue-ink">{site.email}</a></span></li>
                <li className="flex gap-3"><Phone aria-hidden className="mt-0.5 size-5 text-blue-ink" /><a href={site.phoneHref} className="hover:text-blue-ink">{site.phone}</a></li>
                <li className="flex gap-3"><MapPin aria-hidden className="mt-0.5 size-5 text-blue-ink" /><span>{site.address}</span></li>
              </ul>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-7">
              <div className="glass-strong rounded-[2rem] p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status" aria-live="polite" className="py-10 text-center sm:py-16">
                      <SentMark />
                      <h2 className="mt-6 text-h2">{t('success.title')}</h2>
                      <p className="mx-auto mt-4 max-w-md text-slate">{t('success.body', { name: values.name.split(' ')[0], email: values.email })}</p>
                      {receipt?.id && <p className="mt-3 text-sm text-slate">{t('success.reference')} <span className="font-medium text-ink">{receipt.id}</span></p>}
                      <div className="mt-10 flex flex-wrap justify-center gap-3">
                        <button type="button" onClick={() => { setValues({ ...empty }); setErrors({}); setTouched({}); setStatus('idle') }} className="h-11 rounded-full bg-white px-5 ring-1 ring-line">{t('success.another')}</button>
                        <Link to="/insights" className="inline-flex h-11 items-center rounded-full gloss-blue px-5 text-white">{t('success.read')}</Link>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form key="form" ref={formRef} onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} aria-labelledby={`${uid}-title`} className="space-y-7">
                      <h2 id={`${uid}-title`} className="sr-only">{t('form.title')}</h2>

                      {status === 'error' && serverError && (
                        <div role="alert" className="flex gap-3 rounded-xl bg-danger/8 p-4 text-danger ring-1 ring-danger/30">
                          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
                          <div><p className="font-medium">{t('form.notSent')}</p><p className="text-sm">{toUserMessage(serverError)} {t('form.stillHere')}</p></div>
                        </div>
                      )}
                      {errorCount > 1 && status !== 'submitting' && touched.name && (
                        <p role="alert" className="text-sm text-danger">{t('form.attention', { count: errorCount })}</p>
                      )}

                      <fieldset aria-describedby={errors.service ? `${id('service')}-error` : undefined}>
                        <legend className="text-[0.95rem] font-medium">{t('form.service')}</legend>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {serviceOptions.map((o) => (
                            <label key={o.value} className={`flex cursor-pointer items-start gap-3 rounded-xl bg-cloud p-4 ring-1 transition-shadow has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue ${values.service === o.value ? 'ring-2 ring-blue' : errors.service ? 'ring-danger' : 'ring-line hover:ring-ink/25'}`}>
                              <input type="radio" name="service" value={o.value} checked={values.service === o.value} onChange={(e) => { set('service')(e); setErrors((er) => ({ ...er, service: '' })) }} className="mt-1 size-4 accent-blue" />
                              <span><span className="block font-medium leading-snug">{o.label}</span><span className="block text-sm text-slate">{o.hint}</span></span>
                            </label>
                          ))}
                        </div>
                        {errors.service && <p id={`${id('service')}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-danger"><CircleAlert aria-hidden className="size-4" />{errors.service}</p>}
                      </fieldset>

                      <div className="grid gap-6 sm:grid-cols-2">
                        <Field id={id('name')} label={t('form.name')} error={errors.name}>
                          <input id={id('name')} name="name" autoComplete="name" value={values.name} onChange={set('name')} onBlur={blur('name')} aria-invalid={!!errors.name} aria-describedby={describedBy('name')} className={`${inputCls(errors.name)} h-12`} />
                        </Field>
                        <Field id={id('company')} label={t('form.company')} error={errors.company}>
                          <input id={id('company')} name="company" autoComplete="organization" value={values.company} onChange={set('company')} onBlur={blur('company')} aria-invalid={!!errors.company} aria-describedby={describedBy('company')} className={`${inputCls(errors.company)} h-12`} />
                        </Field>
                        <Field id={id('email')} label={t('form.email')} error={errors.email} hint={isFreeMailDomain(values.email) ? t('form.freeMail') : undefined}>
                          <input id={id('email')} name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set('email')} onBlur={blur('email')} aria-invalid={!!errors.email} aria-describedby={describedBy('email', isFreeMailDomain(values.email))} className={`${inputCls(errors.email)} h-12`} />
                        </Field>
                        <Field id={id('phone')} label={t('form.phone')} optional error={errors.phone}>
                          <input id={id('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} onBlur={blur('phone')} aria-invalid={!!errors.phone} aria-describedby={describedBy('phone')} className={`${inputCls(errors.phone)} h-12`} />
                        </Field>
                      </div>

                      <Field id={id('message')} label={t('form.message')} error={errors.message} hint={t('form.messageHint')}>
                        <textarea id={id('message')} name="message" rows={6} value={values.message} onChange={set('message')} onBlur={blur('message')} aria-invalid={!!errors.message} aria-describedby={describedBy('message', true)} className={`${inputCls(errors.message)} resize-y py-3`} />
                      </Field>

                      <div>
                        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
                          <input type="checkbox" name="consent" checked={values.consent} onChange={set('consent')} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${id('consent')}-error` : undefined} className="mt-1 size-4 accent-blue" />
                          <span className="text-slate"><Trans t={t} i18nKey="form.consent" components={{ privacy: <Link to="/privacy" className="text-blue-ink underline underline-offset-4" /> }} /></span>
                        </label>
                        {errors.consent && <p id={`${id('consent')}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-danger"><CircleAlert aria-hidden className="size-4" />{errors.consent}</p>}
                      </div>

                      <div className="flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
                        <button type="submit" disabled={status === 'submitting'} className="inline-flex h-13 items-center justify-center gap-2 rounded-full gloss-blue px-7 font-medium text-white transition-[filter] hover:brightness-[0.94] disabled:opacity-70">
                          {status === 'submitting' ? <><LoaderCircle aria-hidden className="size-4 animate-spin" />{t('form.sending')}</> : status === 'error' ? t('form.retry') : t('form.send')}
                        </button>
                        {isMockMode && <p className="text-sm text-slate sm:max-w-xs sm:text-right">{t('common:errors.notConnected', contactText)}</p>}
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
