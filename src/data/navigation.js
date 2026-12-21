/** Navigation structure. Labels are translation keys in the `common` namespace (nav.*). */
export const mainNav = [
  { key: 'home', to: '/' },
  { key: 'about', to: '/about' },
  { key: 'services', to: '/services', mega: true },
  { key: 'industries', to: '/industries' },
  { key: 'process', to: '/process' },
  {
    key: 'insights',
    to: '/insights',
    children: [
      { key: 'insightsArticles', descKey: 'insightsArticlesDesc', to: '/insights', end: true },
      { key: 'knowledgeLab', descKey: 'knowledgeLabDesc', to: '/insights/knowledge-lab' },
    ],
  },
  { key: 'calculator', to: '/calculator' },
  { key: 'contact', to: '/contact' },
]

export const footerNav = [
  {
    key: 'services',
    links: [
      { key: 'services.sred.name', to: '/services/sred-consulting' },
      { key: 'services.grants.name', to: '/services/startup-grants-funding' },
      { key: 'services.finance.name', to: '/services/corporate-finance' },
      { key: 'nav.allServices', to: '/services' },
    ],
  },
  {
    key: 'company',
    links: [
      { key: 'nav.about', to: '/about' },
      { key: 'nav.industries', to: '/industries' },
      { key: 'nav.ourProcess', to: '/process' },
      { key: 'nav.insights', to: '/insights' },
      { key: 'nav.knowledgeLab', to: '/insights/knowledge-lab' },
    ],
  },
  {
    key: 'getInTouch',
    links: [
      { key: 'nav.contactUs', to: '/contact' },
      { key: 'actions.bookConsultation', to: '/contact?intent=consultation' },
    ],
  },
]
