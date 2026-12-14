/*
 * Dismisses the brand preloader painted by index.html. Called once, when the first route has
 * rendered (see <PreloaderGate> in RootLayout). It waits only for what is genuinely needed:
 * web fonts (so text doesn't reflow under the reveal, until 1.6s after navigation at most) and, on the first visit of
 * a session, the remainder of the logo's entrance so the brand moment isn't cut off mid-motion.
 * Later full reloads in the same session hand off as soon as the app is ready.
 */
const FIRST_VISIT_MIN_MS = 1150 // from navigation start: the logo entrance (≈1.2s) has just settled
const FONT_DEADLINE_MS = 1600 // from navigation start; later font swaps happen under a visible page
const EXIT_MS = { full: 1050, quick: 400 }

let started = false

export function dismissPreloader() {
  const el = document.getElementById('vy-preloader')
  if (started || !el) return
  started = true
  const root = document.documentElement
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const quick = reduce || root.classList.contains('vy-quick')
  const fonts = document.fonts?.ready ?? Promise.resolve()
  // fonts.ready waits for every face in flight, so cap it against navigation start, not this call.
  const fontCap = Math.max(100, FONT_DEADLINE_MS - performance.now())
  const fontsOrTimeout = Promise.race([fonts, new Promise((r) => setTimeout(r, fontCap))])

  fontsOrTimeout
    .then(() => new Promise((r) => setTimeout(r, quick ? 0 : Math.max(0, FIRST_VISIT_MIN_MS - performance.now()))))
    // Two frames: the page underneath has painted before the curtain lifts. Capped, so a busy or
    // throttled renderer (background tab, heavy first frame) can't hold the curtain down.
    .then(() => new Promise((r) => {
      requestAnimationFrame(() => requestAnimationFrame(r))
      setTimeout(r, 120)
    }))
    .then(() => {
      // Complete the progress line from wherever its animation has reached.
      const fill = el.querySelector('.vy-pl-fill')
      if (fill && !reduce) {
        const now = getComputedStyle(fill).transform
        fill.style.animation = 'none'
        fill.style.transform = now === 'none' ? 'scaleX(0)' : now
        void fill.offsetWidth
        fill.style.transform = 'scaleX(1)'
      }
      el.classList.add('is-done')
      el.setAttribute('aria-busy', 'false')
      try { sessionStorage.setItem('vy_seen', '1') } catch { /* storage unavailable */ }
      // Let the page scroll as soon as the curtain starts lifting; remove the node once it has faded.
      setTimeout(() => root.classList.remove('vy-loading'), quick ? 0 : 350)
      setTimeout(() => el.remove(), quick ? EXIT_MS.quick : EXIT_MS.full)
    })
}
