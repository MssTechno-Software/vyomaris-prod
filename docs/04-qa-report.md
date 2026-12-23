# QA report: visual redesign

_14 Dec 2026. Tested with headless Microsoft Edge (Chromium) through Playwright, against the Vite dev server and the production preview (`vite preview`)._

## Scope
- **Routes:** `/`, `/about`, `/services`, the 3 service pages, `/industries`, `/process`, `/insights`, an article, `/contact`, `/privacy`, and a 404.
- **Widths:** 1440, 768 and 390.

## Results
| Check | Result |
|---|---|
| Horizontal overflow | None at any width |
| Console errors and warnings | None |
| Page titles, one `h1` per page, OG tags (production build) | Pass on every route |
| Contact form: validation, focus on the first error, loading state, server error with values kept, success | Pass |
| Services mega-menu: open, Escape closes and returns focus, links navigate | Pass |
| Insights: category filter in the URL, empty state, missing article | Pass |
| Mobile menu: dialog, scroll lock, closes on navigation | Pass |
| Production build | Pass. Main JS 500 KB (163 KB gzip), CSS 58 KB (11 KB gzip). No 3D chunk. |

## Fixed during the redesign
1. On phones, the header CTA ("Book a consultation") was visible and pushed the menu button off-screen, because the Button's `inline-flex` overrode `hidden`. The CTA is now wrapped in an element that is hidden below 640px.
2. The home hero headline wrapped to six lines and pushed the buttons below the fold at 1440×900. It now uses a smaller size and a wider measure.
3. Contact, Insights, Article and Legal moved from grey and white surfaces to the new palette (sage, sand, white cards).

## Contrast (WCAG 2.x AA)
_Calculated for the December 2026 light palette. Ranges cover white, `cloud`, `mist`, `sky`, `sand` and `gold-soft`._

| Text | Background | Ratio |
|---|---|---|
| Ink | Any light surface | 13.4–15.0:1 |
| Slate | Any light surface | 5.4–6.1:1 |
| `blue-ink` | Any light surface | 5.2–5.9:1 |
| `gold-ink` | Any light surface | 5.7–6.4:1 |
| `success`, `danger` | Any light surface | 5.0–5.6:1, 5.9–6.6:1 |
| White | Blue | 4.9:1 |
| White | Navy | 11.6:1 |
| Ink | Gold | 9.0:1 |

## Not yet tested
- Real devices and screen readers (VoiceOver, NVDA).
- Safari and Firefox engines.
- Lighthouse scores on the deployed host.
