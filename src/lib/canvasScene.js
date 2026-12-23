/**
 * Runs a canvas drawing at the display's pace, and only while it can be seen: it stops off screen and in
 * background tabs, and its clock stops with it. With `still`, one finished frame is drawn per resize.
 *   layout(width, height, dpr, ctx) prepares whatever depends on size; draw(ctx, seconds) paints one frame.
 * Returns a function that stops everything.
 */
export default function runScene(canvas, { layout, draw, still = false, maxDpr = 2, fps = 60 }) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const minGap = 1000 / fps - 4
  let raf = 0
  let last = 0
  let clock = 0
  let visible = false
  let ready = false

  const paint = () => draw(ctx, still ? Infinity : clock / 1000)
  const tick = (now) => {
    raf = requestAnimationFrame(tick)
    const gap = now - last
    if (last && gap < minGap) return
    clock += last ? Math.min(gap, 100) : 0
    last = now
    paint()
  }
  const update = () => {
    const run = ready && visible && !document.hidden && !still
    if (run && !raf) { last = 0; raf = requestAnimationFrame(tick) }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0 }
  }
  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    layout(w, h, dpr, ctx)
    ready = true
    paint()
    update()
  }

  const ro = new ResizeObserver(resize)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update() }, { rootMargin: '80px' })
  ro.observe(canvas)
  io.observe(canvas)
  document.addEventListener('visibilitychange', update)
  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    document.removeEventListener('visibilitychange', update)
  }
}
