import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import runScene from '../../lib/canvasScene'

/**
 * Corporate finance page: capital as grains of light, running from each source into the plan (or, with
 * `flip`, out of it to each use). `colors` gives one colour per row, top to bottom.
 */
const PER_ROW = 5
const curve = (a, b, c, d, u) => { const v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d }

export default function FlowField({ colors, flip = false, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const key = colors.join()

  useEffect(() => {
    const rows = key.split(',')
    let W, H
    return runScene(ref.current, {
      still: reduce,
      fps: 40,
      layout(w, h) { W = w; H = h },
      draw(ctx, now) {
        const t = Number.isFinite(now) ? now : 1.7
        ctx.clearRect(0, 0, W, H)
        rows.forEach((color, i) => {
          const y = ((i + 0.5) / rows.length) * H
          const [y1, y2] = flip ? [H / 2, y] : [y, H / 2]
          ctx.globalAlpha = 0.28
          ctx.strokeStyle = color
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(0, y1)
          ctx.bezierCurveTo(W / 2, y1, W / 2, y2, W, y2)
          ctx.stroke()
          ctx.fillStyle = color
          for (let k = 0; k < PER_ROW; k++) {
            const u = (t * 0.24 + k / PER_ROW + i * 0.13) % 1
            const px = curve(0, W / 2, W / 2, W, u)
            const py = curve(y1, y1, y2, y2, u)
            const fade = Math.min(1, u * 6, (1 - u) * 6)
            ctx.globalAlpha = 0.22 * fade
            ctx.beginPath(); ctx.arc(px, py, 7, 0, 7); ctx.fill()
            ctx.globalAlpha = fade
            ctx.beginPath(); ctx.arc(px, py, 3.2, 0, 7); ctx.fill()
          }
        })
      },
    })
  }, [reduce, key, flip])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />
}
