import { useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowDown, ArrowRight, Check, CodeXml, Compass, Layers, Package, PenTool, RefreshCw, Rocket, ShieldCheck } from 'lucide-react'
import { EASE, FadeUp, Stagger, StaggerItem } from '../../motion/InView'
import StageVisual from './StageVisuals'

const icons = [Compass, Layers, PenTool, CodeXml, ShieldCheck, Rocket]
const pad = (n) => String(n).padStart(2, '0')

/*
 * Journey geometry (viewBox 1000 x 200, stretched to the rail): six stops on a gentle wave.
 * Every segment is the same S-curve, mirrored, so equal path fractions land exactly on the stops.
 */
const STOPS = Array.from({ length: 6 }, (_, k) => [70 + k * 172, k % 2 ? 112 : 64])
const PATH = STOPS.reduce((d, [x, y], k) => {
  if (k === 0) return `M${x} ${y}`
  const [px, py] = STOPS[k - 1]
  return `${d} C ${px + 86} ${py}, ${x - 86} ${y}, ${x} ${y}`
}, '')
const bezier = (k, t) => {
  const [x0, y0] = STOPS[k], [x3, y3] = STOPS[k + 1]
  const [x1, y1, x2, y2] = [x0 + 86, y0, x3 - 86, y3]
  const u = 1 - t
  return [u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3]
}
/** Points along the curve from stop a to stop b, as % positions for the travelling light. */
function trail(a, b) {
  const pts = [STOPS[a]]
  const dir = b > a ? 1 : -1
  for (let k = a; k !== b; k += dir) {
    const seg = dir > 0 ? k : k - 1
    for (let i = 1; i <= 8; i++) pts.push(bezier(seg, dir > 0 ? i / 8 : 1 - i / 8))
  }
  return { left: pts.map(([x]) => `${x / 10}%`), top: pts.map(([, y]) => `${y / 2}%`) }
}

/** Slow ambient light behind the glass. Static when the visitor prefers reduced motion. */
function Ambient({ reduce }) {
  const drift = (x, y, d) => (reduce ? {} : { animate: { x: [0, x, 0], y: [0, y, 0] }, transition: { duration: d, repeat: Infinity, ease: 'easeInOut' } })
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.span {...drift(40, 24, 22)} className="absolute -left-40 top-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(57_125_104/0.16),transparent)]" />
      <motion.span {...drift(-36, 30, 26)} className="absolute -right-48 top-1/4 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.28),transparent)]" />
      <motion.span {...drift(30, -20, 30)} className="absolute -bottom-56 left-1/4 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(36_55_71/0.12),transparent)]" />
    </div>
  )
}

/** The words for one stage: what happens, key activities, what you receive, and the hand-off. */
function StageText({ stage, index, total, next, onNext }) {
  const { t } = useTranslation('services')
  const last = index === total - 1
  return (
    <div className="flex h-full flex-col">
      <p className="text-sm font-medium tabular-nums text-gold-ink">{t('software.approach.stageOf', { n: pad(index + 1), total: pad(total) })}</p>
      <h3 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.8rem,1.2rem+1.1vw,2.4rem)] font-[420] leading-[1.1] tracking-[-0.02em]">{stage.title}</h3>
      <p className="mt-4 text-[1.04rem] leading-relaxed text-slate">{stage.summary}</p>
      <h4 className="mt-7 text-sm font-medium text-slate">{t('software.approach.activities')}</h4>
      <ul className="mt-2 divide-y divide-ink/8">
        {stage.activities.map((a, i) => (
          <li key={i} className="flex items-start gap-3 py-2.5">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage text-[0.65rem] font-semibold tabular-nums text-forest">{i + 1}</span>
            <span className="leading-snug">{a}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-start gap-3.5 rounded-2xl bg-champagne-soft/70 p-4 ring-1 ring-champagne/40">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-navy text-champagne"><Package aria-hidden className="size-4.5" strokeWidth={1.7} /></span>
        <p><span className="block text-xs font-medium uppercase tracking-[0.08em] text-gold-ink">{t('software.approach.receive')}</span><span className="mt-1 block font-medium leading-snug">{stage.receive}</span></p>
      </div>
      <button
        type="button"
        onClick={onNext}
        aria-label={last ? t('software.approach.restart') : t('software.approach.nextStage', { title: next.title })}
        className="group mt-auto flex items-start gap-3 rounded-2xl pt-6 text-left"
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-white transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
          {last ? <RefreshCw aria-hidden className="size-4" /> : <ArrowRight aria-hidden className="size-4" />}
        </span>
        <span>
          <span className="block text-sm font-medium text-forest">{last ? t('software.approach.loop') : t('software.approach.nextStage', { title: next.short })}</span>
          <span className="mt-0.5 block text-[0.9rem] leading-snug text-slate">{stage.handoff}</span>
        </span>
      </button>
    </div>
  )
}

/** Desktop: the journey as a lit path through six glass stops, above a layered glass stage. */
function JourneyDesktop({ stages, active, setActive }) {
  const { t } = useTranslation('services')
  const reduce = useReducedMotion()
  const uid = useId()
  const tabs = useRef([])
  const from = useRef(0)
  const [path, setPath] = useState(() => trail(0, 0))
  const n = stages.length

  const go = (k) => {
    if (k === active) return
    setPath(trail(from.current, k))
    from.current = k
    setActive(k)
  }
  const onKeyDown = (e) => {
    const map = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }
    if (!(e.key in map)) return
    e.preventDefault()
    const k = (map[e.key] + n) % n
    go(k)
    tabs.current[k]?.focus()
  }

  return (
    <div className="hidden lg:block">
      {/* The journey */}
      <Stagger as="div" stagger={0.09} delay={0.2} className="glass-soft relative mt-14 h-[15rem] rounded-[2rem]">
        <svg aria-hidden viewBox="0 0 1000 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${uid}-g`} x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#174b43" /><stop offset=".6" stopColor="#397d68" /><stop offset="1" stopColor="#d8bc8a" />
            </linearGradient>
          </defs>
          <motion.path d={PATH} fill="none" stroke="rgb(32 44 48 / 0.12)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} />
          <motion.path d={PATH} fill="none" stroke={`url(#${uid}-g)`} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={false} animate={{ pathLength: Math.max(active / (n - 1), 0.001) }} transition={{ duration: 0.9, ease: EASE }} />
        </svg>
        {/* A small light travels along the path to the selected stop */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute z-20 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne shadow-[0_0_0_5px_rgb(216_188_138/0.25),0_0_24px_6px_rgb(216_188_138/0.7)]"
          initial={false}
          animate={path}
          transition={{ duration: reduce ? 0 : 0.9, ease: EASE }}
        />
        <div role="tablist" aria-label={t('software.approach.aria')} onKeyDown={onKeyDown} className="absolute inset-0">
          {stages.map((s, k) => {
            const Icon = icons[k]
            const on = k === active
            const done = k < active
            const [x, y] = STOPS[k]
            return (
              <StaggerItem
                as="button"
                y={12}
                key={k}
                ref={(el) => { tabs.current[k] = el }}
                type="button"
                role="tab"
                id={`${uid}-tab-${k}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => go(k)}
                style={{ left: `${x / 10}%`, top: `${y / 2}%` }}
                className="group absolute z-10 flex w-[10.5rem] -translate-x-1/2 -translate-y-7 flex-col items-center rounded-2xl text-center outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
              >
                <span className="relative grid size-14 place-items-center">
                  {on && !reduce && (
                    <motion.span aria-hidden className="absolute inset-0 rounded-full bg-champagne/40" animate={{ scale: [1, 1.45], opacity: [0.55, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }} />
                  )}
                  <span
                    className={`relative grid size-14 place-items-center rounded-full transition-[background-color,color,box-shadow,transform] duration-500 ease-out-expo group-hover:-translate-y-0.5 ${
                      on
                        ? 'scale-110 bg-navy text-champagne shadow-[0_0_0_6px_rgb(255_255_255/0.85),0_18px_32px_-12px_rgb(36_55_71/0.7)]'
                        : done
                          ? 'bg-forest text-white shadow-[0_0_0_6px_rgb(255_255_255/0.7)]'
                          : 'glass text-slate group-hover:text-ink'
                    }`}
                  >
                    {done ? <Check aria-hidden className="size-5" strokeWidth={2.2} /> : <Icon aria-hidden className="size-5" strokeWidth={1.7} />}
                  </span>
                </span>
                <span className={`mt-3 text-xs font-medium tabular-nums ${on ? 'text-gold-ink' : 'text-slate'}`}>{pad(k + 1)}</span>
                <span className={`mt-0.5 text-[0.92rem] font-medium leading-snug transition-colors duration-300 ${on ? 'text-ink' : 'text-slate group-hover:text-ink'}`}>{s.title}</span>
              </StaggerItem>
            )
          })}
        </div>
      </Stagger>

      {/* The stage */}
      <FadeUp delay={0.15} className="relative mt-8">
        <div aria-hidden className="glass-soft absolute inset-x-10 -bottom-3.5 top-5 rounded-[2.25rem] opacity-80" />
        <div aria-hidden className="glass-soft absolute inset-x-20 -bottom-6 top-10 rounded-[2.5rem] opacity-50" />
        <div className="glass relative grid grid-cols-12 gap-10 rounded-[2.25rem] p-8 xl:gap-12 xl:p-10">
          <div className="col-span-5 grid">
            {/* Invisible copies keep the column at the tallest stage's height: nothing jumps */}
            {stages.map((s, k) => (
              <div key={k} aria-hidden inert className="invisible [grid-area:1/1]">
                <StageText stage={s} index={k} total={n} next={stages[(k + 1) % n]} onNext={() => {}} />
              </div>
            ))}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                id={`${uid}-panel`}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${active}`}
                className="[grid-area:1/1]"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: EASE } }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: 'blur(4px)', transition: { duration: 0.25, ease: EASE } }}
              >
                <StageText stage={stages[active]} index={active} total={n} next={stages[(active + 1) % n]} onNext={() => go((active + 1) % n)} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative col-span-7 self-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, filter: 'blur(6px)', transition: { duration: 0.25, ease: EASE } }}
              >
                <StageVisual index={active} className="aspect-[16/11] shadow-[0_40px_80px_-40px_rgb(36_55_71/0.75)]" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </FadeUp>
    </div>
  )
}

/** Mobile and tablet: a vertical journey drawn as you scroll; every stage keeps its full content and visual. */
function JourneyStacked({ stages }) {
  const { t } = useTranslation('services')
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const n = stages.length
  return (
    <ol ref={ref} className="relative mx-auto mt-12 max-w-3xl lg:hidden">
      <span aria-hidden className="absolute bottom-6 left-6 top-6 w-[2px] -translate-x-1/2 rounded-full bg-ink/10" />
      <motion.span aria-hidden style={{ scaleY: fill }} className="absolute bottom-6 left-6 top-6 w-[2px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-forest via-emerald to-champagne" />
      {stages.map((s, k) => {
        const Icon = icons[k]
        const last = k === n - 1
        return (
          <li key={k} className="relative grid grid-cols-[3rem_1fr] gap-3 pb-7 last:pb-0 sm:gap-6">
            <FadeUp y={12} className="relative z-10 pt-5">
              <span className="grid size-12 place-items-center rounded-full bg-navy text-champagne shadow-[0_0_0_5px_var(--color-ivory)]">
                <Icon aria-hidden className="size-5" strokeWidth={1.7} />
              </span>
            </FadeUp>
            <FadeUp y={20} className="glass min-w-0 overflow-hidden rounded-[1.75rem]">
              <StageVisual index={k} className="m-2 aspect-[16/11] rounded-[1.4rem]" />
              <div className="p-5 pt-4 sm:p-7 sm:pt-5">
                <p className="text-sm font-medium tabular-nums text-gold-ink">{t('software.approach.stage', { n: pad(k + 1) })}</p>
                <h3 className="mt-1.5 text-[1.3rem] font-semibold leading-snug tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-2.5 text-slate">{s.summary}</p>
                <h4 className="mt-5 text-sm font-medium text-slate">{t('software.approach.activities')}</h4>
                <ul className="mt-2.5 space-y-2">
                  {s.activities.map((a, i) => (
                    <li key={i} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-emerald-ink" />{a}</li>
                  ))}
                </ul>
                <div className="mt-5 flex items-start gap-3 rounded-2xl bg-champagne-soft/70 p-4 ring-1 ring-champagne/40">
                  <Package aria-hidden strokeWidth={1.6} className="mt-0.5 size-5 shrink-0 text-gold-ink" />
                  <p><span className="block text-xs font-medium uppercase tracking-[0.08em] text-gold-ink">{t('software.approach.receive')}</span><span className="mt-0.5 block font-medium leading-snug">{s.receive}</span></p>
                </div>
                <p className="mt-4 flex gap-2 text-sm text-slate">
                  {last ? <RefreshCw aria-hidden className="mt-0.5 size-4 shrink-0 text-forest" /> : <ArrowDown aria-hidden className="mt-0.5 size-4 shrink-0 text-forest" />}
                  <span><span className="font-medium text-forest">{last ? t('software.approach.loop') : t('software.approach.nextStage', { title: stages[k + 1].short })}</span> — {s.handoff}</span>
                </p>
              </div>
            </FadeUp>
          </li>
        )
      })}
    </ol>
  )
}

/** "Our development approach": the six delivery stages as one connected, visual journey. */
export default function DevelopmentJourney() {
  const { t } = useTranslation('services')
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const stages = t('software.approach.stages', { returnObjects: true })

  return (
    <section id="approach" className="relative overflow-hidden bg-ivory section-y scroll-mt-24" aria-labelledby="appr-h">
      <Ambient reduce={reduce} />
      <div className="container-x relative">
        <Stagger className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <StaggerItem as="p" className="font-medium text-gold-ink">{t('software.approach.eyebrow')}</StaggerItem>
            <StaggerItem as="h2" id="appr-h" className="text-h2 mt-3">{t('software.approach.title')}</StaggerItem>
          </div>
          <StaggerItem as="div" className="lg:col-span-5">
            <p className="text-lead text-slate">{t('software.approach.lead')}</p>
            <p className="mt-3 hidden text-[0.95rem] text-slate lg:block">{t('software.approach.glance')}</p>
          </StaggerItem>
        </Stagger>
        <JourneyDesktop stages={stages} active={active} setActive={setActive} />
        <JourneyStacked stages={stages} />
      </div>
    </section>
  )
}
