import { FlaskConical, Landmark, ChartNoAxesCombined } from 'lucide-react'

/** Service structure. Names, descriptions and points are translated: see useServices() in src/i18n/content.js. */
export const services = [
  {
    id: 'sred',
    slug: 'sred-consulting',
    to: '/services/sred-consulting',
    icon: FlaskConical,
  },
  {
    id: 'grants',
    slug: 'startup-grants-funding',
    to: '/services/startup-grants-funding',
    icon: Landmark,
  },
  {
    id: 'finance',
    slug: 'corporate-finance',
    to: '/services/corporate-finance',
    icon: ChartNoAxesCombined,
  },
]

export const getService = (id) => services.find((s) => s.id === id)
