import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import runScene from '../../../lib/canvasScene'

/**
 * The V's two ribbons as fine, slowly turning lines: sky blue crossing gold. Light enough to sit behind
 * glass cards. `flip` mirrors it. With reduced motion it is a still drawing.
 */
const LINES = 22
const TAU = Math.PI * 2

export default function WaveLines({ className = '', flip = false, strength = 1 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    let W, H, ribbons
    return runScene(ref.current, {
      still: reduce,
      maxDpr: 1.5,
      fps: 40,
      layout(w, h, _dpr, ctx) {
        W = w
        H = h
        const across = (stops) => {
          const g = ctx.createLinearGradient(0, 0, w, 0)
          stops.forEach(([o, c]) => g.addColorStop(o, c))
          return g
        }
        ribbons = [
          { stroke: across([[0, 'rgb(56 180 234 / 0)'], [0.2, 'rgb(56 180 234 / 0.55)'], [0.65, 'rgb(11 116 197 / 0.42)'], [1, 'rgb(56 180 234 / 0)']]), y: 0.46, rise: -0.3, phase: 0, speed: 0.16 },
          { stroke: across([[0, 'rgb(240 194 104 / 0)'], [0.35, 'rgb(226 168 64 / 0.6)'], [0.8, 'rgb(240 194 104 / 0.75)'], [1, 'rgb(240 194 104 / 0)']]), y: 0.56, rise: 0.28, phase: 2.1, speed: -0.13 },
        ]
      },
      draw(ctx, now) {
        const t = Number.isFinite(now) ? now : 4
        ctx.clearRect(0, 0, W, H)
        ctx.save()
        if (flip) { ctx.translate(W, 0); ctx.scale(-1, 1) }
        ctx.lineWidth = 1
        const step = Math.max(14, W / 70)
        for (const r of ribbons) {
          ctx.strokeStyle = r.stroke
          for (let i = 0; i < LINES; i++) {
            const k = i / (LINES - 1) - 0.5
            ctx.globalAlpha = strength * (0.35 + 0.65 * (1 - Math.abs(k) * 2))
            ctx.beginPath()
            for (let x = -step; x <= W + step; x += step) {
              const u = x / W
              const twist = Math.sin(u * TAU * 0.75 + r.phase + t * r.speed * 1.6)
              const y = H * (r.y + r.rise * (u - 0.5)) + Math.sin(u * TAU * 0.9 + r.phase + t * r.speed) * H * 0.13 + k * H * 0.34 * twist + Math.sin(u * TAU * 1.7 + k * 1.4 + t * r.speed * 1.2) * H * 0.03
              x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
            }
            ctx.stroke()
          }
        }
        ctx.restore()
      },
    })
  }, [reduce, flip, strength])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block ${className}`} />
}
