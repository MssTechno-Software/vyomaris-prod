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

**Name meaning (working concept, not confirmed by Vyomaris and not used on the site).** _Vyoma_ means sky or space (Sanskrit), and _-oris_ gives the name a Latin, institutional feel. The idea is perspective: seeing a company's innovation from above, across research, funding and delivery.

**Positioning line (placeholder, to be approved):** "Where research, funding and finance move as one."

**Voice:** Calm, precise and plain-spoken. Vyomaris explains before it sells, qualifies its claims, and never guarantees outcomes it cannot control.

**Logo:** A folded gold and blue "V" with a gold orbit, beside the VYOMARIS wordmark under a globe and rising star. The artwork has no background and comes in two versions: navy lettering for light surfaces and the original cream lettering for dark ones. The header uses the lockup without its tagline, which is unreadable at that size. Masters are in `src/assets/brand/`, web sizes in `public/brand/`, and the previous logo in `archive/old-logo/`.

## 3. Design system (redesign, December 2026)

The first version was white-first, with a Three.js hero. It was replaced after client feedback: **no 3D at all**, and a colourful but restrained palette with each section in its own colour.

### Colour tokens

Light surfaces and a clear blue, with every colour taken from the logo. Tokens live in `src/styles/index.css`.

| Token | Hex | Use |
|---|---|---|
| `paper` | #FFFFFF | Page background, reading surfaces, cards |
| `cloud` | #F5F7FA | Quiet section background |
| `sky` | #EAF5FC | SR&ED sections, inner-page heroes |
| `sand` | #FBF6EA | Funding sections |
| `ink` | #11264A | Text and headings |
| `slate` | #55637A | Secondary text |
| `blue` | #0B74C5 | Primary buttons, SR&ED |
| `blue-ink` | #0967B0 | Links on light surfaces |
| `aqua` | #38B4EA | Highlights in illustrations |
| `navy` | #16386B | Corporate finance |
| `gold` | #F0C268 | Funding, accents (dark text only) |
| `gold-ink` | #80560F | Small labels on light surfaces |

**One colour per practice, everywhere:** SR&ED blue, funding gold, corporate finance navy. Sections alternate cool and warm, like the two arms of the logo's V.

**Finish:** glass surfaces (`glass`, `glass-soft`, `glass-strong`), softly lit cards (`card`, `card-sky`, `card-gold`) and app-style icon tiles (`tile`).

### Typography
- **Geist** (variable) sets headings, body text and UI. It is self-hosted through Fontsource.
- Labels are sentence case.

### Layout
- Max container width is 1240px.
- A 12-column grid uses asymmetric splits.
- On Home, three colour-coded service tiles overlap the edge between the hero and the next section.
- Every inner-page hero fits one laptop screen: the `hero`, `hero-title`, `hero-lead` and `hero-visual` utilities size type, gaps and visuals by the height of the screen as well as its width. On phones and upright tablets the visual follows the text.

### Motion
- A branded loader plays in full on the first visit of a session and briefly after that.
- Each page has its own kind of motion, drawn from what the page says: a turning globe on Home, the claim cycle on SR&ED, money moving between buildings on Funding, a live financial model on Corporate finance, and so on.
- Animation classes are in `src/styles/motion.css`. They run only while a scene is on screen, and every picture is complete without them.
- `prefers-reduced-motion` is respected.

## 4. Imagery

No 3D libraries. Visuals are SVG, HTML or canvas illustrations, or photography:

| Where | Visual (in `src/components/visuals/` unless noted) |
|---|---|
| Home hero | `home/HorizonScene` (the globe) with `HeroWorkbench`, `HeroFundingDesk` and `HeroFinanceDesk` cards (`illustrations/`) |
| SR&ED | `ClaimCycle`, `CriteriaScene`, `AssessmentTrail` (the six process steps), `RecordScene` (documentation cards) |
| Funding | `FundingCity`, `MoneyFlow` |
| Corporate finance | `DecisionModel`, `CapitalFlow` |
| Services | `IsoBuild` |
| Process | `JourneyPath`, `StepScene` |
| About | `CompanyBuilding` (hero), `PurposeScene` (vision and mission), `ValueGlyph`, `StrandWeave`, `WhyScene` |
| Industries (no photos) | `industries/SectorOrbit` (hero: the six sectors on a ring, each a link), `SectorIsland`, `ChallengeGlyph`, `PracticeStage` with `practiceScenes` |
| Insights and Knowledge Lab | `CoverDeck`, `NetworkField`, `KnowledgeConstellation`, `ArticleArt` (`illustrations/`) |
| Calculator, Contact, 404 | `CalcGlyph`, `MessageFlight`, `LostStar` |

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
