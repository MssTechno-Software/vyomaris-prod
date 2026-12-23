import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import './i18n'
import { router } from './router'
import { dismissPreloader } from './lib/preloader'
import './styles/index.css'
import './styles/motion.css'

// The static description in index.html is a fallback for crawlers without JS; once the app runs,
// <Seo> renders the localised one, so the English fallback is taken out of the DOM.
const staticDescription = document.querySelector('meta[name="description"][data-static]')
if (staticDescription) staticDescription.parentNode.removeChild(staticDescription)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

// The preloader is normally lifted by <PreloaderGate> once the first route renders. If a route
// fails before that (an error screen renders outside the layout), lift it anyway.
setTimeout(dismissPreloader, 6000)
