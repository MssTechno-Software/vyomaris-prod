// Generates public/sitemap.xml from static routes + published insights.
// Runs automatically before `npm run build`. Set SITE_URL or VITE_SITE_URL for the production domain.
import { writeFileSync } from 'node:fs'
import { insights } from '../src/data/mock/insights.js'

const site = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://www.vyomoris.com').replace(/\/+$/, '')
const today = new Date().toISOString().slice(0, 10)
const routes = [
  ['/', '1.0'], ['/about', '0.8'], ['/services', '0.9'],
  ['/services/sred-consulting', '0.9'], ['/services/startup-grants-funding', '0.9'],
  ['/services/corporate-finance', '0.9'],
  ['/industries', '0.7'], ['/process', '0.7'], ['/insights', '0.7'], ['/insights/knowledge-lab', '0.7'], ['/calculator', '0.8'], ['/contact', '0.8'],
]
// Sample (placeholder) articles are excluded until real content is published.
const articles = insights.filter((a) => !a.isSample).map((a) => [`/insights/${a.slug}`, '0.6', a.date])
const urls = [...routes.map(([p, pr]) => [p, pr, today]), ...articles]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, pr, d]) => `  <url><loc>${site}${p}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml: ${urls.length} URLs for ${site}`)
