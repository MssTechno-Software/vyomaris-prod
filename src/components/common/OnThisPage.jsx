import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'motion/react'
import JumpLink from './JumpLink'

/**
 * In-page index that stays put beside the text while it scrolls, with a marker that slides to the section
 * being read. The nav itself is the sticky element, so it needs a parent as tall as the text: a grid column
 * that stretches (the default).
 */
export default function OnThisPage({ items }) {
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
      <p className="text-sm font-medium text-slate">{t('a11y.onThisPage')}</p>
      <ul className="mt-4 space-y-1 border-l border-line">
        {items.map((it) => {
          const on = current === it.id
          return (
            <li key={it.id} className="relative">
              {on && <motion.span aria-hidden layoutId="on-this-page" transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-y-0 -left-px w-[3px] rounded-full bg-blue" />}
              <JumpLink
                to={`#${it.id}`}
                aria-current={on ? 'location' : undefined}
                className={`block rounded-r-xl py-2 pl-5 pr-3 text-[0.97rem] transition-colors duration-300 hover:text-ink ${on ? 'bg-[linear-gradient(90deg,rgb(11_116_197/0.09),transparent)] font-medium text-ink' : 'text-slate'}`}
              >
                {it.label}
              </JumpLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
