import { useId } from 'react'
import { motion } from 'motion/react'
import { Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../../i18n'

/**
 * Globe + EN | FR segmented control on a soft glass pill. The active language sits on a white thumb that
 * glides between options. Switching is instant (bundled resources) and persisted to localStorage by
 * the i18n setup, so the choice survives navigation, refreshes and return visits.
 */
export default function LanguageSwitcher({ className = '', size = 'sm' }) {
  const { t, i18n } = useTranslation()
  const id = useId()
  const current = i18n.resolvedLanguage
  const lg = size === 'lg'
  const dims = lg ? 'h-11 min-w-12 px-4 text-[0.95rem]' : 'h-8 min-w-9 px-2.5 text-[0.78rem]'
  return (
    <div role="group" aria-label={t('language.label')} className={`inline-flex items-center rounded-full bg-white/55 p-1 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_0_0_1px_rgb(17_38_74/0.08)] backdrop-blur-md ${className}`}>
      <Globe aria-hidden strokeWidth={1.7} className={`shrink-0 text-slate ${lg ? 'mx-2.5 size-[1.15rem]' : 'ml-1.5 mr-1 size-[0.95rem]'}`} />
      {LANGUAGES.map((l) => {
        const active = current === l.code
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={active}
            aria-label={active ? l.label : t('language.switchTo', { language: l.label })}
            title={l.label}
            onClick={() => !active && i18n.changeLanguage(l.code)}
            className={`relative grid place-items-center rounded-full font-semibold tracking-[0.06em] transition-colors duration-300 ${dims} ${active ? 'text-blue-ink' : 'text-slate hover:text-ink'}`}
          >
            {active && (
              <motion.span
                layoutId={`lang-thumb-${id}`}
                aria-hidden
                className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(17_38_74/0.12),0_4px_12px_-6px_rgb(11_116_197/0.35)]"
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
              />
            )}
            <span className="relative">{l.short}</span>
          </button>
        )
      })}
    </div>
  )
}
