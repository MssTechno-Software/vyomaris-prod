import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home/Home'

// Home is eager (first paint); every other page is code-split per route.
const About = lazy(() => import('./pages/About/About'))
const Services = lazy(() => import('./pages/Services/Services'))
const SredConsulting = lazy(() => import('./pages/Services/SredConsulting'))
const StartupFunding = lazy(() => import('./pages/Services/StartupFunding'))
const CorporateFinance = lazy(() => import('./pages/Services/CorporateFinance'))
const Industries = lazy(() => import('./pages/Industries/Industries'))
const Process = lazy(() => import('./pages/Process/Process'))
const Insights = lazy(() => import('./pages/Insights/Insights'))
const Article = lazy(() => import('./pages/Insights/Article'))
const KnowledgeLab = lazy(() => import('./pages/Insights/KnowledgeLab'))
const KnowledgeArticle = lazy(() => import('./pages/Insights/KnowledgeArticle'))
const Calculator = lazy(() => import('./pages/Calculator/Calculator'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const Legal = lazy(() => import('./pages/Legal/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'services', element: <Services /> },
      { path: 'services/sred-consulting', element: <SredConsulting /> },
      { path: 'services/startup-grants-funding', element: <StartupFunding /> },
      { path: 'services/corporate-finance', element: <CorporateFinance /> },
      // Retired addresses: old bookmarks and search results land somewhere useful instead of on the 404 page.
      { path: 'services/software-grants', element: <Navigate to="/services/startup-grants-funding" replace /> },
      { path: 'services/software-solutions', element: <Navigate to="/services" replace /> },
      { path: 'industries', element: <Industries /> },
      { path: 'process', element: <Process /> },
      { path: 'insights', element: <Insights /> },
      // Static segments outrank :slug, so these never collide with article slugs.
      { path: 'insights/knowledge-lab', element: <KnowledgeLab /> },
      { path: 'insights/knowledge-lab/:slug', element: <KnowledgeArticle /> },
      { path: 'insights/:slug', element: <Article /> },
      { path: 'calculator', element: <Calculator /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy', element: <Legal kind="privacy" /> },
      { path: 'terms', element: <Legal kind="terms" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
