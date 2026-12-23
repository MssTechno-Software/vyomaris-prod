# Vyomaris website

The corporate website for Vyomaris, covering SR&ED consulting, startup investment, grants and funding, and corporate finance advisory.

The frontend is complete. There is no backend yet: the enquiry form cannot send and asks visitors to email or call, and the Insights articles are served from `src/data/mock/` until a CMS is connected.

## Requirements
- Node.js 20 or later (developed on Node 24)
- npm 10 or later

## Install and run

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build and preview

```bash
npm run build      # regenerates public/sitemap.xml, then builds to dist/
npm run preview    # serves the production build locally
```

## Configuration
Copy `.env.example` to `.env.local`. Every variable is public, because `VITE_*` values are bundled into the browser, so **never put secrets in them**.

| Variable | Purpose | Default |
|---|---|---|
| `VITE_SITE_URL` | Canonical, Open Graph, sitemap and robots.txt URLs | Pages use the address they are served from; the sitemap and robots.txt use `https://vyomaris.com` |
| `VITE_API_BASE_URL` | Backend REST API. When empty, the site runs in **mock mode**. | empty |
| `VITE_API_TIMEOUT_MS` | API request timeout | `15000` |
| `VITE_ANALYTICS_ID` | Turns on the analytics boundary | empty (off) |

Without a backend the contact form validates input but **cannot send anything**. It says so and gives the official email and phone number.

## Deploying
The site is a single-page app with clean URLs, so the host must rewrite unknown paths to `index.html`. Two rewrite configs are included:
- `public/_redirects` for Netlify
- `vercel.json` for Vercel

For other hosts (Apache, Nginx, S3/CloudFront), add the equivalent rewrite.

## Stack
- React 19 with Vite 8
- Tailwind CSS 4: design tokens live in `src/styles/index.css`
- React Router 8, with each route code-split
- Motion, for UI transitions and the scroll-linked process timeline
- No 3D libraries. Visuals are SVG, HTML and 2D canvas illustrations, and there are optional photo slots (`src/assets/photos/`).
- Lucide icons
- Fonts are self-hosted through Fontsource: Geist for headings and text

## Project structure

```
src/
  components/
    common/       Seo, PageHero, Breadcrumbs, OnThisPage, DocSection, Disclaimer…
    ui/           Button, Eyebrow, Accordion
    navigation/   Header (with Services mega-menu), MobileMenu
    footer/       Footer
    sections/     CtaBand, home/* sections
    illustrations/ HeroWorkbench, HeroFundingDesk, HeroFinanceDesk, EvidenceTrail, MeetingTable, ArticleArt
    visuals/      FundingPath, ResearchLoop
  assets/photos/  optional licensed photography (hero, about, contact, sred, grants)
  pages/          Home, About, Services (+ 3 detail pages), Industries, Process,
                  Insights (+ Article), Contact, Legal, NotFound
  layouts/        RootLayout
  data/           site.js (official contact details), services, industries, process, navigation
  data/fundingProgrammes.js  funding programmes and their filters (see the note at the top before updating)
  data/mock/      insights.js (Insights articles, until a CMS is connected)
  services/       enquiries.js, insights.js: the integration boundaries
  lib/            config.js, api/client.js, api/errors.js, analytics.js, validation.js, format.js
  hooks/          useAsync, useScrolled
scripts/          generate-sitemap.mjs
docs/             research, architecture, launch checklist, QA report
```

## Company information
- The official address, emails and phone are in `src/data/site.js`. Every page, form message and structured data block reads them from there (`index.html` repeats an email and the phone in its `<noscript>` text).
- Publish only information Vyomaris has confirmed. Leave a detail out rather than adding a placeholder.

See `docs/03-launch-checklist.md` for the full list of information Vyomaris needs to supply.

## Documentation
- `docs/01-research-and-design-direction.md`: research, brand and design system
- `docs/02-architecture-and-integrations.md`: routes, data flow, API contracts and integration points
- `docs/03-launch-checklist.md`: remaining integrations and company information required
- `docs/04-qa-report.md`: browser testing results
