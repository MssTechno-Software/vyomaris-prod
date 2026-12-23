import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import runScene from '../../lib/canvasScene'

/**
 * About page: three strands (the three disciplines, in their site colours) weave into one cord, and the
 * six steps of the process light up along it. Decorative; the text beside it says the same.
 */
const TAU = Math.PI * 2
const smooth = (x) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v) }
const STRANDS = [
  { dark: '#0b74c5', light: '#68bfeb' },
  { dark: '#dca03c', light: '#f6db9f' },
  { dark: '#1d457c', light: '#6a8db7' },
]
const BEADS = 6

export default function StrandWeave({ className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    let W, H
    return runScene(ref.current, {
      still: reduce,
      maxDpr: 2,
      fps: 40,
      layout(w, h) { W = w; H = h },
      draw(ctx, now) {
        const t = Number.isFinite(now) ? now : 3
        ctx.clearRect(0, 0, W, H)
        const thick = Math.max(7, H * 0.062)
        const at = (s, u) => {
          const woven = smooth((u - 0.04) / 0.5)
          const phase = u * TAU * 2.1 - t * 0.55 + (s * TAU) / 3
          const loose = (s - 1) * H * 0.33 + Math.sin(u * 7 + t * 0.7 + s * 2) * H * 0.02
          return { y: H / 2 + loose * (1 - woven) + Math.sin(phase) * H * 0.13 * woven, depth: Math.cos(phase) * woven, woven }
        }
        // Work out which strand is behind, between and in front along the way, then draw each strand in long
        // runs at one level, so they pass over and under each other
        const step = 5
        const count = Math.ceil(W / step) + 9
        const here = Array.from({ length: count }, (_, i) => STRANDS.map((_s, s) => at(s, ((i - 4) * step) / W)))
        const order = [0, 1, 2]
        const byDepth = (i) => (p, q) => here[i][p].depth - here[i][q].depth
        order.sort(byDepth(here.findIndex((h) => h[0].woven > 0.55)))
        const runs = [0, 1, 2].map((level) => ({ s: order[level], level, from: 0, to: count - 1 }))
        const open = [...runs]
        for (let i = 0; i < count; i++) {
          if (here[i][0].woven < 0.55) continue // still apart: nothing passes over anything yet
          for (const k of [0, 1, 0]) {
            const [p, q] = [order[k], order[k + 1]]
            // Two strands trade places only where they are apart; mid-crossing it would show as a cut
            if (here[i][p].depth <= here[i][q].depth || Math.abs(here[i][p].y - here[i][q].y) < thick * 1.4) continue
            order[k] = q
            order[k + 1] = p
          }
          order.forEach((s, level) => {
            if (open[level].s === s) return
            open[level].to = i
            runs.push((open[level] = { s, level, from: i, to: count - 1 }))
          })
        }
        ctx.lineJoin = 'round'
        const trace = ({ s, from, to }, over, width, color, dy = 0) => {
          ctx.strokeStyle = color
          ctx.lineWidth = width
          ctx.beginPath()
          for (let i = Math.max(0, from - over); i <= Math.min(count - 1, to + over); i++) ctx.lineTo((i - 4) * step, here[i][s].y + dy)
          ctx.stroke()
        }
        // Each layer of a run reaches a little further than the one under it, which hides where runs meet
        ctx.globalAlpha = 1
        runs.sort((p, q) => p.level - q.level).forEach((run) => {
          if (run.level) trace(run, 1, thick + 4, '#f4fafe')
          trace(run, 2, thick, STRANDS[run.s].dark)
          trace(run, 3, thick * 0.3, STRANDS[run.s].light, -thick * 0.2)
        })
        // The six steps, lit one after another
        for (let i = 0; i < BEADS; i++) {
          const x = W * (0.5 + (i * 0.44) / (BEADS - 1))
          const local = (((t / 1.1 - i) % (BEADS + 1)) + BEADS + 1) % (BEADS + 1)
          const lit = Number.isFinite(now) ? Math.max(0, 1 - local / 1.6) : 0.4
          const r = Math.max(6, H * 0.045)
          const glow = ctx.createRadialGradient(x, H / 2, 0, x, H / 2, r * 4)
          glow.addColorStop(0, 'rgb(255 236 190 / 0.95)')
          glow.addColorStop(1, 'rgb(255 236 190 / 0)')
          ctx.globalAlpha = lit
          ctx.fillStyle = glow
          ctx.fillRect(x - r * 4, H / 2 - r * 4, r * 8, r * 8)
          ctx.globalAlpha = 1
          ctx.beginPath()
          ctx.arc(x, H / 2, r * (1 + lit * 0.35), 0, TAU)
          ctx.fillStyle = '#ffffff'
          ctx.shadowColor = 'rgb(22 56 107 / 0.35)'
          ctx.shadowBlur = 8
          ctx.fill()
          ctx.shadowBlur = 0
          ctx.beginPath()
          ctx.arc(x, H / 2, r * 0.5, 0, TAU)
          ctx.fillStyle = lit > 0.25 ? '#e2a840' : '#b9cbe0'
          ctx.fill()
        }
      },
    })
  }, [reduce])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block w-full ${className}`} />
}
