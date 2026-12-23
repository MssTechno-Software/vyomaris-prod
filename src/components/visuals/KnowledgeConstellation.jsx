import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import KnowledgeArt from '../illustrations/KnowledgeArt'
import { knowledgeTopics } from '../../data/knowledgeLab'
import { EASE } from '../motion/InView'

/** One editorial card in the fanned stack. */
function DocCard({ entry, t, className = '', front = false, linkRef }) {
  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem]"><KnowledgeArt topic={entry.topic} /></div>
      <div className="px-2 pb-2 pt-3.5 text-left">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gold-ink">{t(`formats.${entry.format}`)}</p>
        <p className="mt-1.5 line-clamp-2 font-[family-name:var(--font-display)] text-[1.05rem] font-semibold leading-snug text-ink">{entry.title}</p>
        <div className="mt-3 grid gap-1.5">
          <span className="block h-1.5 w-full rounded-full bg-ink/[0.07]" />
          <span className="block h-1.5 w-4/5 rounded-full bg-ink/[0.07]" />
        </div>
      </div>
    </>
  )
  const cls = `glass relative block w-full rounded-[1.3rem] p-2 ${className}`
  if (!front) return <div aria-hidden className={cls}>{body}</div>
  return (
    <Link ref={linkRef} to={`/insights/knowledge-lab/${entry.slug}`} aria-label={`${t('readMoreAria', { title: entry.title })}`} className={`${cls} group transition-shadow duration-500 hover:shadow-[0_30px_60px_-28px_rgb(22_56_107/0.5)]`}>
      {body}
      <span aria-hidden className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-white/90 text-blue-ink opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100"><ArrowUpRight className="size-4" /></span>
    </Link>
  )
}

// Design size of the composition. It is laid out once at this size and scaled as a whole to fit the
// column, so the cards keep their proportions and spacing at every width instead of drifting apart.
const STAGE_W = 700
const STAGE_H = 520
const COMPACT_BELOW = 540 // narrower than this: main stack only, at natural size

/** Market signal: an illustrative research graphic (no data). */
function SignalCard({ t, reduce }) {
  const bars = [0.42, 0.58, 0.5, 0.7, 0.64, 0.86]
  return (
    <div className="glass rounded-[1.3rem] p-4">
      <div className="flex items-center justify-between">
        <p className="text-[0.8rem] font-semibold text-ink">{t('visual.signal')}</p>
        <span className="text-[0.66rem] font-medium text-slate">{t('visual.caption')}</span>
      </div>
      <div className="mt-4 flex h-20 items-end gap-2">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className={`flex-1 origin-bottom rounded-t-md ${i === bars.length - 1 ? 'bg-blue' : 'bg-[linear-gradient(180deg,var(--color-aqua),var(--color-sky))]'}`}
            style={{ height: `${h * 100}%` }}
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, delay: 1.1 + i * 0.08, ease: EASE }}
          />
        ))}
      </div>
      <svg viewBox="0 0 100 24" className="mt-3 h-6 w-full overflow-visible">
        <motion.path d="M0,20 C15,18 22,12 35,14 C50,16 58,6 72,8 C84,10 90,3 100,2" fill="none" stroke="var(--color-gold-ink)" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 1.3, ease: EASE }} />
      </svg>
    </div>
  )
}

/** Knowledge map: the seven research topics, connected. */
function MapCard({ t, reduce }) {
  const nodes = knowledgeTopics.map((tp, i) => {
    const a = (i / knowledgeTopics.length) * Math.PI * 2 - Math.PI / 2
    return { ...tp, x: 50 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 36 }
  })
  return (
    <div className="glass rounded-[1.3rem] p-4">
      <div className="flex items-center justify-between">
        <p className="text-[0.8rem] font-semibold text-ink">{t('visual.network')}</p>
        <span className="text-[0.66rem] font-medium text-slate">{knowledgeTopics.length}</span>
      </div>
      <div className="relative mt-2 aspect-square">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          {nodes.map((n, i) => (
            <g key={n.id}>
              <line x1="50" y1="50" x2={n.x} y2={n.y} stroke="var(--color-blue)" strokeOpacity="0.2" strokeWidth="0.6" />
              <line x1={n.x} y1={n.y} x2={nodes[(i + 2) % nodes.length].x} y2={nodes[(i + 2) % nodes.length].y} stroke="var(--color-gold-ink)" strokeOpacity="0.18" strokeWidth="0.5" />
            </g>
          ))}
          <circle cx="50" cy="50" r="9" fill="var(--color-blue)" />
          <circle cx="50" cy="50" r="9" fill="none" stroke="var(--color-blue)" className="origin-center [transform-box:fill-box] animate-[pulse-ring_3s_ease-out_infinite]" />
        </svg>
        {nodes.map((n, i) => (
          <motion.span
            key={n.id}
            className="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-blue-ink shadow-soft ring-1 ring-ink/10"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            initial={reduce ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 1.3 + i * 0.07, ease: EASE }}
          >
            <n.icon className="size-3.5" strokeWidth={1.8} />
          </motion.span>
        ))}
      </div>
    </div>
  )
}

/**
 * Knowledge Lab hero visual, composed like an editorial spread:
 *  1. the featured report, centred and largest (it links to the piece);
 *  2. a market-signal card, top left;  3. a knowledge map of the seven topics, bottom right;
 *  4. two further pieces as faded documents behind the report, for depth. Clicking one brings it to
 *     the front, so the stack works as a small deck.
 * The three cards sit on an even 14px gutter with no overlap; depth comes from the documents peeking
 * out above the report and from staggered heights. Side graphics are illustrative (no data) and hidden from assistive technology.
 */
export default function KnowledgeConstellation({ entries }) {
  const { t } = useTranslation('knowledge')
  const reduce = useReducedMotion()
  const featured = entries.find((e) => e.featured) ?? entries[0]
  const others = entries.filter((e) => e !== featured && e.topic !== featured.topic).slice(0, 2)
  const float = (dy, dur, delay = 0) => (reduce ? {} : { animate: { y: [0, dy, 0] }, transition: { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' } })
  const enter = (d, x = 0) => (reduce ? {} : { initial: { opacity: 0, y: 24, x }, animate: { opacity: 1, y: 0, x: 0 }, transition: { duration: 1, delay: d, ease: EASE } })

  // Measure the column; the wrapper's aspect ratio reserves the height up front, so nothing shifts.
  const wrap = useRef(null)
  const [width, setWidth] = useState(STAGE_W)
  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return undefined
    const update = () => setWidth(el.clientWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const compact = width < COMPACT_BELOW
  const scale = Math.min(1, width / STAGE_W)

  // The deck: three pieces, one in front. Clicking a card behind brings it forward (and the front card
  // takes its place), so visitors can browse the stack before opening a piece.
  const deck = [featured, ...others]
  const [order, setOrder] = useState(() => deck.map((_, i) => i)) // order[0] is in front
  const links = useRef([])
  const moved = useRef(false)
  const bringForward = (i) => {
    moved.current = true
    // Swap: the clicked card comes forward and the front card takes its place behind.
    setOrder((o) => {
      const n = [...o]
      const r = n.indexOf(i)
      ;[n[0], n[r]] = [n[r], n[0]]
      return n
    })
  }
  useEffect(() => {
    if (moved.current) links.current[order[0]]?.focus({ preventScroll: true })
    moved.current = false
  }, [order])
  const slots = [
    { x: '0%', y: '0%', rotate: 0, scale: 1, opacity: 1, zIndex: 10 },
    // Behind: fanned upward into the free space above the report, so each shows a clear strip of cover
    { x: '-8%', y: '-19%', rotate: -6, scale: 0.92, opacity: 0.9, zIndex: 2 },
    { x: '8%', y: '-13%', rotate: 5, scale: 0.92, opacity: 0.9, zIndex: 1 },
  ]
  const spring = reduce ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 24, mass: 0.9 }

  const stack = (
    <>
      {deck.map((entry, i) => {
        const role = order.indexOf(i)
        const slot = slots[role]
        const front = role === 0
        return (
          <motion.div key={entry.slug} {...enter(0.5 + (front ? 0.2 : role * 0.1), role === 1 ? -30 : role === 2 ? 30 : 0)} className="absolute inset-0" style={{ zIndex: slot.zIndex }}>
            <motion.div
              className="origin-bottom"
              initial={false}
              animate={{ x: slot.x, y: slot.y, rotate: slot.rotate, scale: slot.scale, opacity: slot.opacity }}
              whileHover={front || reduce ? undefined : { y: `${parseFloat(slot.y) - 3}%`, opacity: 0.95 }}
              transition={spring}
            >
              {front ? (
                <motion.div {...float(-6, 7)}><DocCard entry={entry} t={t} front linkRef={(el) => { links.current[i] = el }} /></motion.div>
              ) : (
                <button
                  type="button"
                  onClick={() => bringForward(i)}
                  aria-label={t('visual.bringForward', { title: entry.title })}
                  className="block w-full cursor-pointer rounded-[1.3rem] text-left"
                >
                  <DocCard entry={entry} t={t} />
                </button>
              )}
            </motion.div>
          </motion.div>
        )
      })}
    </>
  )

  return (
    <div ref={wrap} className="hero-visual relative isolate max-lg:max-w-[44rem]" style={{ '--ratio': STAGE_W / STAGE_H }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(closest-side,rgb(240_194_104/0.38),transparent)]" />

      {compact ? (
        <div className="relative mx-auto h-[22rem] w-[15.5rem]">
          <div className="absolute inset-x-0 top-4 h-[20rem]">{stack}</div>
        </div>
      ) : (
        <div className="relative" style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
            {/* Quiet connectors: signal → report → map */}
            <svg aria-hidden viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="absolute inset-0 -z-10 h-full w-full">
              {['M100 232 C 100 290, 150 300, 214 300', 'M486 180 C 560 180, 600 212, 600 254'].map((d) => (
                <g key={d}>
                  <path d={d} fill="none" stroke="var(--color-blue)" strokeOpacity="0.12" strokeWidth="1.5" />
                  <path d={d} fill="none" stroke="var(--color-gold-ink)" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 9" className="animate-[dashflow_4s_linear_infinite]" />
                </g>
              ))}
            </svg>

            {/* 1 + 4: report with documents behind */}
            <div className="absolute" style={{ left: 214, top: 112, width: 272, height: 300 }}>{stack}</div>

            {/* 2: market signal, top left */}
            <motion.div aria-hidden {...enter(0.9, -24)} className="absolute z-20" style={{ left: 0, top: 40, width: 200 }}>
              <motion.div {...float(6, 8, 0.5)}><SignalCard t={t} reduce={reduce} /></motion.div>
            </motion.div>

            {/* 3: knowledge map, bottom right */}
            <motion.div aria-hidden {...enter(1, 24)} className="absolute z-20" style={{ right: 0, bottom: 30, width: 200 }}>
              <motion.div {...float(-6, 9, 1)}><MapCard t={t} reduce={reduce} /></motion.div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  )
}
