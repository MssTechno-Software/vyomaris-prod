import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Breadcrumbs({ items }) {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('a11y.breadcrumb')}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden className="size-3.5 opacity-60" />}
            {it.to ? (
              <Link to={it.to} className="transition-colors hover:text-ink">{it.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
