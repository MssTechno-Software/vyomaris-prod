import { Telescope, Compass, ChartNoAxesCombined, Radar, BookOpen, Users, PenLine } from 'lucide-react'

/**
 * Knowledge Lab: the Vyomaris research and thought-leadership library.
 * Structure lives here (slug, topic, format, length); the words come from the `knowledge`
 * namespace (items.<slug>) via useKnowledgeLab() in src/i18n/content.js.
 *
 * Entries are published. `date` is null until the real publication date is known; the site then shows
 * "Published" instead of a date. To hold a piece back, set `isSample: true`: it is labelled as a sample,
 * marked noindex and left out of the sitemap.
 * Pieces contain no statistics or attributed findings; the case study is a labelled hypothetical.
 */
export const knowledgeTopics = [
  { id: 'industry', icon: Telescope },
  { id: 'strategy', icon: Compass },
  { id: 'finance', icon: ChartNoAxesCombined },
  { id: 'market', icon: Radar },
  { id: 'cases', icon: BookOpen },
  { id: 'leadership', icon: Users },
  { id: 'publications', icon: PenLine },
]

export const getKnowledgeTopic = (id) => knowledgeTopics.find((t) => t.id === id)

export const knowledgeEntries = [
  { slug: 'capital-plan-with-non-dilutive-funding', topic: 'finance', format: 'guide', readingMinutes: 7, featured: true, isSample: false, date: null },
  { slug: 'quality-of-earnings-what-buyers-test', topic: 'publications', format: 'article', readingMinutes: 7, isSample: false, date: null },
  { slug: 'three-scenarios-not-one-forecast', topic: 'strategy', format: 'guide', readingMinutes: 5, isSample: false, date: null },
  { slug: 'reading-industry-research-critically', topic: 'industry', format: 'brief', readingMinutes: 5, isSample: false, date: null },
  { slug: 'lightweight-market-intelligence-routine', topic: 'market', format: 'guide', readingMinutes: 5, isSample: false, date: null },
  { slug: 'preparing-for-a-first-institutional-raise', topic: 'cases', format: 'case', readingMinutes: 6, isSample: false, date: null },
  { slug: 'the-finance-conversation-founders-postpone', topic: 'leadership', format: 'perspective', readingMinutes: 5, isSample: false, date: null },
]
