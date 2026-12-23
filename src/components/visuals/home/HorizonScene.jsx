import { useEffect, useRef } from 'react'
import runScene from '../../../lib/canvasScene'
import landDots from './landDots'

/**
 * The logo's own picture, moving: a dotted globe turning on the horizon, with first light on its edge.
 * Canada is picked out in gold and its cities glow in turn.
 *
 * It is built in layers so that little is repainted: the globe is painted once and only the land
 * redraws.
 *
 * `horizonRef` is the element the globe rises behind: its top edge sets the horizon. `play` starts the
 * entrance; with `still` nothing moves.
 */
const TAU = Math.PI * 2
const RAD = Math.PI / 180
const TILT = -20 * RAD // looking down over the Arctic: 70°N sits on the horizon, the Great Lakes just in front
const CENTRE = -92 // longitude facing the viewer, midway across Canada
const SWAY = 13 // degrees either side
const AIR = 130 // height of the band of light above the horizon
const CITY = {
  vancouver: [49.3, -123.1], calgary: [51, -114.1], edmonton: [53.5, -113.5], saskatoon: [52.1, -106.7],
  winnipeg: [49.9, -97.1], waterloo: [43.5, -80.5], toronto: [43.7, -79.4], ottawa: [45.4, -75.7],
  montreal: [45.5, -73.6], quebec: [46.8, -71.2], halifax: [44.6, -63.6], stjohns: [47.6, -52.7],
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const outExpo = (v) => (v >= 1 ? 1 : 1 - 2 ** (-10 * v))
const unit = ([lat, lon]) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)]

const cities = Object.values(CITY).map(unit)
/** Where everything goes, from the size of the page. */
function measure(host, horizonEl) {
  const box = host.getBoundingClientRect()
  const w = box.width
  const wide = w >= 1024
  const top = horizonEl.getBoundingClientRect().top - box.top - (wide ? 208 : 104)
  const R = clamp(w * 0.86, 560, 1700)
  const g = { w, h: box.height, top, R, cx: w / 2, cy: top + R, bandTop: top - AIR }
  const dawn = g.cx + w * (wide ? 0.41 : 0.34)
  return { ...g, dawn, dawnY: edgeY(g, dawn) }
}

const edgeY = (g, x) => g.cy - Math.sqrt(Math.max(0, g.R ** 2 - (x - g.cx) ** 2))
const stops = (gradient, list) => { list.forEach(([o, c]) => gradient.addColorStop(o, c)); return gradient }

function paintGlobe(canvas, g) {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const h = g.h - g.bandTop
  canvas.width = Math.round(g.w * dpr)
  canvas.height = Math.round(h * dpr)
  const c = canvas.getContext('2d')
  c.scale(dpr, dpr)
  c.translate(0, -g.bandTop)
  const fill = (style) => { c.fillStyle = style; c.fillRect(0, g.bandTop, g.w, h) }
  const { dawn: dawnX, dawnY } = g

  // Air: a band of sky light outside the edge
  fill(stops(c.createRadialGradient(g.cx, g.cy, g.R - 2, g.cx, g.cy, g.R + AIR - 4), [[0, 'rgb(86 194 238 / 0.42)'], [0.22, 'rgb(120 208 244 / 0.2)'], [1, 'rgb(160 222 248 / 0)']]))
  // Dawn: warm light on the horizon
  c.save()
  c.scale(1, 0.32)
  const spread = Math.min(g.w * 0.42, 420)
  c.fillStyle = stops(c.createRadialGradient(dawnX, dawnY / 0.32, 0, dawnX, dawnY / 0.32, spread), [[0, 'rgb(250 208 118 / 0.6)'], [0.45, 'rgb(250 218 148 / 0.22)'], [1, 'rgb(252 232 184 / 0)']])
  c.fillRect(dawnX - spread, dawnY / 0.32 - spread, spread * 2, spread * 2)
  c.restore()
  // The globe: pale glass, deepest at its edge
  c.beginPath()
  c.arc(g.cx, g.cy, g.R, 0, TAU)
  c.fillStyle = stops(c.createRadialGradient(g.cx, g.cy, g.R - 330, g.cx, g.cy, g.R), [[0, '#ffffff'], [0.45, '#f3fafe'], [0.8, '#dcf0fb'], [1, '#bfe4f7']])
  c.fill()
  c.fillStyle = stops(c.createRadialGradient(dawnX, dawnY, 0, dawnX, dawnY, Math.min(g.w * 0.3, 340)), [[0, 'rgb(253 226 160 / 0.6)'], [1, 'rgb(253 236 194 / 0)']])
  c.fill()
  // The rim, gold as in the logo
  c.strokeStyle = stops(c.createLinearGradient(0, 0, g.w, 0), [[0, 'rgb(255 255 255 / 0)'], [0.22, 'rgb(255 255 255 / 0.9)'], [0.55, '#f6d694'], [0.78, '#e2a840'], [1, 'rgb(240 194 104 / 0)']])
  c.lineWidth = 2
  c.stroke()
}

const disc = (size, dpr, colour) => {
  const c = document.createElement('canvas')
  c.width = c.height = Math.ceil(size * dpr)
  const x = c.getContext('2d')
  x.fillStyle = colour
  x.arc(c.width / 2, c.width / 2, c.width / 2 - 0.5, 0, TAU)
  x.fill()
  return c
}

function createGlobe() {
  const { xyz, canada } = landDots()
  const count = canada.length
  const sinT = Math.sin(TILT)
  const cosT = Math.cos(TILT)
  const out = { x: 0, y: 0, z: 0 }
  let geo = null
  let sinL = 0
  let cosL = 1
  let aim = 0
  let blue, amber
  const pointer = { x: 0 }

  const place = (X, Y, Z) => {
    const f = Z * cosL + X * sinL
    out.x = geo.cx + geo.R * (X * cosL - Z * sinL)
    out.y = AIR + geo.R * (1 - (cosT * Y - sinT * f)) // from the top of the band
    out.z = sinT * Y + cosT * f
    return out
  }

  const draw = (ctx, t) => {
    if (!geo) return
    const still = !Number.isFinite(t)
    aim += (pointer.x - aim) * 0.07
    const lon = (CENTRE + (still ? 0 : SWAY * Math.sin(t / 11 - 0.5)) + aim * 5) * RAD
    sinL = Math.sin(lon)
    cosL = Math.cos(lon)
    const H = geo.h - geo.bandTop
    const size = clamp(geo.R / 220, 3.4, 6.8)
    ctx.clearRect(0, 0, geo.w, H)
    for (let i = 0, k = 0; i < count; i++, k += 3) {
      const p = place(xyz[k], xyz[k + 1], xyz[k + 2])
      if (p.z < 0.015 || p.y > H || p.x < -6 || p.x > geo.w + 6) continue
      const near = clamp(p.z * 3.2)
      const c = canada[i]
      ctx.globalAlpha = c ? 0.35 + 0.65 * near : 0.12 + 0.4 * near
      const w = c ? size * 1.12 : size
      const h = w * (0.34 + 0.66 * clamp(p.z * 1.5))
      ctx.drawImage(c ? amber : blue, p.x - w / 2, p.y - h / 2, w, h)
    }
    ctx.globalAlpha = 1

    // Cities, glowing one after another
    cities.forEach((at, n) => {
      const p = place(...at)
      if (p.z < 0) return
      const f = 0.55 + 0.45 * clamp(p.z * 2)
      const age = still ? 1 : ((t / 7.2 + n * 0.38) % 1) * 3
      const ellipse = (r, style) => { ctx.fillStyle = style; ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r * f, 0, 0, TAU); ctx.fill() }
      if (age < 1) ellipse(5 + 20 * outExpo(age), `rgb(226 164 56 / ${0.34 * (1 - age)})`)
      ellipse(4.4, '#ffffff')
      ellipse(2.6, '#c27f14')
    })
  }

  const layout = (w, h, dpr) => { blue = disc(6, dpr, '#2b93d4'); amber = disc(6, dpr, '#cf8f25') }
  return { layout, draw, pointer, set: (g) => { geo = g } }
}

export default function HorizonScene({ horizonRef, play = true, still = false, className = '' }) {
  const host = useRef(null)
  const globe = useRef(null)
  const land = useRef(null)

  useEffect(() => {
    const scene = createGlobe()
    let stop = null
    const place = () => {
      const g = measure(host.current, horizonRef.current)
      if (!g.w) return
      scene.set(g)
      for (const c of [globe.current, land.current]) {
        c.style.top = `${g.bandTop}px`
        c.style.height = `${g.h - g.bandTop}px`
      }
      paintGlobe(globe.current, g)
      stop ??= runScene(land.current, { layout: scene.layout, draw: scene.draw, still, fps: 30, maxDpr: 1.5 })
    }
    const ro = new ResizeObserver(place)
    ro.observe(host.current)
    ro.observe(horizonRef.current)
    const onMove = (e) => { if (e.pointerType === 'mouse') scene.pointer.x = (e.clientX / window.innerWidth) * 2 - 1 }
    if (!still) window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      ro.disconnect()
      stop?.()
      window.removeEventListener('pointermove', onMove)
    }
  }, [horizonRef, still])

  const layer = 'absolute left-0 block w-full'
  return (
    <div ref={host} aria-hidden data-live={play || still} className={`hz pointer-events-none ${className}`}>
      <div className="hz-globe absolute inset-0">
        <canvas ref={globe} className={layer} />
        <canvas ref={land} className={layer} />
      </div>
    </div>
  )
}
