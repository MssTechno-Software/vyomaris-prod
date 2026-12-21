import { Fragment, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../../ui/Button'
import Visual from '../../common/Visual'
import HeroWorkbench from '../../illustrations/HeroWorkbench'
import HeroFundingDesk from '../../illustrations/HeroFundingDesk'
import HeroFinanceDesk from '../../illustrations/HeroFinanceDesk'
import { useServices } from '../../../i18n/content'

const EASE = [0.16, 1, 0.3, 1]
const SLIDE_MS = 6500

const tileTone = {
  sred: 'bg-forest text-white hover:bg-forest-deep',
  grants: 'bg-champagne text-ink hover:bg-[#d2b47e]',
  finance: 'bg-navy text-white hover:bg-navy-deep',
}

/**
 * Hero slides. Each changes the headline, supporting copy, service CTA and the active card together.
 * `slot` lets a licensed photo replace the illustration: drop e.g. hero.jpg / hero-funding.jpg /
 * hero-finance.jpg into src/assets/photos/ (see the README there).
 * `face` is the card's surface; `glow` tints the ambient light while the slide is active.
 */
const slideDefs = [
  { id: 'sred', cta: { to: '/services/sred-consulting' }, slot: 'hero', Art: HeroWorkbench, face: 'bg-forest', glow: 'rgb(23 75 67 / 0.30)' },
  { id: 'grants', cta: { to: '/services/startup-grants-funding' }, slot: 'hero-funding', Art: HeroFundingDesk, face: 'bg-teal', glow: 'rgb(216 188 138 / 0.42)' },
  { id: 'finance', cta: { to: '/services/corporate-finance' }, slot: 'hero-finance', Art: HeroFinanceDesk, face: 'bg-navy', glow: 'rgb(36 55 71 / 0.26)' },
]
const N = slideDefs.length

/*
 * Cover-flow positions, relative to the active card: 0 centre, 1 right, 2 left.
 * Side cards sit back in space, turned towards the centre and slightly out of focus.
 */
const POSE = {
  0: { x: '0%', scale: 1, rotateY: 0, z: 0, opacity: 1, zIndex: 3 },
  1: { x: '46%', scale: 0.8, rotateY: -28, z: -160, opacity: 0.85, zIndex: 2 },
  2: { x: '-46%', scale: 0.8, rotateY: 28, z: -160, opacity: 0.85, zIndex: 2 },
}
// A card wrapping from one side to the other travels behind the stage rather than through the centre.
const wrapPath = (from, to) => {
  const a = POSE[from], b = POSE[to]
  return {
    x: [a.x, '0%', b.x],
    scale: [a.scale, 0.6, b.scale],
    rotateY: [a.rotateY, 0, b.rotateY],
    z: [a.z, -460, b.z],
    opacity: [a.opacity, 0.25, b.opacity],
    zIndex: 1,
  }
}
const posOf = (i, index) => (i - index + N) % N

/** Headline revealed word by word from behind a mask. The space sits between the masks: inside one it would collapse. */
function MaskedHeadline({ text, reduce, delay = 0 }) {
  const words = text.split(' ')
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
        <motion.span
          className="inline-block"
          initial={reduce ? false : { y: '108%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.95, delay: delay + i * 0.05, ease: EASE }}
        >
          {w}
        </motion.span>
      </span>
      {i < words.length - 1 && ' '}
    </Fragment>
  ))
}

/** The text block of one slide. Also rendered invisibly for every slide so the column keeps a constant height. */
function SlideCopy({ slide, n, reduce = true, delay = 0, as = 'h1' }) {
  const { t } = useTranslation('home')
  const H = as
  const step = (d) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: delay + d, ease: EASE } })
  return (
    <>
      {/* Active service */}
      <motion.p {...step(0)} className="bg-[linear-gradient(180deg,rgb(255_255_255/0.92),rgb(255_255_255/0.66))] shadow-[inset_0_1px_0_rgb(255_255_255/1),inset_0_0_0_1px_rgb(255_255_255/0.7),0_1px_2px_rgb(16_55_47/0.06),0_18px_40px_-18px_rgb(16_55_47/0.35)] inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[0.88rem] font-medium text-ink">
        <span className="grid h-6 min-w-6 place-items-center rounded-full bg-forest px-1.5 text-[0.7rem] font-semibold tabular-nums text-champagne">{String(n).padStart(2, '0')}</span>
        {slide.label}
      </motion.p>
      <H className="text-display mt-6 max-w-[17ch] lg:text-[clamp(2.75rem,1.2rem+2.6vw,4.1rem)]">
        {reduce ? slide.title : <MaskedHeadline text={slide.title} reduce={reduce} delay={delay + 0.05} />}
      </H>
      <motion.p {...step(0.35)} className="text-lead mt-6 max-w-[35rem] text-slate">{slide.body}</motion.p>
      <motion.div {...step(0.5)} className="mt-9 flex flex-wrap gap-3">
        <Button to="/contact?intent=consultation" size="lg">{t('common:actions.bookConsultation')}</Button>
        <Button to={slide.cta.to} size="lg" variant="secondary" arrow>{slide.cta.label}</Button>
      </motion.div>
    </>
  )
}

/**
 * The card's illustration (or licensed photo). Memoised: moving a card between positions never
 * re-renders its artwork, and its pieces settle in once, when the hero first appears.
 */
const CardFace = memo(function CardFace({ slide, n, animated }) {
  return (
    <Visual
      slot={slide.slot}
      priority={n === 1}
      alt={slide.alt}
      className="h-full w-full"
      fallback={<div className="grid h-full place-items-center p-4 sm:p-7"><slide.Art className="h-full w-full" animated={animated} /></div>}
    />
  )
})

/** One card in the 3D stage: a glass bezel around the service's illustration (or licensed photo). */
function Card({ slide, n, pos, prevPos, first, reduce, tiltX, tiltY, onSelect, label }) {
  const active = pos === 0
  const wrapping = !reduce && prevPos !== undefined && prevPos !== pos && prevPos !== 0 && pos !== 0
  const target = wrapping ? wrapPath(prevPos, pos) : POSE[pos]
  return (
    <motion.div
      className="absolute inset-y-0 left-[13%] w-[74%] will-change-transform sm:left-[17%] sm:w-[66%] [transform-style:preserve-3d]"
      style={{ zIndex: POSE[pos].zIndex }}
      initial={reduce || !first ? false : { ...POSE[pos], opacity: 0, y: 60, z: POSE[pos].z - 240 }}
      animate={{ ...target, y: 0 }}
      transition={{ duration: reduce ? 0 : wrapping ? 1.15 : 1.05, ease: EASE, delay: first ? 0.3 + (active ? 0 : 0.18) : 0 }}
    >
      {/* Gentle float on the active card; pointer tilt is applied here too */}
      <motion.div
        className="h-full will-change-transform"
        style={active ? { rotateX: tiltX, rotateY: tiltY } : undefined}
        animate={active && !reduce ? { y: [0, -9, 0] } : { y: 0 }}
        transition={active && !reduce ? { duration: 7, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }}
      >
        <button
          type="button"
          tabIndex={active ? -1 : 0}
          aria-hidden={active || undefined}
          aria-label={active ? undefined : label}
          onClick={active ? undefined : onSelect}
          className={`group relative block h-full w-full rounded-[2.2rem] bg-[linear-gradient(150deg,rgb(255_255_255/0.85),rgb(255_255_255/0.45)_45%,rgb(241_230_209/0.55))] p-2 text-left shadow-[0_44px_80px_-40px_rgb(16_55_47/0.55),inset_0_1px_0_rgb(255_255_255/0.95),inset_0_0_0_1px_rgb(255_255_255/0.6)] ${active ? 'cursor-default' : 'cursor-pointer'}`}
        >
          <div className={`relative h-full overflow-hidden rounded-[1.75rem] ${slide.face}`}>
            <CardFace slide={slide} n={n} animated={!reduce} />
            {/* Glass reflections: a soft diagonal sheen and a bright top edge */}
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgb(255_255_255/0.2)_0%,rgb(255_255_255/0.04)_32%,transparent_48%)]" />
            <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            <span aria-hidden className={`pointer-events-none absolute inset-0 bg-ink/25 transition-opacity duration-700 ${active ? 'opacity-0' : 'opacity-100 group-hover:opacity-40'}`} />
            <span className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-[linear-gradient(180deg,rgb(255_255_255/0.16),rgb(255_255_255/0.07))] py-1 pl-1 pr-3 text-[0.78rem] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18),inset_0_0_0_1px_rgb(255_255_255/0.12)] sm:left-5 sm:top-5 sm:max-w-[calc(100%-2.5rem)]">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-champagne text-[0.66rem] font-semibold tabular-nums text-ink">{n}</span>
              <span className="truncate">{slide.label}</span>
            </span>
          </div>
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function HomeHero() {
  const { t, i18n } = useTranslation('home')
  const reduce = useReducedMotion()
  const [[index, dir], setSlide] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const [first, setFirst] = useState(true)
  // The tiles mirror the carousel's slides one-to-one, so only services with a slide appear here.
  const services = useServices().filter((s) => slideDefs.some((d) => d.id === s.id))
  const sectionRef = useRef(null)
  const prevPos = useRef({})
  // Copy for each slide comes from the active language; structure (links, art) from slideDefs.
  const slides = useMemo(() => {
    const copy = t('hero.slides', { returnObjects: true })
    return slideDefs.map((d, i) => ({ ...d, ...copy[i], cta: { ...d.cta, label: copy[i].cta } }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i18n.resolvedLanguage])
  const slide = slides[index]

  const go = useCallback((next, d) => {
    setFirst(false)
    setSlide(([cur]) => {
      const n = typeof next === 'function' ? next(cur) : next
      return [(n + N) % N, d ?? (n > cur ? 1 : -1)]
    })
  }, [])
  const nextSlide = useCallback(() => go((c) => c + 1, 1), [go])
  const prevSlide = useCallback(() => go((c) => c - 1, -1), [go])

  // Autoplay: pauses on hover / focus, never runs with reduced motion.
  useEffect(() => {
    if (reduce || paused) return
    const tm = setTimeout(nextSlide, SLIDE_MS)
    return () => clearTimeout(tm)
  }, [index, paused, reduce, nextSlide])

  // Remember each card's previous position so a wrap-around move can travel behind the stage.
  const positions = slides.map((_, i) => posOf(i, index))
  const before = prevPos.current
  useEffect(() => { prevPos.current = Object.fromEntries(positions.map((p, i) => [i, p])) })

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') nextSlide()
    if (e.key === 'ArrowLeft') prevSlide()
  }

  // Pointer tilt for the active card (fine pointers only; springs keep it soft).
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 })
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 })
  const onPointerMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const resetTilt = () => { mx.set(0); my.set(0) }

  // Scroll-aware depth: the stage drifts and settles back as the page scrolls away.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90])
  const lightY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 140])

  // The first slide plays the page's entrance; later slides use a quicker hand-off.
  const textDelay = first ? 0.05 : 0.1

  return (
    <section ref={sectionRef} className="relative isolate overflow-x-clip bg-ivory pt-28 md:pt-32" aria-roledescription={t('hero.carousel')} aria-label={t('hero.region')}>
      {/* Atmosphere: soft light that drifts and takes on the active service's tone.
          The clip lives on a static frame and only the inner layer moves: if the parallax layer clipped
          itself, its clip box would travel with it and the bottom ivory fade would slide up to 140px
          over the next section (the section only clips horizontally, so the tiles can hang below it). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div style={{ y: lightY }} className="absolute inset-0">
        {/* One drifting light; its tint crossfades between services */}
        <div className="absolute -right-[10%] top-[6%] h-[42rem] w-[52rem] animate-[drift_18s_ease-in-out_infinite] will-change-transform">
          {slideDefs.map((d, i) => (
            <motion.div
              key={d.id}
              className="absolute inset-0"
              style={{ background: `radial-gradient(closest-side, ${d.glow}, transparent)` }}
              initial={false}
              animate={{ opacity: i === index ? 1 : 0 }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
          ))}
        </div>
        <div className="absolute -left-[12%] -top-[10%] h-[40rem] w-[44rem] animate-[drift_22s_ease-in-out_infinite_reverse] will-change-transform bg-[radial-gradient(closest-side,rgb(255_255_255/0.9),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ivory" />
      </motion.div>
      </div>

      <motion.div
        className="container-x grid items-center gap-12 pb-20 lg:grid-cols-12 lg:gap-10 lg:pb-28"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onKeyDown={onKeyDown}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 60 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) (info.offset.x < 0 ? nextSlide : prevSlide)()
        }}
        style={{ touchAction: 'pan-y' }}
      >
        {/* Copy: all slides stacked in one grid cell (invisible sizers) so the layout never jumps */}
        <div className="relative z-10 grid lg:col-span-6" aria-live={paused ? 'polite' : 'off'}>
          {slides.map((s, i) => (
            <div key={s.id} aria-hidden inert className="invisible [grid-area:1/1]">
              <SlideCopy slide={s} n={i + 1} as="p" />
            </div>
          ))}
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={slide.id}
              className="[grid-area:1/1]"
              role="group"
              aria-roledescription={t('hero.slide')}
              aria-label={t('hero.slideOf', { n: index + 1, total: N, label: slide.label })}
              exit={{ opacity: 0, y: -14, transition: { duration: 0.45, ease: EASE } }}
            >
              <SlideCopy slide={slide} n={index + 1} reduce={reduce} delay={textDelay} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3D cover-flow stage */}
        <motion.div style={{ y: stageY }} className="relative lg:col-span-6">
          <div
            className="relative mx-auto aspect-[15/11] w-full max-w-[42rem] [perspective:1400px] [transform-style:preserve-3d]"
            onPointerMove={onPointerMove}
            onPointerLeave={resetTilt}
          >
            {/* Floor shadow beneath the active card */}
            <motion.div
              aria-hidden
              className="absolute -bottom-[6%] left-1/2 h-[14%] w-[66%] -translate-x-1/2 rounded-[50%] will-change-transform bg-[radial-gradient(closest-side,rgb(16_55_47/0.3),transparent)]"
              animate={reduce ? {} : { scaleX: [1, 0.92, 1], opacity: [1, 0.8, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute inset-x-0 top-[2%] bottom-[8%] [perspective:1400px] [transform-style:preserve-3d]">
              {slides.map((s, i) => (
                <Card
                  key={s.id}
                  slide={s}
                  n={i + 1}
                  pos={positions[i]}
                  prevPos={before[i]}
                  first={first}
                  reduce={reduce}
                  tiltX={tiltX}
                  tiltY={tiltY}
                  onSelect={() => go(i, positions[i] === 1 ? 1 : -1)}
                  label={t('hero.show', { n: i + 1, label: s.label })}
                />
              ))}
            </div>
          </div>

          {/* Glass navigation: counter, arrows and timed progress */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
            className="relative z-10 mx-auto mt-4 flex w-fit items-center gap-1 rounded-full p-1.5 bg-[linear-gradient(180deg,rgb(255_255_255/0.92),rgb(255_255_255/0.66))] shadow-[inset_0_1px_0_rgb(255_255_255/1),inset_0_0_0_1px_rgb(255_255_255/0.7),0_1px_2px_rgb(16_55_47/0.06),0_18px_40px_-18px_rgb(16_55_47/0.35)]"
          >
            <button type="button" onClick={prevSlide} aria-label={t('hero.prev')} className="grid size-10 place-items-center rounded-full text-ink transition-[background-color,transform] duration-300 hover:bg-white active:scale-95">
              <ChevronLeft aria-hidden className="size-4.5" />
            </button>
            <span aria-hidden className="w-[3.25rem] text-center text-[0.8rem] font-medium tabular-nums text-slate">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={index}
                  className="inline-block text-ink"
                  initial={{ y: dir * 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: dir * -10, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
              {' / '}{String(N).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5 px-1">
              {slides.map((s, i) => {
                const active = i === index
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={t('hero.show', { n: i + 1, label: s.label })}
                    aria-current={active ? 'true' : undefined}
                    className="group grid h-10 place-items-center px-0.5"
                  >
                    <span className={`relative block h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-out-expo ${active ? 'w-10 bg-forest/20' : 'w-1.5 bg-ink/25 group-hover:bg-ink/50'}`}>
                      {active && (
                        <motion.span
                          key={`${s.id}-${paused}-${reduce}`}
                          className="absolute inset-0 origin-left rounded-full bg-forest"
                          initial={{ scaleX: reduce || paused ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: reduce || paused ? 0 : SLIDE_MS / 1000, ease: 'linear' }}
                        />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
            <button type="button" onClick={nextSlide} aria-label={t('hero.next')} className="grid size-10 place-items-center rounded-full text-ink transition-[background-color,transform] duration-300 hover:bg-white active:scale-95">
              <ChevronRight aria-hidden className="size-4.5" />
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Colour-coded entry points to the three practices; the active slide's practice is highlighted */}
      <div className="container-x relative z-10 -mb-16 md:-mb-20">
        <ul className="grid gap-3 md:grid-cols-3">
          {services.map((s, i) => {
            const on = s.id === slide.id
            return (
              <motion.li
                key={s.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.7 + i * 0.1, ease: EASE }}
              >
                <Link
                  to={s.to}
                  className={`group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[1.5rem] p-7 transition-[background-color,transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_44px_-28px_rgb(16_55_47/0.7)] ${tileTone[s.id]} ${on ? 'shadow-[0_24px_44px_-30px_rgb(16_55_47/0.75)]' : ''}`}
                >
                  {/* Active indicator: a fine light line along the top edge */}
                  <span aria-hidden className={`absolute inset-x-7 top-0 h-[2px] origin-left rounded-full transition-transform duration-700 ease-out-expo ${s.id === 'grants' ? 'bg-ink/40' : 'bg-champagne'} ${on ? 'scale-x-100' : 'scale-x-0'}`} />
                  <span className="flex items-start justify-between">
                    <s.icon aria-hidden strokeWidth={1.6} className="size-7" />
                    <ArrowUpRight aria-hidden className="size-5 -translate-x-1 translate-y-1 opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-80" />
                  </span>
                  <span>
                    <span className="block text-[1.2rem] font-semibold tracking-[-0.01em]">{s.name}</span>
                    <span className={`mt-1.5 block text-[0.95rem] leading-snug ${s.id === 'grants' ? 'text-ink/75' : 'text-white/75'}`}>{s.kind}</span>
                  </span>
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
