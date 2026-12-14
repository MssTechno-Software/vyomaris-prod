import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'

/** Sticky in-page index on a soft glass panel; the active marker glides between sections. */
export default function IndustryIndex({ items }) {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(items[0]?.id)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [items])
  return (
    <nav aria-label={t('a11y.onThisPage')} className="hidden lg:block">
      <div className="glass-soft sticky top-28 rounded-[1.25rem] p-5">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-gold-ink">{t('a11y.onThisPage')}</p>
        <ul className="mt-4 space-y-0.5 border-l border-line">
          {items.map((it) => {
            const active = current === it.id
            return (
              <li key={it.id} className="relative">
                {active && <motion.span layoutId="industry-index-marker" aria-hidden className="absolute -left-px top-1 bottom-1 w-0.5 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                <a
                  href={`#${it.id}`}
                  aria-current={active ? 'location' : undefined}
                  className={`block rounded-r-lg py-1.5 pl-4 text-[0.93rem] transition-colors duration-300 ${active ? 'font-medium text-ink' : 'text-slate hover:text-ink'}`}
                >
                  {it.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
