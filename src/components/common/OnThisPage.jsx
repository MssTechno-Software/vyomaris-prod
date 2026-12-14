import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

/** Sticky in-page index that highlights the section currently in view. */
export default function OnThisPage({ items }) {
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
      <div className="sticky top-32">
        <p className="text-sm font-medium text-slate">{t('a11y.onThisPage')}</p>
        <ul className="mt-4 space-y-1 border-l border-line">
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={current === it.id ? 'location' : undefined}
                className={`-ml-px block border-l py-1.5 pl-4 text-[0.95rem] transition-colors ${current === it.id ? 'border-forest font-medium text-ink' : 'border-transparent text-slate hover:text-ink'}`}
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
