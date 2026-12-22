# Vyomaris — Research Summary & Design Direction

_Phase 1–2 deliverable. Prepared 14 Dec 2026._

## 1. Research summary

### 1.1 Primary reference — innovotis.com (Home, About, Services)

**What the business does.** Innovotis is a Canadian funding advisory firm. It helps innovative companies access non-dilutive capital: SR&ED tax credits, IRAP/NRC grants, export funding (CanExport), and bridge financing against expected SR&ED refunds. It also offers "operational infrastructure" (legal, CPA, QMS/ISO, regulatory) through a partner network.

**Information hierarchy (homepage).** Hero (outcome-led promise) → keyword ticker → stats strip → lead magnets (SR&ED calculator, guide) → six services → six-step journey → industries → differentiators + government programme table → testimonials → partners → team → FAQ teaser → podcasts → closing CTA → footer. The page leads with funding outcomes and lead magnets, and puts services later.

**Process.** Discover → Assess → Document → Claim → Recover → Scale, with explicit time frames. The time frames are the strongest trust device on the site.

**CTAs.** "Book a Free Discovery Call" is repeated in the header, the hero and the closing section. The site relies on Calendly, phone and email, and has no visible enquiry form.

**Tone.** Promotional, urgent and full of superlatives ("Canada's Premier…", "Get every dollar you're owed").

**Gaps Vyomaris can own:**

| Innovotis gap | Vyomaris response |
|---|---|
| Funding and corporate finance handled separately | Startup funding and Corporate Finance Advisory are full pillars, linked to R&D |
| Superlatives and unsourced statistics ("$4B+", "most competitive rates") | Calm, qualified, evidence-first language. Vyomaris makes no unverifiable claims. |
| Weak proof: unnamed testimonials, one named team member | Credibility comes from clarity: plain explanations, honest eligibility guidance, and transparent process. Slots for real case studies come later. |
| No enquiry form, only Calendly | A structured, validated enquiry form with service routing and clear success and error states |
| SR&ED and grants can blur together | An explicit "tax incentive vs. grant" comparison on the Home, Services and detail pages |
| Inconsistent navigation (footer-only FAQ, duplicated links) | One consistent IA: a Services mega-menu, plus a footer that mirrors the header |

### 1.2 Design references

The qualities studied are listed below. Nothing was copied.

- **LevelBlue: corporate presentation.** Confident enterprise hierarchy, clear service taxonomy, restrained colour, and strong mega-menu organisation.
- **Linear: typography and restraint.** Tight-tracked display sans, generous negative space, low-contrast hairline borders, and precise alignment. Motion is subtle and functional.
- **Stripe: dimensional storytelling.** Isometric and layered diagrams explain systems. Sections use different compositions, so the page never repeats itself, and detail rewards scrolling.

Also considered: McKinsey, Deloitte Digital and boutique consulting sites (editorial serif accents, long-form readability), and Vercel (technical credibility through diagrams).

## 2. Brand identity

**Name meaning (working concept).** _Vyoma_ means sky or space (Sanskrit), and _-oris_ gives the name a Latin, institutional feel. The idea is perspective: seeing a company's innovation from above, across research, funding and delivery.

**Positioning line (placeholder, to be approved):** "Where research, funding and finance move as one."

**Voice:** Calm, precise and plain-spoken. Vyomaris explains before it sells, qualifies its claims, and never guarantees outcomes it cannot control.

**Logo:** A folded gold and blue "V" with a gold orbit, beside the VYOMARIS wordmark under a globe and rising star. The artwork has no background and comes in two versions: navy lettering for light surfaces and the original cream lettering for dark ones. The header uses the lockup without its tagline, which is unreadable at that size. Masters are in `src/assets/brand/`, web sizes in `public/brand/`, and the previous logo in `archive/old-logo/`.

## 3. Design system (redesign, December 2026)

The first version was white-first, with a Three.js hero. It was replaced after client feedback: **no 3D at all**, and a colourful but restrained palette with each section in its own colour.

### Colour tokens

| Token | Hex | Use |
|---|---|---|
| `forest` | #174B43 | Primary brand colour, buttons, SR&ED sections |
| `emerald` | #397D68 | CTA band, highlights (white text only: 4.9:1) |
| `emerald-ink` | #2F6B58 | Emerald text on light backgrounds |
| `teal` | #173D46 | Dark surfaces |
| `navy` | #243747 | Footer, accents |
| `champagne` | #D8BC8A | Funding sections, buttons on dark surfaces, accents (ink on champagne 7.8:1) |
| `ivory` | #F8F5ED | Page background, home hero |
| `sage` | #E6EEE8 | Industries, inner-page heroes, Contact |
| `sand` | #EFE7D9 | Funding sections |
| `paper` | #FFFFFF | Reading surfaces, cards |
| `ink` | #202C30 | Text |
| `slate` | #52605C | Secondary text (AA on every light surface) |
| `gold-ink` | #7A5A28 | Small labels on light surfaces (AA) |

**Section colours:** hero ivory or sage; SR&ED forest; funding sand or champagne; corporate finance ivory; industries sage; process alternates; CTA emerald; footer navy. On a dark surface, champagne is used only on forest, navy and teal, never on emerald.

### Typography
- **Newsreader** (variable) sets h1/h2 at weight 460, with no single-word italic accents.
- **Geist** (variable) is used for body text, UI and h3 headings.
- Both fonts are self-hosted through Fontsource.
- Labels are sentence case, with no all-caps eyebrows or mono labels.

### Layout
- Max container width is 1240px.
- A 12-column grid uses asymmetric splits.
- On Home, three colour-coded service tiles overlap the edge between the hero and the next section.

### Motion
- **One orchestrated moment:** the homepage hero entrance.
- Everything else answers user actions (tabs, accordions, menus, form states).
- `prefers-reduced-motion` is respected.

## 4. Imagery

No 3D. All visuals are flat illustrations, diagrams or photography that relate to the business:

| Where | Visual |
|---|---|
| Home hero | `HeroWorkbench`: an experiment log, a code editor and a funding application on a forest panel |
| Home and SR&ED | `EvidenceTrail`: from technical uncertainty to a documented claim |
| Funding | `HeroFundingDesk` on the home page; `FundingPath` application stages |
| Corporate finance | `HeroFinanceDesk`, `GrowthSculpture`, `CapitalFlow` |
| About | `MeetingTable`: a top-down editorial illustration |
| Insights | `ArticleArt`: category-coloured covers |

**Photography slots:** `<Visual slot="hero">` (also `about`, `contact`, `sred`, `grants`) shows a licensed photo if one is placed in `src/assets/photos/` (see the README there). Otherwise it shows the illustration.

## 5. Information architecture

```
/                         Home
/about                    About Us
/services                 Services overview
/services/sred-consulting SR&ED Consulting
/services/startup-grants-funding Startup Investment, Grants & Funding
/services/corporate-finance Corporate Finance Advisory
/industries               Industries
/process                  Our Process
/insights                 Insights (filterable listing)
/insights/:slug           Article template
/contact                  Contact
/privacy, /terms          Legal placeholders
*                         404
```
