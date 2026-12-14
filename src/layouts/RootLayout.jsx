import { Suspense, useEffect, useLayoutEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { MotionConfig } from 'motion/react'
import Header from '../components/navigation/Header'
import Footer from '../components/footer/Footer'
import { trackPageView } from '../lib/analytics'
import { dismissPreloader } from '../lib/preloader'
import { useTranslation } from 'react-i18next'

function PageFallback() {
  const { t } = useTranslation()
  return (
    <div className="grid min-h-[70vh] place-items-center" role="status" aria-live="polite">
      <span className="sr-only">{t('a11y.loadingPage')}</span>
      <span aria-hidden className="h-px w-24 overflow-hidden bg-line">
        <span className="block h-full w-1/3 animate-[loadbar_1s_ease-in-out_infinite] bg-gold" />
      </span>
    </div>
  )
}

/**
 * Lifts the brand preloader. It sits inside the same Suspense boundary as the page, so React only
 * commits it once the first route (including a lazily loaded one) has actually rendered. A layout
 * effect runs at commit, so the hand-off isn't queued behind the first render's other work.
 */
function PreloaderGate() {
  useLayoutEffect(() => { dismissPreloader() }, [])
  return null
}

export default function RootLayout() {
  const { pathname } = useLocation()
  useEffect(() => { trackPageView(pathname) }, [pathname])
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
          <PreloaderGate />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
    </MotionConfig>
  )
}
