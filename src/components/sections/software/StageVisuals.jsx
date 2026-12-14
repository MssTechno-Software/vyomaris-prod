import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'motion/react'
import { Check, CircleCheck, Flag, GitCommitHorizontal, MessageSquare, MousePointer2, Users } from 'lucide-react'
import { EASE } from '../../motion/InView'

/*
 * Miniature, animated previews of what each development stage produces. They play when they come
 * into view (and again whenever a different stage is selected, because the visual remounts).
 * Transform and opacity only, except a few small width/path draws.
 */
const VIEW = { once: true, amount: 0.3 }
const rise = (delay = 0, y = 10) => ({ initial: { opacity: 0, y }, whileInView: { opacity: 1, y: 0 }, viewport: VIEW, transition: { duration: 0.7, delay, ease: EASE } })
const fade = (delay = 0) => ({ initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: VIEW, transition: { duration: 0.6, delay, ease: EASE } })
const grow = (delay, to) => ({ initial: { width: 0 }, whileInView: { width: to }, viewport: VIEW, transition: { duration: 0.9, delay, ease: EASE } })
const draw = (delay = 0, duration = 1.1) => ({ initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: VIEW, transition: { duration, delay, ease: EASE } })
const pop = (delay = 0) => ({ initial: { opacity: 0, scale: 0.6 }, whileInView: { opacity: 1, scale: 1 }, viewport: VIEW, transition: { type: 'spring', stiffness: 260, damping: 20, delay } })

/** Glass window used by every preview. */
function Window({ title, className = '', children }) {
  return (
    <div className={`glass-dark flex flex-col overflow-hidden rounded-2xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-white/25" /><span className="size-2 rounded-full bg-white/25" /><span className="size-2 rounded-full bg-champagne/80" />
        <span className="ml-2 truncate text-[0.7rem] font-medium tracking-wide text-white/70">{title}</span>
      </div>
      <div className="relative flex-1 p-3.5">{children}</div>
    </div>
  )
}

const Bar = ({ delay, to, className = 'bg-white/25' }) => <motion.span {...grow(delay, to)} className={`block h-1.5 rounded-full ${className}`} />

/* 1 — Discovery: what we hear condenses into one brief */
function Discovery({ v }) {
  const icons = [Flag, Users, MessageSquare]
  return (
    <div className="relative h-full">
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {[20, 50, 80].map((y, i) => (
          <motion.path key={i} {...draw(0.5 + i * 0.12)} d={`M34 ${y} C 44 ${y}, 44 50, 52 50`} fill="none" stroke="#d8bc8a" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {v.notes.map((n, i) => {
        const Icon = icons[i]
        return (
          <motion.div key={i} {...rise(0.1 + i * 0.12, 0)} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} className="glass-dark absolute left-0 flex w-[33%] items-center gap-2 rounded-xl px-2.5 py-2 text-[0.72rem] font-medium text-white sm:text-[0.78rem]" style={{ top: `${[20, 50, 80][i]}%`, translateY: '-50%' }}>
            <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-white/10 text-champagne"><Icon aria-hidden className="size-3.5" /></span>
            <span className="truncate">{n}</span>
          </motion.div>
        )
      })}
      <motion.div {...rise(0.75, 14)} className="absolute bottom-[6%] right-0 top-[6%] w-[46%]">
        <Window title={v.doc} className="h-full">
          <div className="space-y-2">
            <Bar delay={0.95} to="85%" className="bg-white/35" /><Bar delay={1.05} to="70%" /><Bar delay={1.15} to="78%" />
          </div>
          <p className="mt-4 text-[0.66rem] font-medium uppercase tracking-[0.12em] text-champagne">{v.priorities}</p>
          <ol className="mt-2 space-y-1.5">
            {[64, 48, 56].map((w, i) => (
              <motion.li key={i} {...rise(1.25 + i * 0.1, 6)} className="flex items-center gap-2">
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-champagne text-[0.55rem] font-bold text-ink">{i + 1}</span>
                <span className="block h-1.5 rounded-full bg-white/25" style={{ width: `${w}%` }} />
              </motion.li>
            ))}
          </ol>
        </Window>
      </motion.div>
    </div>
  )
}

/* 2 — Architecture: interface, services and data, wired together */
function Architecture({ v }) {
  const [web, mobile, api, db, crm] = v.arch
  const Node = ({ label, className, delay, strong }) => (
    <motion.div {...rise(delay, 8)} className={`absolute grid place-items-center rounded-xl px-2 text-center text-[0.7rem] font-medium leading-tight sm:text-[0.76rem] ${strong ? 'bg-champagne text-ink shadow-[0_10px_30px_-12px_rgb(216_188_138/0.8)]' : 'glass-dark text-white'} ${className}`}>{label}</motion.div>
  )
  return (
    <Window title={v.archTitle} className="h-full">
      <div className="relative h-full min-h-40">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {['M27 22 C 27 38, 50 34, 50 44', 'M73 22 C 73 38, 50 34, 50 44', 'M50 58 C 50 68, 27 64, 27 78', 'M50 58 C 50 68, 73 64, 73 78'].map((d, i) => (
            <motion.path key={i} {...draw(0.55 + i * 0.1)} d={d} fill="none" stroke="#d8bc8a" strokeOpacity=".6" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <Node label={web} delay={0.1} className="left-[8%] top-[6%] h-[20%] w-[38%]" />
        <Node label={mobile} delay={0.18} className="right-[8%] top-[6%] h-[20%] w-[38%]" />
        <Node label={api} delay={0.35} strong className="left-[22%] top-[40%] h-[22%] w-[56%]" />
        <Node label={db} delay={0.8} className="bottom-[4%] left-[8%] h-[20%] w-[38%]" />
        <Node label={crm} delay={0.88} className="bottom-[4%] right-[8%] h-[20%] w-[38%]" />
      </div>
    </Window>
  )
}

/* 3 — UI/UX: a wireframe settles into an approved design */
function Design({ v }) {
  const reduce = useReducedMotion()
  return (
    <Window title={v.prototype} className="h-full">
      <div className="relative grid h-full min-h-40 grid-cols-[28%_1fr] gap-2.5">
        <div className="space-y-2 rounded-lg border border-dashed border-white/25 p-2">
          {[80, 60, 70, 50].map((w, i) => <motion.span key={i} {...fade(0.1 + i * 0.06)} className="block h-1.5 rounded-full bg-white/20" style={{ width: `${w}%` }} />)}
        </div>
        <div className="grid grid-rows-[auto_1fr_auto] gap-2.5">
          <motion.div {...fade(0.2)} className="relative h-7 overflow-hidden rounded-lg border border-dashed border-white/25">
            <motion.span {...grow(0.7, '100%')} className="absolute inset-y-0 left-0 bg-champagne/85" />
          </motion.div>
          <div className="grid grid-cols-2 gap-2.5">
            {[0, 1].map((i) => (
              <motion.div key={i} {...fade(0.3 + i * 0.1)} className="relative overflow-hidden rounded-lg border border-dashed border-white/25">
                <motion.span {...fade(0.95 + i * 0.12)} className="absolute inset-0 bg-white/10" />
                <motion.span {...grow(1.05 + i * 0.12, '60%')} className="absolute left-2.5 top-2.5 block h-1.5 rounded-full bg-white/50" />
              </motion.div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <motion.span {...fade(0.4)} className="relative block h-7 w-[42%] overflow-hidden rounded-full border border-dashed border-white/25">
              <motion.span {...fade(1.3)} className="absolute inset-0 rounded-full bg-emerald" />
            </motion.span>
            <motion.span {...pop(2.1)} className="flex items-center gap-1.5 rounded-full bg-emerald/90 px-2.5 py-1 text-[0.68rem] font-semibold text-white">
              <Check aria-hidden className="size-3" strokeWidth={3} />{v.approved}
            </motion.span>
          </div>
        </div>
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute text-white drop-shadow"
            initial={{ left: '80%', top: '20%', opacity: 0 }}
            whileInView={{ left: ['80%', '40%', '40%'], top: ['20%', '86%', '86%'], opacity: [0, 1, 1], scale: [1, 1, 0.85] }}
            viewport={VIEW}
            transition={{ duration: 1.4, delay: 0.9, times: [0, 0.75, 1], ease: EASE }}
          >
            <MousePointer2 className="size-4 fill-white" />
          </motion.span>
        )}
      </div>
    </Window>
  )
}

/* 4 — Development: code lands, the sprint fills, the demo is ready */
function Development({ v }) {
  const lines = [[0, 46, 'bg-champagne/80'], [1, 62, 'bg-white/30'], [2, 38, 'bg-emerald/80'], [2, 54, 'bg-white/30'], [1, 30, 'bg-white/30'], [0, 22, 'bg-champagne/80'], [1, 58, 'bg-white/30']]
  return (
    <Window title="workflow.ts" className="h-full">
      <div className="flex h-full min-h-40 flex-col">
        <div className="flex-1 space-y-2 font-mono">
          {lines.map(([indent, w, c], i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-3 text-right text-[0.6rem] tabular-nums text-white/30">{i + 1}</span>
              <span className="flex-1" style={{ paddingLeft: `${indent * 7}%` }}><Bar delay={0.15 + i * 0.12} to={`${w}%`} className={c} /></span>
            </div>
          ))}
        </div>
        <motion.div {...rise(1.1, 8)} className="mt-3 flex items-center gap-2 rounded-lg bg-white/[0.06] px-2.5 py-1.5 text-[0.68rem] text-white/80">
          <GitCommitHorizontal aria-hidden className="size-3.5 shrink-0 text-champagne" /><span className="truncate font-mono">{v.commit}</span>
        </motion.div>
        <div className="mt-3 flex items-center gap-3">
          <span className="shrink-0 text-[0.68rem] font-medium text-white/70">{v.sprint}</span>
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><motion.span {...grow(1.3, '82%')} className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald to-champagne" /></span>
          <motion.span {...pop(2.1)} className="shrink-0 rounded-full bg-champagne px-2 py-0.5 text-[0.62rem] font-semibold text-ink">{v.demo}</motion.span>
        </div>
      </div>
    </Window>
  )
}

/* 5 — Quality: suites pass one by one; coverage climbs */
function Quality({ v }) {
  const C = 2 * Math.PI * 34
  return (
    <div className="grid h-full grid-cols-[1fr_38%] gap-3">
      <Window title="QA" className="h-full">
        <ul className="space-y-3">
          {v.tests.map((name, i) => (
            <li key={i} className="flex items-center gap-2.5">
              <span className="w-[42%] truncate text-[0.7rem] text-white/80 sm:text-[0.74rem]">{name}</span>
              <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><motion.span {...grow(0.2 + i * 0.25, '100%')} className="absolute inset-y-0 left-0 rounded-full bg-emerald" /></span>
              <motion.span {...pop(0.9 + i * 0.25)} className="grid size-4 shrink-0 place-items-center rounded-full bg-emerald text-white"><Check aria-hidden className="size-2.5" strokeWidth={3.5} /></motion.span>
            </li>
          ))}
        </ul>
      </Window>
      <motion.div {...rise(0.3, 12)} className="glass-dark grid place-items-center rounded-2xl p-3">
        <div className="relative">
          <svg viewBox="0 0 80 80" className="size-[clamp(4.5rem,9vw,7rem)] -rotate-90" aria-hidden>
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="6" />
            <motion.circle cx="40" cy="40" r="34" fill="none" stroke="#d8bc8a" strokeWidth="6" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} whileInView={{ strokeDashoffset: C * 0.06 }} viewport={VIEW} transition={{ duration: 1.8, delay: 0.5, ease: EASE }} />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[clamp(0.95rem,1.6vw,1.25rem)] font-semibold tabular-nums text-white">94%</span>
        </div>
        <span className="mt-1 text-center text-[0.68rem] text-white/70">{v.coverage}</span>
      </motion.div>
    </div>
  )
}

/* 6 — Deployment: the release moves through the pipeline and goes live */
function Deployment({ v }) {
  const reduce = useReducedMotion()
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="glass-dark relative rounded-2xl px-4 py-4">
        <div className="relative flex items-center justify-between">
          <span aria-hidden className="absolute inset-x-[10%] top-[0.85rem] h-[2px] rounded-full bg-white/10" />
          <motion.span aria-hidden {...grow(0.3, '80%')} className="absolute left-[10%] top-[0.85rem] h-[2px] rounded-full bg-gradient-to-r from-emerald to-champagne" />
          {v.steps.map((s, i) => (
            <motion.div key={i} {...pop(0.25 + i * 0.4)} className="relative flex w-1/3 flex-col items-center gap-1.5">
              <span className={`grid size-7 place-items-center rounded-full ${i === 2 ? 'bg-champagne text-ink' : 'bg-emerald text-white'}`}><CircleCheck aria-hidden className="size-4" /></span>
              <span className="text-center text-[0.66rem] font-medium text-white/80 sm:text-[0.72rem]">{s}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <Window title={v.uptime} className="flex-1">
        <div className="flex h-full min-h-24 flex-col">
          <div className="flex items-center justify-between">
            <motion.span {...pop(1.3)} className="flex items-center gap-1.5 rounded-full bg-emerald/20 px-2.5 py-1 text-[0.68rem] font-semibold text-white">
              <span className="relative flex size-2">
                {!reduce && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald opacity-60" />}
                <span className="relative inline-flex size-2 rounded-full bg-emerald" />
              </span>
              {v.live}
            </motion.span>
            <span className="text-[0.95rem] font-semibold tabular-nums text-white">99.9%</span>
          </div>
          <svg aria-hidden viewBox="0 0 200 50" preserveAspectRatio="none" className="mt-2 w-full flex-1">
            <motion.path {...draw(1.4, 1.6)} d="M0 38 C 20 30, 30 34, 45 28 S 75 30, 90 22 S 120 26, 135 16 S 170 18, 200 10" fill="none" stroke="#d8bc8a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </Window>
    </div>
  )
}

const visuals = [Discovery, Architecture, Design, Development, Quality, Deployment]

/** Navy stage canvas (the Software practice colour) holding the preview for one stage. */
export default function StageVisual({ index, className = '' }) {
  const { t } = useTranslation('services')
  const v = t('software.approach.visual', { returnObjects: true })
  const reduce = useReducedMotion()
  const Visual = visuals[index]
  return (
    <div className={`on-dark relative overflow-hidden rounded-[1.75rem] bg-navy ${className}`} role="img" aria-label={t('software.approach.preview')}>
      {/* Fine grid and a soft light: a quiet technical backdrop for the glass */}
      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <span aria-hidden className="absolute -right-16 -top-16 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(216_188_138/0.22),transparent)]" />
      <span aria-hidden className="absolute -bottom-20 -left-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(57_125_104/0.35),transparent)]" />
      <motion.div
        aria-hidden
        className="relative h-full p-5 sm:p-7"
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Visual v={v} />
      </motion.div>
    </div>
  )
}
