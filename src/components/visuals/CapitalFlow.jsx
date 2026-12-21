import { useTranslation } from 'react-i18next'
import { ArrowDown, ChartNoAxesCombined } from 'lucide-react'
import { FadeUp } from '../motion/InView'

const accents = ['bg-sage ring-1 ring-forest/20', 'bg-champagne', 'bg-[#9fc3b4]', 'bg-teal']

/** Connector lines from n rows to the centre node (or back out), drawn with flowing dashes. */
function Connectors({ n, flip = false }) {
  const ys = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100)
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full lg:block">
      {ys.map((y) => {
        const [x1, y1, x2, y2] = flip ? [0, 50, 100, y] : [0, y, 100, 50]
        const d = `M${x1},${y1} C${50},${y1} ${50},${y2} ${x2},${y2}`
        return (
          <g key={y}>
            <path d={d} fill="none" stroke="var(--color-forest)" strokeOpacity="0.14" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path d={d} fill="none" stroke="var(--color-emerald)" strokeWidth="2" strokeDasharray="6 10" vectorEffect="non-scaling-stroke" className="animate-[dashflow_3s_linear_infinite]" />
          </g>
        )
      })}
    </svg>
  )
}

function Row({ title, d, accent, num }) {
  return (
    <div className="glass-soft flex flex-1 items-center gap-3.5 rounded-[1.1rem] p-4 transition-[transform,background-color] duration-500 ease-out-expo hover:-translate-y-0.5 hover:bg-white/80">
      <span aria-hidden className={`h-9 w-1.5 shrink-0 rounded-full ${accent}`} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium leading-snug text-ink">{title}</span>
        <span className="block text-[0.88rem] leading-snug text-slate">{d}</span>
      </span>
      {num && <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[0.75rem] font-semibold tabular-nums text-forest ring-1 ring-ink/10">{num}</span>}
    </div>
  )
}

/**
 * Capital allocation: sources (in the order they are drawn on) → the capital plan → uses.
 * Desktop draws flowing connectors; smaller screens stack the three groups with arrows.
 */
export default function CapitalFlow() {
  const { t } = useTranslation('finance')
  const sources = t('visual.layers', { returnObjects: true })
  const uses = t('flow.usesItems', { returnObjects: true })
  const label = 'mb-3 text-center text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ink/60'
  return (
    <FadeUp y={32} className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_4.5rem_15rem_4.5rem_minmax(0,1fr)] lg:gap-0">
      <div className="flex flex-col">
        <p className={label}>{t('flow.sources')}</p>
        <ol className="flex flex-1 flex-col gap-2.5">
          {sources.map(([title, d], i) => <li key={title} className="flex flex-1"><Row title={title} d={d} accent={accents[i]} num={i + 1} /></li>)}
        </ol>
      </div>
      <div className="hidden pt-8 lg:block"><Connectors n={sources.length} /></div>
      <ArrowDown aria-hidden className="mx-auto size-5 text-forest/50 lg:hidden" />

      {/* The plan itself */}
      <div className="flex flex-col justify-center lg:pt-8">
        <div className="relative isolate rounded-[1.75rem] bg-[linear-gradient(160deg,var(--color-forest),var(--color-teal))] p-6 text-center text-white shadow-[0_0_0_6px_rgb(216_188_138/0.18),0_30px_60px_-30px_rgb(16_55_47/0.7)]">
          <span aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-white/12 text-champagne ring-1 ring-white/20"><ChartNoAxesCombined aria-hidden className="size-6" strokeWidth={1.6} /></span>
          <p className="mt-4 text-[1.15rem] font-semibold">{t('flow.plan')}</p>
          <p className="mt-2 text-[0.88rem] leading-snug text-white/80">{t('visual.note')}</p>
        </div>
      </div>

      <ArrowDown aria-hidden className="mx-auto size-5 text-forest/50 lg:hidden" />
      <div className="hidden pt-8 lg:block"><Connectors n={uses.length} flip /></div>
      <div className="flex flex-col">
        <p className={label}>{t('flow.uses')}</p>
        <ul className="flex flex-1 flex-col gap-2.5">
          {uses.map(([title, d], i) => <li key={title} className="flex flex-1"><Row title={title} d={d} accent={['bg-forest', 'bg-emerald', 'bg-gold-ink/70'][i]} /></li>)}
        </ul>
      </div>
    </FadeUp>
  )
}
