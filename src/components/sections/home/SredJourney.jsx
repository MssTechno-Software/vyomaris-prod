import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { CircleHelp, Lightbulb, FlaskConical, FileText, FolderCheck } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]
const STEP_MS = 520 // activation pace while the journey first plays
const CYCLE_MS = 2800 // afterwards, a soft highlight moves from stage to stage

// Letter navy for outlines, ribbon blue for work in progress, gold for what it leads to
const INK = '#11264a'
const BLUE = '#0b74c5'
const GOLD = '#dca03a'
const CH = '#f0c268'

/* ───────────── Stage illustrations (viewBox 160×84). `on` = stage reached. ───────────── */

function UncertaintyArt({ on }) {
  return (
    <svg viewBox="0 0 160 84" className="h-full w-full" aria-hidden>
      {/* known methods, tried and ruled out */}
      {[22, 38, 54].map((y, i) => (
        <g key={y}>
          <rect x="14" y={y} width="58" height="8" rx="4" fill={INK} opacity=".1" />
          <motion.line x1="12" x2="76" y1={y + 4} y2={y + 4} stroke={GOLD} strokeWidth="1.4" strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }} animate={on ? { pathLength: 1, opacity: 0.8 } : {}} transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: EASE }} />
        </g>
      ))}
      {/* the open question */}
      <motion.circle cx="118" cy="42" r="25" fill="none" stroke={BLUE} strokeWidth="1.4" strokeDasharray="3 5" animate={on ? { rotate: 360 } : {}} transition={{ duration: 24, ease: 'linear', repeat: Infinity }} />
      <circle cx="118" cy="42" r="16" fill={on ? '#38b4ea' : 'transparent'} fillOpacity=".18" className="transition-[fill] duration-700" />
      <text x="118" y="49" textAnchor="middle" fontSize="21" fontWeight="600" fill={on ? BLUE : INK} opacity={on ? 1 : 0.4} fontFamily="'Geist Variable', sans-serif">?</text>
    </svg>
  )
}

function HypothesisArt({ on }) {
  const { t } = useTranslation('home')
  return (
    <svg viewBox="0 0 160 84" className="h-full w-full" aria-hidden>
      {/* bulb */}
      <motion.g animate={on ? { opacity: [0.75, 1, 0.75] } : { opacity: 0.5 }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <circle cx="34" cy="36" r="14" fill={on ? CH : 'transparent'} fillOpacity=".45" stroke={on ? GOLD : INK} strokeOpacity={on ? 1 : 0.3} strokeWidth="1.5" />
        <rect x="28" y="52" width="12" height="4" rx="1.5" fill={INK} opacity=".35" />
        <rect x="29.5" y="58" width="9" height="3" rx="1.5" fill={INK} opacity=".25" />
      </motion.g>
      {[[-90, 14], [-45, 12], [-135, 12], [0, 10], [180, 10]].map(([a, len], i) => {
        const r = (a * Math.PI) / 180
        return (
          <motion.line key={a} x1={34 + Math.cos(r) * 18} y1={36 + Math.sin(r) * 18} x2={34 + Math.cos(r) * (18 + len * 0.5)} y2={36 + Math.sin(r) * (18 + len * 0.5)}
            stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" initial={{ opacity: 0 }} animate={on ? { opacity: 0.85 } : {}} transition={{ delay: 0.2 + i * 0.06 }} />
        )
      })}
      {/* if / then */}
      {[[t('journey.if'), 22, 54], [t('journey.then'), 50, 44]].map(([label, y, w], i) => (
        <motion.g key={label} initial={{ opacity: 0, x: 6 }} animate={on ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.25 + i * 0.15, duration: 0.6, ease: EASE }}>
          <text x="66" y={y + 8} fontSize="9.5" fontWeight="600" fill={BLUE} fontFamily="'Geist Variable', sans-serif">{label}</text>
          <rect x="92" y={y + 2} width={w} height="6" rx="3" fill={INK} opacity=".24" />
          <rect x="66" y={y + 14} width={w + 20} height="5" rx="2.5" fill={INK} opacity=".12" />
        </motion.g>
      ))}
    </svg>
  )
}

function ExperimentsArt({ on }) {
  const pts = [[30, 56], [62, 50], [94, 58], [128, 24]]
  return (
    <svg viewBox="0 0 160 84" className="h-full w-full" aria-hidden>
      <line x1="18" y1="70" x2="146" y2="70" stroke={INK} strokeOpacity=".16" />
      <line x1="18" y1="12" x2="18" y2="70" stroke={INK} strokeOpacity=".16" />
      <line x1="18" y1="30" x2="146" y2="30" stroke={GOLD} strokeOpacity=".7" strokeDasharray="3 4" />
      <motion.polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={BLUE} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={{ delay: 0.1, duration: 1.1, ease: EASE }} />
      {pts.map(([x, y], i) => {
        const win = i === pts.length - 1
        return (
          <motion.g key={x} initial={{ opacity: 0, scale: 0.4 }} animate={on ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.25 + i * 0.22, duration: 0.45, ease: EASE }}>
            <circle cx={x} cy={y} r={win ? 6 : 4.5} fill={win ? CH : '#fff'} stroke={win ? GOLD : INK} strokeOpacity={win ? 1 : 0.35} strokeWidth="1.4" />
            {win
              ? <path d={`M${x - 2.6} ${y}l1.8 1.8 3.4-3.8`} fill="none" stroke="#11264a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              : <path d={`M${x - 1.8} ${y - 1.8}l3.6 3.6M${x + 1.8} ${y - 1.8}l-3.6 3.6`} stroke={INK} strokeOpacity=".55" strokeWidth="1.1" strokeLinecap="round" />}
            <text x={x} y="80" textAnchor="middle" fontSize="7.5" fill={INK} opacity=".6" fontFamily="'Geist Variable', sans-serif">T{i + 1}</text>
          </motion.g>
        )
      })}
    </svg>
  )
}

function EvidenceArt({ on }) {
  return (
    <svg viewBox="0 0 160 84" className="h-full w-full" aria-hidden>
      {/* stacked records */}
      {[0, 1, 2].map((i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 8 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 + i * 0.14, duration: 0.6, ease: EASE }}>
          <rect x={18 + i * 9} y={20 - i * 6} width="58" height="56" rx="6" fill={i === 2 ? '#fff' : BLUE} stroke={i === 2 ? INK : 'none'} strokeOpacity=".12" opacity={i === 2 ? 1 : 0.12 + i * 0.08} />
          {i === 2 && [12, 22, 32, 42].map((dy, k) => <rect key={dy} x={44} y={8 + dy} width={k % 2 ? 28 : 38} height="4" rx="2" fill="#0b74c5" opacity=".35" />)}
          {i === 2 && <rect x="44" y="6" width="20" height="4" rx="2" fill={CH} />}
        </motion.g>
      ))}
      {/* commit timeline */}
      <line x1="104" y1="14" x2="104" y2="72" stroke={INK} strokeOpacity=".16" />
      {[18, 34, 50, 66].map((y, i) => (
        <motion.g key={y} initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={{ delay: 0.4 + i * 0.12 }}>
          <circle cx="104" cy={y} r="3.5" fill={i === 3 ? CH : '#fff'} stroke={i === 3 ? GOLD : BLUE} strokeWidth="1.3" />
          <rect x="114" y={y - 2.5} width={[32, 24, 36, 28][i]} height="5" rx="2.5" fill={INK} opacity=".18" />
        </motion.g>
      ))}
    </svg>
  )
}

function ClaimArt({ on }) {
  return (
    <svg viewBox="0 0 160 84" className="h-full w-full" aria-hidden>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={on ? { opacity: 1, y: 0 } : { opacity: 0.6 }} transition={{ duration: 0.7, ease: EASE }}>
        <rect x="42" y="8" width="68" height="70" rx="7" fill="#fff" stroke={INK} strokeOpacity=".12" />
        <path d="M49 8h54a7 7 0 0 1 7 7v7H42v-7a7 7 0 0 1 7-7z" fill={CH} />
        <text x="50" y="18.5" fontSize="7" fontWeight="700" fill="#11264a" fontFamily="'Geist Variable', sans-serif" letterSpacing=".6">SR&amp;ED CLAIM</text>
        {[32, 41, 50, 59].map((y, i) => <rect key={y} x="50" y={y} width={[44, 36, 48, 30][i]} height="4" rx="2" fill="#0b74c5" opacity=".3" />)}
      </motion.g>
      {/* approval seal */}
      <motion.circle cx="112" cy="62" r="13" fill={BLUE} stroke="#fff" strokeWidth="2.5"
        initial={{ scale: 0 }} animate={on ? { scale: 1 } : {}} transition={{ delay: 0.45, type: 'spring', stiffness: 220, damping: 16 }} />
      <motion.path d="M106 62l4 4 8-8.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={on ? { pathLength: 1 } : {}} transition={{ delay: 0.75, duration: 0.5, ease: EASE }} />
    </svg>
  )
}

const stages = [
  { icon: CircleHelp, Art: UncertaintyArt },
  { icon: Lightbulb, Art: HypothesisArt },
  { icon: FlaskConical, Art: ExperimentsArt },
  { icon: FileText, Art: EvidenceArt },
  { icon: FolderCheck, Art: ClaimArt },
]

/**
 * SR&ED journey: five stages joined by a line that fills from the first stage to the last,
 * each stage lighting up as it is reached. Afterwards a soft highlight keeps moving through the
 * stages. Fully readable without motion: with reduced motion every stage is shown complete.
 */
export default function SredJourney({ className = '' }) {
  const { t } = useTranslation('home')
  const copy = t('journey.stages', { returnObjects: true })
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.35 })
  const [step, setStep] = useState(reduce ? stages.length - 1 : -1)
  const [focus, setFocus] = useState(-1)
  const played = step >= stages.length - 1

  // First pass: activate stages in order once visible.
  useEffect(() => {
    if (reduce) { setStep(stages.length - 1); return }
    if (!inView || played) return
    const t = setTimeout(() => setStep((s) => s + 1), step < 0 ? 250 : STEP_MS)
    return () => clearTimeout(t)
  }, [inView, step, played, reduce])

  // Then: a gentle highlight cycles through the stages while the section is on screen.
  useEffect(() => {
    if (reduce || !played || !inView) return
    const t = setTimeout(() => setFocus((f) => (f + 1) % stages.length), focus < 0 ? 900 : CYCLE_MS)
    return () => clearTimeout(t)
  }, [played, inView, focus, reduce])

  return (
    <ol ref={ref} className={`relative grid gap-4 md:grid-cols-5 md:gap-0 ${className}`}>
      {stages.map((st, i) => {
        const s = { ...st, ...copy[i] }
        const on = i <= step
        const lit = played ? focus === i : step === i
        const last = i === stages.length - 1
        return (
          <li key={i} className="relative grid grid-cols-[3.5rem_1fr] gap-4 md:flex md:flex-col md:gap-0 md:px-2">
            {/* connector to the next stage: vertical on mobile, horizontal on desktop */}
            {!last && (
              <span aria-hidden className="absolute left-7 top-14 -bottom-4 w-px md:left-1/2 md:right-[-50%] md:top-7 md:bottom-auto md:h-px md:w-auto">
                <span className="absolute inset-0 bg-navy/12" />
                <motion.span
                  className="absolute inset-0 origin-top-left bg-gradient-to-b from-aqua to-gold md:bg-gradient-to-r"
                  initial={false}
                  animate={{ scale: i < step ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : STEP_MS / 1000, ease: 'linear' }}
                />
              </span>
            )}

            {/* numbered node */}
            <div className="relative z-10 flex md:justify-center">
              <span
                className={`relative grid size-14 place-items-center rounded-full transition-[background-color,color,box-shadow] duration-500 ${
                  on ? `${last ? 'tile-gold' : ''} tile rounded-full outline-6 outline-white/70` : 'bg-white text-slate/60 ring-1 ring-line'
                }`}
              >
                {lit && !reduce && <span aria-hidden className={`absolute inset-0 animate-[pulse-ring_2.2s_ease-out_infinite] rounded-full ${last ? 'bg-gold' : 'bg-aqua'}`} />}
                <motion.span className="relative" animate={on && !reduce ? { scale: [0.6, 1.12, 1] } : {}} transition={{ duration: 0.6, ease: EASE }}>
                  <s.icon aria-hidden className="size-6" strokeWidth={1.6} />
                </motion.span>
                <span className={`absolute -right-1 -top-1 grid size-5 place-items-center rounded-full text-[0.62rem] font-semibold tabular-nums ring-2 ring-white transition-colors duration-500 ${on ? 'bg-navy text-white' : 'bg-mist text-slate'}`}>
                  {i + 1}
                </span>
              </span>
            </div>

            {/* stage card */}
            <div
              className={`rounded-[1.25rem] p-4 ring-1 transition-[background-color,box-shadow,transform] duration-700 ease-out-expo md:mt-6 md:flex-1 ${
                lit ? 'bg-white ring-blue/25 shadow-[0_24px_44px_-26px_rgb(11_116_197/0.5)] md:-translate-y-1' : on ? 'bg-white/80 ring-navy/8' : 'bg-white/40 ring-navy/5'
              }`}
            >
              <div className={`h-[4.6rem] overflow-hidden rounded-xl bg-[linear-gradient(150deg,#eef8fe,#fdf6e6)] px-1.5 py-1 transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-45'}`}>
                <s.Art on={on} />
              </div>
              <p className={`mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${on ? 'text-gold-ink' : 'text-slate'}`}>{t('journey.stage', { n: String(i + 1).padStart(2, '0') })}</p>
              <h3 className="mt-1 text-[1.05rem] font-semibold leading-snug">{s.title}</h3>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-slate">{s.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
