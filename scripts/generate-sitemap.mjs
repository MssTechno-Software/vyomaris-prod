// Generates public/sitemap.xml from static routes + published insights, and points robots.txt at it.
// Runs automatically before `npm run build`. Set SITE_URL or VITE_SITE_URL (also read from .env.local)
// for the production domain; the default is the domain of the official email addresses.
import { existsSync, writeFileSync } from 'node:fs'
import { insights } from '../src/data/mock/insights.js'
import { knowledgeEntries } from '../src/data/knowledgeLab.js'

if (existsSync('.env.local')) process.loadEnvFile('.env.local')
const site = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://vyomaris.com').replace(/\/+$/, '')
const today = new Date().toISOString().slice(0, 10)
const routes = [
  ['/', '1.0'], ['/about', '0.8'], ['/services', '0.9'],
  ['/services/sred-consulting', '0.9'], ['/services/startup-grants-funding', '0.9'],
  ['/services/corporate-finance', '0.9'],
  ['/industries', '0.7'], ['/process', '0.7'], ['/insights', '0.7'], ['/insights/knowledge-lab', '0.7'], ['/calculator', '0.8'], ['/contact', '0.8'],
]
// Pieces flagged isSample are held back from the sitemap.
const published = (list, base) => list.filter((a) => !a.isSample).map((a) => [`${base}/${a.slug}`, '0.6', a.date ?? today])
const articles = [...published(insights, '/insights'), ...published(knowledgeEntries, '/insights/knowledge-lab')]
const urls = [...routes.map(([p, pr]) => [p, pr, today]), ...articles]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, pr, d]) => `  <url><loc>${site}${p}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
writeFileSync(new URL('../public/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
console.log(`sitemap.xml: ${urls.length} URLs for ${site}`)
