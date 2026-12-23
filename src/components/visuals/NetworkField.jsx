import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import runScene from '../../lib/canvasScene'

/** Knowledge Lab hero: points that drift and link when they come close, like ideas connecting. Sits behind the deck. */
const TAU = Math.PI * 2

export default function NetworkField({ className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    let W, H, points, reach
    return runScene(ref.current, {
      still: reduce,
      fps: 40,
      maxDpr: 1.5,
      layout(w, h) {
        W = w
        H = h
        reach = Math.min(190, Math.max(110, w * 0.15))
        const n = Math.round(Math.min(46, Math.max(16, (w * h) / 21000)))
        // Golden-ratio spacing: even cover without clumps, and the same picture every visit
        points = Array.from({ length: n }, (_, i) => ({
          x: ((i * 0.754877) % 1) * w,
          y: ((i * 0.569840) % 1) * h,
          a: 16 + (i % 5) * 7,
          s: 0.16 + (i % 7) * 0.035,
          p: i * 1.7,
          r: 2 + (i % 4) * 0.8,
          gold: i % 4 === 0,
        }))
      },
      draw(ctx, now) {
        const t = Number.isFinite(now) ? now : 5
        ctx.clearRect(0, 0, W, H)
        const at = points.map((p) => [p.x + Math.cos(t * p.s + p.p) * p.a, p.y + Math.sin(t * p.s * 1.3 + p.p) * p.a])
        ctx.lineWidth = 1.2
        for (let i = 0; i < at.length; i++) {
          for (let k = i + 1; k < at.length; k++) {
            const d = Math.hypot(at[i][0] - at[k][0], at[i][1] - at[k][1])
            if (d > reach) continue
            ctx.globalAlpha = (1 - d / reach) * 0.55
            ctx.strokeStyle = points[i].gold || points[k].gold ? '#d9a540' : '#38b4ea'
            ctx.beginPath(); ctx.moveTo(...at[i]); ctx.lineTo(...at[k]); ctx.stroke()
          }
        }
        points.forEach((p, i) => {
          const pulse = 0.5 + 0.5 * Math.sin(t * 0.9 + p.p)
          ctx.fillStyle = p.gold ? '#e2a840' : '#0b74c5'
          ctx.globalAlpha = 0.14 * pulse
          ctx.beginPath(); ctx.arc(...at[i], p.r * 3.4, 0, TAU); ctx.fill()
          ctx.globalAlpha = 0.55 + 0.3 * pulse
          ctx.beginPath(); ctx.arc(...at[i], p.r, 0, TAU); ctx.fill()
        })
      },
    })
  }, [reduce])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />
}
