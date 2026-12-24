/*
 * Dismisses the animated brand loader painted by index.html. Called once, when the first route has
 * rendered (see <PreloaderGate> in RootLayout). It waits for web fonts (so text doesn't reflow under
 * the reveal, until 1.6s after navigation at most) and for the logo to finish drawing itself, so the
 * animation is never cut off mid-motion. Later full loads in the same session play it about twice as
 * fast (--k in index.html). With reduced motion there is nothing to wait for.
 */
const INTRO_MS = { full: 2550, quick: 1400 } // from the start of the animation: the star has lit and the leaves are out
const FONT_DEADLINE_MS = 1600 // from navigation start; later font swaps happen under a visible page
const EXIT_MS = { full: 1200, quick: 850, reduced: 350 } // the ground has lifted and the logo has landed
const REVEAL_MS = { full: 300, quick: 180, reduced: 0 } // the ground has started to clear the page
// The artwork's box inside the loader's stage (the rest is the tagline and margins), as fractions of it.
const ART = { width: 0.9768, cx: 0.492, cy: 0.4805 }

let started = false
let open
const opened = new Promise((r) => { open = r })

/** Resolves once the ground starts to clear the page (at once when there is no loader), so entrances aren't played behind it. */
export const pageRevealed = () => (document.querySelector('#vy-preloader:not(.is-done)') ? opened : Promise.resolve())

/** Aims the loader's logo at the header's, which stays hidden until it lands. Without one the logo just fades. */
function aimAtHeader(el, root) {
  const stage = el.querySelector('.vy-stage')?.getBoundingClientRect()
  const logo = document.querySelector('header [data-header-logo]')
  const to = logo?.getBoundingClientRect()
  if (!stage?.width || !to?.width) return
  // The header may still be sliding in: aim for where it comes to rest.
  const slide = new DOMMatrixReadOnly(getComputedStyle(logo.closest('header')).transform)
  const scale = to.width / (stage.width * ART.width)
  const x = to.left - slide.e + to.width / 2 - stage.left - stage.width * (0.5 + (ART.cx - 0.5) * scale)
  const y = to.top - slide.f + to.height / 2 - stage.top - stage.height * (0.5 + (ART.cy - 0.5) * scale)
  el.style.setProperty('--fx', `${x}px`)
  el.style.setProperty('--fy', `${y}px`)
  el.style.setProperty('--fs', scale)
  el.classList.add('vy-fly')
  root.classList.add('vy-landing')
}

export function dismissPreloader() {
  const el = document.getElementById('vy-preloader')
  if (started || !el) return
  started = true
  const root = document.documentElement
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const pace = root.classList.contains('vy-quick') ? 'quick' : 'full'
  const fonts = document.fonts?.ready ?? Promise.resolve()
  // fonts.ready waits for every face in flight, so cap it against navigation start, not this call.
  const fontCap = Math.max(100, FONT_DEADLINE_MS - performance.now())
  const fontsOrTimeout = Promise.race([fonts, new Promise((r) => setTimeout(r, fontCap))])

  fontsOrTimeout
    .then(() => {
      const start = Number(el.dataset.start) || performance.now()
      return new Promise((r) => setTimeout(r, reduce ? 0 : Math.max(0, start + INTRO_MS[pace] - performance.now())))
    })
    // Two frames: the page underneath has painted before the curtain lifts. Capped, so a busy or
    // throttled renderer (background tab, heavy first frame) can't hold the curtain down.
    .then(() => new Promise((r) => {
      requestAnimationFrame(() => requestAnimationFrame(r))
      setTimeout(r, 120)
    }))
    .then(() => {
      // Complete the progress line from wherever its animation has reached.
      const fill = el.querySelector('.vy-fillbar')
      if (fill && !reduce) {
        const now = getComputedStyle(fill).transform
        fill.style.animation = 'none'
        fill.style.transform = now === 'none' ? 'scaleX(0)' : now
        void fill.offsetWidth
        fill.style.transform = 'scaleX(1)'
      }
      if (!reduce) aimAtHeader(el, root)
      el.classList.add('is-done')
      setTimeout(open, REVEAL_MS[reduce ? 'reduced' : pace])
      el.setAttribute('aria-busy', 'false')
      try { sessionStorage.setItem('vy_seen', '1') } catch { /* storage unavailable */ }
      // Let the page scroll as soon as the curtain starts lifting; remove the node once it has faded.
      setTimeout(() => root.classList.remove('vy-loading'), reduce ? 0 : 350)
      setTimeout(() => { root.classList.remove('vy-landing'); el.remove() }, EXIT_MS[reduce ? 'reduced' : pace])
    })
}
