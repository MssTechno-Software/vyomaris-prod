import { Info } from 'lucide-react'
import { useTranslation } from 'react-i18next'

/** `text` lets a page show a service-specific notice in the same treatment; defaults to the site notice. */
export default function Disclaimer({ className = '', text }) {
  const { t } = useTranslation()
  return (
    <aside aria-label={t('a11y.importantInfo')} className={`flex gap-3 rounded-2xl border border-line bg-mist/60 p-5 text-sm leading-relaxed text-slate ${className}`}>
      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-blue-ink" />
      <p>{text ?? t('disclaimer')}</p>
    </aside>
  )
}
