import { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import usePlay from '../../../hooks/usePlay'
import JumpLink from '../../common/JumpLink'
import { C, Paint } from '../../illustrations/scenery'
import { iso } from '../../illustrations/iso'
import { Drum, PeoplePaint } from '../../illustrations/people'
import SectorIsland, { ISLAND } from './SectorIsland'

/**
 * Industries hero: the six sectors as small worlds on a wide ring around the firm, each with its name.
 * Every few seconds the ring turns and the next one comes to the front; it waits while someone points at it.
 * Island and label together are the link to that sector's section.
 *
 * The ring follows the panel, whatever its shape: --rx and --ry are its radii, --w the width of an island's
 * drawing. They are set so that neighbours, labels included, stay clear of each other.
 */
const TURN = 3800
const P = iso(0, 0)

function World({ sector, i, count, rot, front, play, icon: Icon, onOpen, children }) {
  const id = `so${useId().replace(/\W/g, '')}`
  const at = (r) => { const a = Math.PI / 2 + ((i - r) * 2 * Math.PI) / count; return [Math.cos(a), Math.sin(a), 0.87 + 0.13 * Math.sin(a)] }
  const spot = ([x, y]) => `calc(var(--rx) * ${x.toFixed(4)}), calc(var(--ry) * ${y.toFixed(4)}`
  const island = useTransform(rot, (r) => { const p = at(r); return `translate(${spot(p)})) scale(${p[2].toFixed(4)})` })
  // The label hangs on the front corner of the plate and keeps its size
  const label = useTransform(rot, (r) => { const p = at(r); return `translate(${spot(p)} + var(--w) * ${(0.31 * p[2]).toFixed(4)})) translate(-50%, -50%)` })
  const zIndex = useTransform(rot, (r) => Math.round(50 + 40 * at(r)[1]))
  return (
    <motion.li className="absolute left-1/2 top-[var(--cy)] size-0" style={{ zIndex }}>
      <JumpLink to={`#${sector}`} onClick={onOpen} className="group outline-none">
        <motion.span aria-hidden className="pointer-events-none absolute left-0 top-0 block size-0 will-change-transform" style={{ transform: island }}>
          <svg viewBox={ISLAND.box} data-play={play && front} className="absolute max-w-none overflow-visible transition-[translate] duration-500 ease-out-expo group-hover:-translate-y-1.5" style={{ width: 'var(--w)', left: `calc(var(--w) * ${-ISLAND.x / 260})`, top: `calc(var(--w) * ${-ISLAND.y / 260})` }}>
            <Paint id={id} /><PeoplePaint id={id} /><g style={{ pointerEvents: 'visiblePainted' }}><SectorIsland sector={sector} id={id} /></g>
          </svg>
        </motion.span>
        <motion.span
          style={{ transform: label }}
          className={`absolute left-0 top-0 flex items-center gap-2 rounded-2xl px-2.5 py-1.5 text-center text-[0.7rem] font-semibold leading-tight transition-[background-color,color,box-shadow] duration-200 will-change-transform group-focus-visible:ring-2 group-focus-visible:ring-blue group-focus-visible:ring-offset-2 max-sm:w-[7.6rem] max-sm:justify-center max-sm:px-1.5 max-sm:text-balance sm:whitespace-nowrap sm:rounded-full sm:px-3 sm:text-[0.75rem] xl:text-[0.8rem] xl:py-1 xl:pl-1 ${front ? 'bg-blue text-white shadow-[0_12px_24px_-10px_rgb(11_116_197/0.75)]' : 'bg-white text-ink shadow-[0_0_0_1px_rgb(22_56_107/0.1),0_10px_20px_-12px_rgb(22_56_107/0.55)] group-hover:text-blue-ink'}`}
        >
          <span aria-hidden className={`hidden size-6 shrink-0 place-items-center rounded-full transition-colors duration-500 xl:grid ${front ? 'bg-white/20 text-white' : 'bg-sky text-blue-ink'}`}><Icon className="size-3.5" /></span>
          {children}
          <ArrowRight aria-hidden className={`-ml-0.5 size-3.5 shrink-0 max-xl:hidden ${front ? '' : 'text-blue'}`} />
        </motion.span>
      </JumpLink>
    </motion.li>
  )
}

/** An ellipse on the ring's centre, `k` times its size. */
const ring = (k, dy = 0) => ({ width: `calc(var(--rx) * ${2 * k})`, height: `calc(var(--ry) * ${2 * k})`, left: '50%', top: `calc(var(--cy) + ${dy}px)`, transform: 'translate(-50%, -50%)' })

export default function SectorOrbit({ industries, label }) {
  const ref = useRef(null)
  const play = usePlay(ref, 0.3)
  const rot = useMotionValue(0)
  const [turn, setTurn] = useState(0)
  const [held, hold] = useState(false)
  const n = industries.length
  const front = ((turn % n) + n) % n

  useEffect(() => {
    if (!play || held) return
    const timer = setTimeout(() => setTurn((k) => k + 1), TURN)
    return () => clearTimeout(timer)
  }, [play, held, turn])
  useEffect(() => {
    const move = animate(rot, turn, { duration: 1.6, ease: [0.6, 0, 0.2, 1] })
    return () => move.stop()
  }, [turn, rot])
  // The one that was opened is in front when the reader comes back up
  const open = (i) => setTurn((k) => { const step = (((i - k) % n) + n) % n; return k + (step > n / 2 ? step - n : step) })

  return (
    <div
      ref={ref}
      onPointerEnter={() => hold(true)} onPointerLeave={() => hold(false)} onFocus={() => hold(true)} onBlur={() => hold(false)}
      className="absolute inset-0 [container-type:size]"
    >
      <div className="absolute inset-0 [--cy:53cqh] [--rx:33cqw] [--ry:31cqh] [--w:34cqw] sm:[--cy:51cqh] sm:[--rx:min(35cqw,72cqh)] sm:[--ry:33cqh] sm:[--w:min(31cqw,35cqh)]">
        <div aria-hidden data-play={play}>
          <span className="absolute rounded-[50%] bg-navy/[0.05]" style={ring(1.3, 22)} />
          <span className="absolute rounded-[50%] bg-[#c9dcec]" style={ring(1.2, 12)} />
          <span className="absolute rounded-[50%] bg-[#f3f9fd] shadow-[inset_0_0_0_2px_#fff]" style={ring(1.2)} />
          <svg viewBox="-100 -100 200 200" preserveAspectRatio="none" className="absolute overflow-visible" style={ring(1)}>
            <circle r="100" fill="none" stroke={C.blue} strokeOpacity=".13" strokeWidth="20" vectorEffect="non-scaling-stroke" />
            <circle r="100" fill="none" stroke={C.blue} strokeOpacity=".5" strokeWidth="2" strokeDasharray="8 12" vectorEffect="non-scaling-stroke" className="mg-march" style={{ '--t': '14s' }} />
            <circle r="42" fill="none" stroke={C.gold} strokeWidth="2" vectorEffect="non-scaling-stroke" /><circle r="42" fill="none" stroke={C.gold} strokeWidth="1.6" vectorEffect="non-scaling-stroke" className="mg mg-ripple" style={{ '--t': '3.8s' }} />
          </svg>
          {/* The firm, in the middle of it all */}
          <svg viewBox="-60 -80 120 120" className="absolute z-50 overflow-visible" style={{ width: 'calc(var(--w) * 0.62)', left: '50%', top: 'var(--cy)', transform: 'translate(-50%, -66%)' }}>
            <Drum P={P} x={0} y={0} r={34} h={10} /><Drum P={P} x={0} y={0} z={10} r={25} h={8} ink="gold" />
            <g transform="translate(0 -18)"><g className="mg-bob" style={{ '--t': '5s', '--y': '-5px' }}><image href="/brand/vyomaris-mark-260.webp" x="-45" y="-70" width="90" height="70" /></g></g>
          </svg>
        </div>
        <ul aria-label={label}>
          {industries.map((ind, i) => <World key={ind.id} sector={ind.id} icon={ind.icon} i={i} count={n} rot={rot} play={play} front={i === front} onOpen={() => open(i)}>{ind.name}</World>)}
        </ul>
      </div>
    </div>
  )
}
