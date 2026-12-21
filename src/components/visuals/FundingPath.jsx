import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'motion/react'

/** Interactive funding application pathway (keyboard-accessible tabs). */
export default function FundingPath() {
  const { t } = useTranslation('funding')
  const fundingStages = t('path.stages', { returnObjects: true })
  const [i, setI] = useState(0)
  // Arrow keys select a step and move focus to its tab
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (i + step + fundingStages.length) % fundingStages.length
    setI(next)
    e.currentTarget.children[next].focus()
  }
  const s = fundingStages[i]
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="relative lg:col-span-5">
        <div aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-line" />
        <motion.div aria-hidden className="absolute left-[1.35rem] top-6 w-px origin-top bg-gold" animate={{ height: `${(i / (fundingStages.length - 1)) * 100}%` }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{ maxHeight: 'calc(100% - 3rem)' }} />
        <div role="tablist" aria-label={t('path.aria')} aria-orientation="vertical" className="relative space-y-1" onKeyDown={onKey}>
          {fundingStages.map((st, k) => (
            <button
              key={k}
              role="tab"
              id={`fp-tab-${k}`}
              aria-selected={i === k}
              aria-controls="fp-panel"
              tabIndex={i === k ? 0 : -1}
              onClick={() => setI(k)}
              className={`flex w-full items-center gap-5 rounded-2xl py-3.5 pr-4 text-left transition-colors ${i === k ? 'text-ink' : 'text-slate hover:text-ink'}`}
            >
              <span className={`grid size-11 shrink-0 place-items-center rounded-full text-sm tabular-nums transition-all duration-500 ${k <= i ? 'bg-forest text-white' : 'bg-white text-slate ring-1 ring-line'} ${i === k ? 'scale-110 shadow-lift' : ''}`}>
                {String(k + 1).padStart(2, '0')}
              </span>
              <span className="text-[1.08rem] font-medium tracking-[-0.01em]">{st.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            id="fp-panel"
            role="tabpanel"
            aria-labelledby={`fp-tab-${i}`}
            initial={{ opacity: 0, y: 14, rotateX: -6 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[1.75rem] bg-white p-8 shadow-lift ring-1 ring-line md:p-12"
            style={{ transformPerspective: 1200 }}
          >
            <p className="text-sm text-gold-ink tabular-nums">{t('path.stageOf', { n: i + 1, total: fundingStages.length })}</p>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.8rem,1.4rem+1.4vw,2.6rem)] font-[380] leading-tight tracking-[-0.02em]">{s.title}</h3>
            <p className="text-lead mt-5 text-slate">{s.body}</p>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-mist p-5"><dt className="text-sm text-slate">{t('path.yourRole')}</dt><dd className="mt-2 font-medium">{s.you}</dd></div>
              <div className="rounded-2xl bg-forest p-5 text-white"><dt className="text-sm text-white/70">Vyomaris</dt><dd className="mt-2 font-medium">{s.us}</dd></div>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
