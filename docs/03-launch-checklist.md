# Launch Checklist

Everything listed here is a placeholder or an unbuilt integration. The site makes **no** invented claims about clients, statistics, awards, team members, certifications or funding results. Nothing below should be filled in with guesses.

## A. Company information Vyomaris needs to supply

| Item | Where it appears | File |
|---|---|---|
| Legal entity name | Footer copyright | `src/data/site.js` |
| Contact email, phone, address, business hours | Footer, Contact page, mobile menu | `src/data/site.js` |
| Committed response time | Contact page | `src/data/site.js` (`responseTime`) |
| Production domain | Canonical URLs, sitemap, robots.txt | `.env` (`VITE_SITE_URL`), `public/robots.txt` |
| LinkedIn and other social URLs | Footer | `src/data/site.js` |
| Company story: founding year, founders, location | About › Our story | `src/pages/About/About.jsx` |
| Team profiles, qualifications, professional affiliations | Home › Expertise, About › Our expertise | Same files |
| Approval of vision, mission, values and tagline | About, Home | `About.jsx`, `site.js` |
| Fee model for SR&ED and funding work | SR&ED FAQ | `src/pages/Services/SredConsulting.jsx` |
| Confirmed list of industries served | Industries page, Home | `src/data/industries.js` |
| Confirmed service scope, especially whether Vyomaris offers grant application **writing** or **guidance** only | Services pages | `src/data/services.js` |
| Vector (SVG, AI or PDF) original of the logo; the site uses cut-outs from the supplied 1600×900 JPG | Header, footer, preloader, favicon, OG image | `components/common/Logo.jsx`, `index.html`, `public/brand/`, `public/og-image.png` |
| Licensed professional photography (optional; illustrations are used until then) | Home hero, About, Contact, service pages | `src/assets/photos/` (slot names in its README) |
| Case studies or testimonials, **only with written client permission** | No section yet. Add one once real material exists. | — |

## B. Professional reviews before launch
- [ ] **Tax professional review** of all SR&ED wording: criteria, claimant types, filing-deadline description, and credit descriptions.
- [ ] **Review of the funding programmes** in `src/data/fundingProgrammes.js`, at launch and regularly after. Each entry has a `lastVerified` date. NRC IRAP and Starter Company Plus are marked `partial`: open their official pages, confirm the details, then set them to `official`.
- [ ] **Legal counsel** to finalise the Privacy notice and Terms (currently drafts) and the site-wide disclaimer in `src/data/site.js`.
- [ ] Replace or remove the **sample Insights articles**. They are flagged `isSample`, marked noindex, and excluded from the sitemap.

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
