import { useTranslation } from 'react-i18next'
import { ArrowDown, ChartNoAxesCombined } from 'lucide-react'
import { FadeUp } from '../motion/InView'
import FlowField from './FlowField'

// Bar colour of each row, and the colour of the grains running from or to it
const accents = ['bg-blue', 'bg-gold', 'bg-aqua', 'bg-navy']
const sourceInks = ['#0b74c5', '#e2a840', '#38b4ea', '#16386b']
const useInks = ['#0b74c5', '#38b4ea', '#b98a2e']

function Row({ title, d, accent, num }) {
  return (
    <div className="glass-soft flex flex-1 items-center gap-3.5 rounded-[1.1rem] p-4 transition-[transform,background-color] duration-500 ease-out-expo hover:-translate-y-0.5 hover:bg-white/80">
      <span aria-hidden className={`h-9 w-1.5 shrink-0 rounded-full ${accent}`} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium leading-snug text-ink">{title}</span>
        <span className="block text-[0.88rem] leading-snug text-slate">{d}</span>
      </span>
      {num && <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[0.75rem] font-semibold tabular-nums text-blue-ink ring-1 ring-ink/10">{num}</span>}
    </div>
  )
}

/**
 * Capital allocation: sources (in the order they are drawn on) → the capital plan → uses.
 * On desktop, grains in each source's colour run into the plan and out to its uses; smaller screens stack the three groups with arrows.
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
      <div className="hidden pt-8 lg:block"><FlowField colors={sourceInks} className="h-full w-full" /></div>
      <ArrowDown aria-hidden className="mx-auto size-5 text-blue-ink/50 motion-safe:animate-bounce lg:hidden" />

      {/* The plan itself */}
      <div className="flex flex-col justify-center lg:pt-8">
        <div className="relative isolate card-gold rounded-[1.75rem] p-6 text-center">
          <span className="relative mx-auto grid size-12 place-items-center">
            {[0, 1.6].map((d) => <span key={d} aria-hidden className="absolute inset-0 rounded-[27%] bg-gold/50 motion-safe:animate-[pulse-ring_3.2s_ease-out_infinite]" style={{ animationDelay: `${d}s` }} />)}
            <span className="tile tile-gold relative size-12"><ChartNoAxesCombined aria-hidden className="size-6" strokeWidth={1.6} /></span>
          </span>
          <p className="mt-4 text-[1.15rem] font-semibold">{t('flow.plan')}</p>
          <p className="mt-2 text-[0.88rem] leading-snug text-slate">{t('visual.note')}</p>
        </div>
      </div>

      <ArrowDown aria-hidden className="mx-auto size-5 text-blue-ink/50 motion-safe:animate-bounce lg:hidden" />
      <div className="hidden pt-8 lg:block"><FlowField colors={useInks} flip className="h-full w-full" /></div>
      <div className="flex flex-col">
        <p className={label}>{t('flow.uses')}</p>
        <ul className="flex flex-1 flex-col gap-2.5">
          {uses.map(([title, d], i) => <li key={title} className="flex flex-1"><Row title={title} d={d} accent={['bg-blue', 'bg-aqua', 'bg-gold-ink/70'][i]} /></li>)}
        </ul>
      </div>
    </FadeUp>
  )
}
