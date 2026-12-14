import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, animate, motion, useInView, useReducedMotion } from 'motion/react'
import { Globe, Building2, Workflow, Network, Database, Boxes, Check, LoaderCircle, LayoutDashboard, GitMerge, Cable, RefreshCw } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]
const VIEW_MS = 4800

/* ─────────────── Geometry (shared by SVG connectors and HTML modules) ─────────────── */
const W = 680
const H = 540
const MOD = { w: 150, h: 60 }
const APP = { x: 200, y: 90, w: 280, h: 360 }
const PORTS = [190, 270, 350]

const modules = [
  { id: 'web', icon: Globe, side: 'L', row: 0 },
  { id: 'enterprise', icon: Building2, side: 'L', row: 1 },
  { id: 'automation', icon: Workflow, side: 'L', row: 2 },
  { id: 'integrations', icon: Network, side: 'R', row: 0 },
  { id: 'data', icon: Database, side: 'R', row: 1 },
  { id: 'custom', icon: Boxes, side: 'R', row: 2 },
].map((m) => {
  const x = m.side === 'L' ? 0 : W - MOD.w
  const y = 40 + m.row * 200
  const ax = m.side === 'L' ? MOD.w : W - MOD.w
  const ay = y + MOD.h / 2
  const px = m.side === 'L' ? APP.x : APP.x + APP.w
  const py = PORTS[m.row]
  const mid = (ax + px) / 2
  return { ...m, x, y, port: [px, py], d: `M${ax} ${ay} C ${mid} ${ay}, ${mid} ${py}, ${px} ${py}` }
})

const pct = (v, total) => `${(v / total) * 100}%`

/* ─────────────── Views shown inside the platform window ─────────────── */
const views = [
  { id: 'dashboard', icon: LayoutDashboard, active: ['web', 'data'] },
  { id: 'workflows', icon: GitMerge, active: ['automation', 'enterprise'] },
  { id: 'integrations', icon: Cable, active: ['integrations', 'custom'] },
]

function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (el) el.textContent = `0${suffix}`
    const c = animate(0, to, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => { if (el) el.textContent = v.toLocaleString('en-CA', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix },
    })
    return () => c.stop()
  }, [to, decimals, suffix])
  return <span ref={ref} />
}

function DashboardView() {
  const { t } = useTranslation('home')
  const line = 'M0 46 C 18 42, 30 30, 48 33 S 80 18, 100 22 S 138 8, 160 12 S 196 4, 220 6'
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          [t('platform.orders'), 1284, 0, ''],
          [t('platform.automated'), 92, 0, '%'],
          [t('platform.uptime'), 99.9, 1, '%'],
        ].map(([k, v, d, s], i) => (
          <motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: EASE }} className="rounded-lg bg-white/[0.06] px-2 py-1.5 ring-1 ring-white/[0.06]">
            <p className="text-[0.6rem] uppercase tracking-[0.08em] text-white/55">{k}</p>
            <p className="text-[0.9rem] font-semibold tabular-nums text-white"><CountUp to={v} decimals={d} suffix={s} /></p>
          </motion.div>
        ))}
      </div>
      <div className="relative flex-1 rounded-lg bg-white/[0.04] p-2 ring-1 ring-white/[0.06]">
        <div className="flex items-center justify-between text-[0.62rem] text-white/55"><span>{t('platform.throughput')}</span><span className="text-champagne">+18%</span></div>
        <svg viewBox="0 0 220 52" preserveAspectRatio="none" className="mt-1 h-[calc(100%-1.1rem)] w-full overflow-visible">
          <defs>
            <linearGradient id="sp-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#d8bc8a" stopOpacity=".35" />
              <stop offset="1" stopColor="#d8bc8a" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[13, 26, 39].map((y) => <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="#fff" strokeOpacity=".06" vectorEffect="non-scaling-stroke" />)}
          <motion.path d={`${line} L220 52 L0 52 Z`} fill="url(#sp-area)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }} />
          <motion.path d={line} fill="none" stroke="#d8bc8a" strokeWidth="1.6" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 1.4, ease: EASE }} />
        </svg>
      </div>
      <div className="flex h-9 items-end gap-1">
        {[30, 55, 42, 70, 48, 82, 64, 90, 58, 76, 68, 95].map((h, i) => (
          <motion.span key={i} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.3 + i * 0.04, duration: 0.7, ease: EASE }} style={{ height: `${h}%` }} className={`flex-1 origin-bottom rounded-sm ${i === 11 ? 'bg-champagne' : 'bg-emerald/70'}`} />
        ))}
      </div>
    </div>
  )
}

function WorkflowsView() {
  const { t } = useTranslation('home')
  const steps = t('platform.steps', { returnObjects: true })
  const [done, setDone] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setDone((d) => Math.min(d + 1, steps.length)), 850)
    return () => clearInterval(t)
  }, [steps.length])
  return (
    <ol className="relative flex h-full flex-col justify-between py-1">
      <span aria-hidden className="absolute bottom-5 left-[0.9rem] top-5 w-px bg-white/10" />
      <motion.span aria-hidden className="absolute left-[0.9rem] top-5 w-px origin-top bg-champagne/70" style={{ height: 'calc(100% - 2.5rem)' }} initial={{ scaleY: 0 }} animate={{ scaleY: Math.min(done, steps.length - 1) / (steps.length - 1) }} transition={{ duration: 0.7, ease: EASE }} />
      {steps.map((s, i) => {
        const state = i < done ? 'done' : i === done ? 'running' : 'queued'
        return (
          <motion.li key={s} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }} className="relative flex items-center gap-2.5 rounded-lg bg-white/[0.04] py-1.5 pl-1 pr-2 ring-1 ring-white/[0.06]">
            <span className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-full transition-colors duration-500 ${state === 'done' ? 'bg-emerald text-white' : state === 'running' ? 'bg-champagne text-ink' : 'bg-navy-deep text-white/40 ring-1 ring-white/15'}`}>
              {state === 'done' ? <Check className="size-3.5" strokeWidth={3} /> : state === 'running' ? <LoaderCircle className="size-3.5 animate-spin" /> : <span className="size-1 rounded-full bg-current" />}
            </span>
            <span className="flex-1 truncate text-[0.72rem] text-white/85">{s}</span>
            <span className={`text-[0.6rem] uppercase tracking-[0.08em] ${state === 'done' ? 'text-[#9fd3bd]' : state === 'running' ? 'text-champagne' : 'text-white/35'}`}>{t(`platform.${state}`)}</span>
          </motion.li>
        )
      })}
    </ol>
  )
}

function IntegrationsView() {
  const { t } = useTranslation('home')
  const rows = t('platform.rows', { returnObjects: true }).map(([name, meta], i) => [name, meta, [1, 0.82, 0.64, 0.4][i]])
  return (
    <ul className="flex h-full flex-col justify-between py-1">
      {rows.map(([name, meta, v], i) => (
        <motion.li key={name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }} className="rounded-lg bg-white/[0.04] px-2.5 py-1.5 ring-1 ring-white/[0.06]">
          <div className="flex items-center justify-between text-[0.7rem]">
            <span className="flex items-center gap-1.5 font-medium text-white/90"><RefreshCw className={`size-3 text-champagne ${v < 1 ? 'animate-spin [animation-duration:2.4s]' : ''}`} />{name}</span>
            <span className="text-white/45">{meta}</span>
          </div>
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
            <motion.span className="block h-full origin-left rounded-full bg-gradient-to-r from-emerald to-champagne" initial={{ scaleX: 0 }} animate={{ scaleX: v }} transition={{ delay: 0.2 + i * 0.1, duration: 1.3, ease: EASE }} />
          </div>
        </motion.li>
      ))}
    </ul>
  )
}

const viewComponents = { dashboard: DashboardView, workflows: WorkflowsView, integrations: IntegrationsView }

/* ─────────────── Platform window ─────────────── */
function PlatformWindow({ view, setView, className = '' }) {
  const { t } = useTranslation('home')
  const View = viewComponents[view.id]
  return (
    <div className={`glass-dark flex flex-col overflow-hidden rounded-[1.25rem] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
        <span className="flex gap-1"><span className="size-2 rounded-full bg-white/25" /><span className="size-2 rounded-full bg-white/25" /><span className="size-2 rounded-full bg-champagne/80" /></span>
        <span className="mx-auto flex items-center gap-1.5 rounded-md bg-white/[0.07] px-2.5 py-0.5 text-[0.62rem] text-white/60">
          <span className="size-1.5 rounded-full bg-emerald" />{t('platform.url')}
        </span>
      </div>
      <div className="relative flex gap-1 px-2.5 pt-2.5">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            tabIndex={-1}
            onClick={() => setView(v.id)}
            className={`relative flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-[0.66rem] font-medium transition-colors duration-300 ${view.id === v.id ? 'text-ink' : 'text-white/60 hover:text-white'}`}
          >
            {view.id === v.id && <motion.span layoutId="sp-tab" className="absolute inset-0 rounded-md bg-champagne" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <v.icon className="relative size-3" />
            <span className="relative">{t(`platform.views.${v.id}`)}</span>
          </button>
        ))}
      </div>
      <div className="relative min-h-0 flex-1 p-2.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={view.id}
            className="h-full"
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <View />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-3 py-2 text-[0.6rem] text-white/50">
        <span className="flex items-center gap-1.5">
          <span className="relative grid size-1.5 place-items-center"><span className="absolute inset-0 animate-[pulse-ring_1.8s_ease-out_infinite] rounded-full bg-emerald" /><span className="size-1.5 rounded-full bg-emerald" /></span>
          All services healthy
        </span>
        <span>{t('platform.release')}</span>
      </div>
    </div>
  )
}

function ModuleChip({ m, active, className = '', style }) {
  const { t } = useTranslation('home')
  return (
    <div
      style={style}
      className={`flex items-center gap-2.5 rounded-2xl px-3 transition-[background-color,box-shadow,border-color] duration-700 ease-out-expo ${
        active ? 'border border-champagne/50 bg-champagne/[0.14] shadow-[0_0_0_4px_rgb(216_188_138/0.06),0_18px_40px_-20px_rgb(216_188_138/0.45)]' : 'border border-white/10 bg-white/[0.04]'
      } ${className}`}
    >
      <span className={`grid size-8 shrink-0 place-items-center rounded-xl transition-colors duration-700 ${active ? 'bg-champagne text-ink' : 'bg-white/[0.07] text-champagne'}`}>
        <m.icon className="size-4" strokeWidth={1.8} />
      </span>
      <span className="text-[0.78rem] font-medium leading-tight text-white">{t(`platform.modules.${m.id}`)}</span>
    </div>
  )
}

/**
 * Animated software architecture: one platform at the centre, six capability modules around it.
 * The platform cycles through three live views; the modules each view relies on light up
 * and data visibly flows along their connections.
 */
export default function SoftwarePlatform() {
  const { t } = useTranslation('home')
  const reduce = useReducedMotion()
  const rootRef = useRef(null)
  const inView = useInView(rootRef, { amount: 0.3 })
  const [viewId, setViewId] = useState(views[0].id)
  const [paused, setPaused] = useState(false)
  const view = views.find((v) => v.id === viewId)

  useEffect(() => {
    if (reduce || paused || !inView) return
    const t = setTimeout(() => {
      const i = views.findIndex((v) => v.id === viewId)
      setViewId(views[(i + 1) % views.length].id)
    }, VIEW_MS)
    return () => clearTimeout(t)
  }, [viewId, paused, reduce, inView])

  const isActive = (id) => view.active.includes(id)

  return (
    <figure
      ref={rootRef}
      role="img"
      aria-label={t('platform.aria')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      {/* Ambient light behind the platform */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[2rem]">
        <div className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 animate-[drift_14s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(57_125_104/0.45),transparent)] blur-2xl" />
        <div className="absolute right-[10%] top-[8%] size-[40%] animate-[drift_18s_ease-in-out_infinite_reverse] rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.18),transparent)] blur-2xl" />
      </div>

      {/* ≥ sm: connected architecture */}
      <div aria-hidden className="relative mx-auto hidden w-full max-w-[720px] sm:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible">
          {/* faint grid */}
          <defs>
            <pattern id="sp-grid" width="34" height="34" patternUnits="userSpaceOnUse">
              <path d="M34 0H0V34" fill="none" stroke="#fff" strokeOpacity=".04" />
            </pattern>
            <radialGradient id="sp-fade" cx="50%" cy="50%" r="60%">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="sp-mask"><rect width={W} height={H} fill="url(#sp-fade)" /></mask>
          </defs>
          <rect width={W} height={H} fill="url(#sp-grid)" mask="url(#sp-mask)" />

          {modules.map((m, i) => {
            const on = isActive(m.id)
            return (
              <g key={m.id}>
                <motion.path
                  d={m.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity=".16"
                  strokeWidth="1.4"
                  initial={{ pathLength: 0 }}
                  animate={inView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: EASE }}
                />
                <path
                  d={m.d}
                  fill="none"
                  stroke="#d8bc8a"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray="4 12"
                  className="transition-opacity duration-700"
                  style={{ opacity: on ? 0.95 : 0, animation: reduce ? 'none' : 'dashflow 1.4s linear infinite' }}
                />
                {on && !reduce && (
                  <circle r="3.5" fill="#f1e6d1" style={{ filter: 'drop-shadow(0 0 6px rgb(216 188 138 / 0.9))' }}>
                    <animateMotion dur="1.9s" repeatCount="indefinite" path={m.d} begin={`${i * 0.25}s`} />
                  </circle>
                )}
                <circle cx={m.port[0]} cy={m.port[1]} r="4" fill={on ? '#d8bc8a' : '#1a2936'} stroke="#d8bc8a" strokeOpacity={on ? 1 : 0.5} className="transition-[fill] duration-700" />
              </g>
            )
          })}
        </svg>

        {modules.map((m, i) => (
          <motion.div
            key={m.id}
            className="absolute"
            style={{ left: pct(m.x, W), top: pct(m.y, H), width: pct(MOD.w, W), height: pct(MOD.h, H) }}
            initial={{ opacity: 0, x: m.side === 'L' ? -16 : 16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 + i * 0.08, ease: EASE }}
          >
            <ModuleChip m={m} active={isActive(m.id)} className="h-full" />
          </motion.div>
        ))}

        <motion.div
          className="absolute"
          style={{ left: pct(APP.x, W), top: pct(APP.y, H), width: pct(APP.w, W), height: pct(APP.h, H) }}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
        >
          <LayoutGroup id="sp-desktop"><PlatformWindow view={view} setView={setViewId} className="h-full" /></LayoutGroup>
        </motion.div>
      </div>

      {/* < sm: stacked version (no connectors) */}
      <div aria-hidden className="sm:hidden">
        <LayoutGroup id="sp-mobile"><PlatformWindow view={view} setView={setViewId} className="h-[22rem]" /></LayoutGroup>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {modules.map((m) => <ModuleChip key={m.id} m={m} active={isActive(m.id)} className="h-14" />)}
        </div>
      </div>
    </figure>
  )
}
