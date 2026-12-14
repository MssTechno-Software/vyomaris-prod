import { FlaskConical, Landmark, CodeXml } from 'lucide-react'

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
    slug: 'software-grants',
    to: '/services/software-grants',
    icon: Landmark,
  },
  {
    id: 'software',
    slug: 'software-solutions',
    to: '/services/software-solutions',
    icon: CodeXml,
  },
]

export const getService = (id) => services.find((s) => s.id === id)
