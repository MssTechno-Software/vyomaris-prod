# Launch Checklist

Everything listed here is missing information or an unbuilt integration. Unconfirmed details have been removed from the site, not left as placeholders. The site makes **no** invented claims about clients, statistics, awards, team members, certifications or funding results. Nothing below should be filled in with guesses.

## A. Company information Vyomaris needs to supply

| Item | Where it appears | File |
|---|---|---|
| Legal entity name (the footer uses "Vyomaris") | Footer copyright | `src/data/site.js` |
| Business hours and response time | Removed from the Contact page | `src/data/site.js` |
| Production domain, with or without www | Canonical URLs, sitemap, robots.txt | `.env.local` (`VITE_SITE_URL`) |
| LinkedIn and other social URLs | Removed from the footer | `src/data/site.js` |
| Company story: history, founders, meaning of the name | Removed from About | `src/pages/About/About.jsx` |
| Team profiles, qualifications, professional affiliations | About › Our expertise | `src/pages/About/About.jsx` |
| Approval of vision, mission, values and tagline | About, Home | `About.jsx`, `site.js` |
| Fee model, and confidentiality terms for engagements | Removed from the SR&ED and Corporate Finance FAQs | `src/i18n/locales/{en,fr}/services.json`, `finance.json` |
| Confirmed list of industries served | Industries page, Home | `src/data/industries.js` |
| Confirmed service scope, especially whether Vyomaris offers grant application **writing** or **guidance** only | Services pages | `src/data/services.js` |
| Vector (SVG, AI or PDF) original of the logo; the site uses cut-outs from the supplied 1600×900 JPG | Header, footer, preloader, favicon, OG image | `components/common/Logo.jsx`, `index.html`, `public/brand/`, `public/og-image.png` |
| Photos of the real office and team (optional): the About page uses neutral stock photos | About | `src/assets/photos/`, `src/data/media.js` |
| Licensed professional photography (optional; illustrations are used until then) | Home hero, About, Contact, service pages | `src/assets/photos/` (slot names in its README) |
| Case studies or testimonials, **only with written client permission** | No section yet. Add one once real material exists. | — |

## B. Professional reviews before launch
- [ ] **Tax professional review** of all SR&ED wording: criteria, claimant types, filing-deadline description, and credit descriptions.
- [ ] **Review of the funding programmes** in `src/data/fundingProgrammes.js`, at launch and regularly after. Each entry has a `lastVerified` date. NRC IRAP and Starter Company Plus are marked `partial`: open their official pages, confirm the details, then set them to `official`.
- [ ] **Legal counsel** to finalise the Privacy notice and Terms (currently drafts; the privacy rights and further terms sections were removed until written) and the site-wide disclaimer in `src/i18n/locales/{en,fr}/common.json`.
- [ ] **Professional review of the Insights and Knowledge Lab articles.** They are shown as published, indexable and in the sitemap, and the Knowledge Lab standards say pieces are reviewed by a qualified professional before publication. Set `isSample: true` on any piece to hold it back, and add real publication dates in `src/data/mock/insights.js` and `src/data/knowledgeLab.js`.

## C. Integrations not yet built
These are not built and should not be described as working.

1. **Backend enquiry API:** `POST /enquiries`. The contract is in `docs/02`. The backend needs storage, validation, spam protection (CAPTCHA) and rate limiting.
2. **CRM sync**, for example HubSpot, Salesforce or Pipedrive. Do this server-side only.
3. **Email notifications** to the team, plus an acknowledgement to the enquirer. Use a transactional email provider, server-side.
4. **CMS for Insights**, mapped to the article shape in `src/services/insights.js`.
5. **Analytics provider and consent banner.** The boundary is ready in `src/lib/analytics.js`.
6. **Booking tool** (optional), such as Calendly or Microsoft Bookings, if consultations should be self-scheduled.
7. **Prerendering or SSR** for the best SEO and social link previews.
8. **Hosting:** configure the SPA rewrite, HTTPS, and security headers (CSP, HSTS, Referrer-Policy).
9. **Monitoring** (optional): error tracking such as Sentry, and uptime checks.
