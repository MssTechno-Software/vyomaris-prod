import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'motion/react'
import JumpLink from '../../common/JumpLink'

/**
 * The sectors, kept beside the text while it scrolls; the marker slides to the one being read. As in
 * OnThisPage, the nav itself is the sticky element.
 */
export default function IndustryIndex({ items }) {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const [current, setCurrent] = useState(items[0]?.id)
  const ids = items.map((it) => it.id).join()
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    ids.split(',').forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids])
  return (
    <nav aria-label={t('a11y.onThisPage')} className="sticky top-28 hidden max-h-[calc(100svh-8rem)] overflow-y-auto lg:block">
      <p className="px-3 text-sm font-medium text-slate">{t('a11y.onThisPage')}</p>
      <ul className="mt-3 space-y-1">
        {items.map(({ id, label, icon: Icon }) => {
          const on = current === id
          return (
            <li key={id} className="relative">
              {on && <motion.span layoutId="industry-index-marker" aria-hidden className="absolute inset-0 rounded-2xl bg-white shadow-[0_0_0_1px_rgb(22_56_107/0.07),0_14px_30px_-20px_rgb(22_56_107/0.5)]" transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }} />}
              <JumpLink
                to={`#${id}`}
                aria-current={on ? 'location' : undefined}
                className={`relative flex items-center gap-3 rounded-2xl p-2 pr-3 text-[0.97rem] leading-tight transition-colors duration-300 ${on ? 'font-medium text-ink' : 'text-slate hover:text-ink'}`}
              >
                <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-xl transition-[background-color,color] duration-500 ${on ? 'gloss-blue text-white' : 'bg-sky text-blue-ink'}`}><Icon className="size-[1.1rem]" strokeWidth={1.8} /></span>
                {label}
              </JumpLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
