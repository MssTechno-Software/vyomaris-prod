import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home/Home'

// Home is eager (first paint); every other page is code-split per route.
const About = lazy(() => import('./pages/About/About'))
const Services = lazy(() => import('./pages/Services/Services'))
const SredConsulting = lazy(() => import('./pages/Services/SredConsulting'))
const SoftwareGrants = lazy(() => import('./pages/Services/SoftwareGrants'))
const SoftwareSolutions = lazy(() => import('./pages/Services/SoftwareSolutions'))
const Industries = lazy(() => import('./pages/Industries/Industries'))
const Process = lazy(() => import('./pages/Process/Process'))
const Insights = lazy(() => import('./pages/Insights/Insights'))
const Article = lazy(() => import('./pages/Insights/Article'))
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
      { path: 'services/software-grants', element: <SoftwareGrants /> },
      { path: 'services/software-solutions', element: <SoftwareSolutions /> },
      { path: 'industries', element: <Industries /> },
      { path: 'process', element: <Process /> },
      { path: 'insights', element: <Insights /> },
      { path: 'insights/:slug', element: <Article /> },
      { path: 'calculator', element: <Calculator /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy', element: <Legal kind="privacy" /> },
      { path: 'terms', element: <Legal kind="terms" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
