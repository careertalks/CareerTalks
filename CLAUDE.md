# CareerTalks — Project Context for Claude Code

## Project Overview
CareerTalks (careertalks.space) is a free career guidance platform built with Next.js 16 (App Router), Tailwind CSS 4, and markdown-based content. Targets students grade 9+ and early-career professionals in India and globally. 20 career paths, ~125 articles, 11 interactive tools, 190 comparison pages.

## Key Architecture
- **Framework**: Next.js 16 with App Router, deployed on Vercel (auto-deploy from `main`)
- **Content**: Markdown files in `/content/[career-slug]/` parsed with gray-matter + remark
- **Career config**: `src/lib/career-config.ts` — 20 careers across 4 clusters (tech, business, science, creative)
- **Articles**: `src/lib/articles.ts` — reads from `/content/`, 6 article types per career
- **Schemas**: `src/components/JsonLd.tsx` — WebSite, EducationalOrganization, Article, Breadcrumb, FAQ, Occupation
- **Newsletter**: Buttondown API via `/api/subscribe` route. API key in Vercel env vars.
- **Analytics**: GA4 (G-HNDHCJR8L4)
- **Domain**: `careertalks.space` (non-www is canonical, www redirects via Vercel dashboard)

## Design refresh (December 2026): the current look

Quiet and editorial, meant to read as trustworthy rather than templated.
- **Colours** (tokens in `src/app/globals.css`): paper #F6F7F4, ink #1B2B28, ink-soft #55655F,
  forest #1F4A42, forest-deep #15352F, sage #DCE5DF, marigold #E3A53B (accents only).
- **Type:** Newsreader (serif, `font-display`) for headings; Hanken Grotesk for everything else.
  Both are stored in `src/app/fonts/` and load via `next/font/local` in `layout.tsx` (no Google Fonts
  download at build time; it failed Vercel deploys twice).
- **Old Tailwind colours are retuned in `@theme`:** indigo/violet/purple map to forest, blue/cyan to
  a muted harbour blue, emerald/teal to green, amber/orange to marigold, rose/pink to clay, slate to
  green-grey. Old classes therefore render in the new palette; prefer the named tokens in new code.
- **Old effect classes are neutralised:** `.glass`, `.gradient-text`, `.glow-*`, `.dot-pattern` and
  `.hero-dark` (now solid forest-deep, serif h1).
- **Don't use:** gradients, glass, glows, emoji as icons, uppercase tracked labels, or claims we can't
  prove (no "5,000+ students" style stats).
- **Links:** `.ink-link` gives the marigold underline on hover (also inside `.group`).
- **Paper, not white:** the page is sage-grey paper #E8ECE4; Tailwind `white` is retuned to an
  off-white raised surface #F4F6F1, so nothing on the site is pure white (it glared).
- **Hand-drawn marks** (`src/components/HandDrawn.tsx`, Caveat as `font-hand`): pen circle,
  underline, arrow, tick box, squiggle and handwritten notes. Use them to point at what matters
  (the answer, the next step), like a teacher marking a sheet; at most a few per page. `draw` makes
  a mark wipe in once on load; dark `.hero-dark` titles get a marigold underline from CSS.
- **Career illustrations:** one hand-drawn ink-and-watercolour picture per career in
  `public/images/careers/<slug>.webp` (1200x900), listed with alt text in `src/lib/career-art.ts`.
  Used in each career page hero, at the top of that career's articles and of blog posts (16:9; a blog post picks one via `image:` front matter, which also shows on its card on /blog), as link-preview and
  Article schema image, as small thumbnails in the homepage
  career index (hidden at lg only, where the column is too narrow), on assessment result cards, and in the tools via `src/components/CareerPicture.tsx` (it replaced the old career emoji icons; the roulette wheel keeps emoji). Prompts for new ones: `../illustration-prompts.md`.

## Four-tab career pages (December 2026): replacing the old hub, one career at a time

- The opening (name, salary, roles, drawing) is `CareerHero` on every career page. The owner wants it kept.
- Below it, `/careers/product-management` uses `src/components/sector/SectorPage.tsx` (News, Quiz me, Interview, Courses, then the
  Prepare Me box, kept to a few plain sentences, and a checked quote). The other careers still use `CareerHubPage`.
- To move a career: add `src/lib/sectors/<name>.ts` and list it in `src/lib/sectors/index.ts`. Its articles then end with
  `ArticleEnd` (a question that opens Day 1) instead of related articles and the newsletter: articles bring people in, the page never lists them.
- These pages have their own look (lilac, thick outlines, Bricolage Grotesque and DM Sans), scoped to `.sector` in `globals.css`.
- News comes from the prepare-me project through `/api/sector-news`. The price line must match `src/lib/price.ts` there.

## Career Hub Revamp (April 2026), superseded visually by the refresh above

### Design System (old)
- **Visual hierarchy**: Light body + single dark sticky progress bar (the focal point)
- **Theme**: White (#ffffff) body, dark bar (#0f172a), frosted glass navbar
- **Cluster colors**: Tech #3B82F6 (blue), Business #F59E0B (amber), Science #10B981 (green), Creative #F43F5E (rose)
- **Typography**: Inter font family, 300–800 weights
- **Cards**: 1px #e8ecf4 border, 10px radius, subtle hover (border-color + light shadow)
- **Prototype**: `career-page-redesign-prototype.html` (root of repo) — the visual spec

### Career Hub Page Structure (top to bottom)
1. **Navbar** — Frosted glass, CT logo, nav links, CTA (sticky, z-index 60)
2. **Hero** — Light gradient, breadcrumb, title + emoji icon, cluster badge, stats row
3. **Sticky Progress Bar** — Dark (#0f172a), 3 SVG progress rings (Knowledge/Skills/Experience), benchmark text, 3 tabs (sticky, z-index 40, top: 56px)
4. **Content Area** — Tab-switched: Latest | Practice | Earn Now
5. **Related Careers** — 3-column grid on light gray background
6. **Footer** — Dark (#030712), 5-column layout with all 20 careers by cluster

### Three Tabs
- **Latest** (blue active) — Live RSS + Dev.to + Reddit content, notification dot with count
- **Practice** (green active) — Quizzes, simulations, skill challenges, progress dots
- **Earn Now** (amber active) — Job/gig listings with pay, location, apply links, filter pills

### Content Feed System (Latest Tab)
- **Config**: `src/lib/career-sources.ts` — Maps all 20 careers to RSS feeds (global + India/Asia), job keywords, Dev.to/Medium tags, Reddit subreddits
- **Content Fetcher**: `src/lib/fetchers/content-fetcher.ts` — Regex-based RSS parser (no deps), Dev.to API, Reddit JSON
- **API Route**: `GET /api/careers/[slug]/content?limit=15` — ISR 1 hour

#### India/Asia RSS Sources (verified working)
YourStory, Inc42, ET Tech, LiveMint, MoneyControl, ETHRWorld (hr.economictimes...), ET Healthworld, Express Healthcare, ET Hospitality, ET Retail, ET Realty, Bar & Bench, ArchDaily

#### RSS URL Pattern for Economic Times verticals
- Use: `https://{vertical}.economictimes.indiatimes.com/rss/topstories`
- NOT: `rss_feeds.cms` (old, returns 404)
- ETHRWorld moved to: `hr.economictimes.indiatimes.com` (not `ethrworld.com`)

### Job Aggregation System (Earn Now Tab)
- **Job Fetcher**: `src/lib/fetchers/job-fetcher.ts` — 5 APIs in parallel, deduplication, date sort
- **API Route**: `GET /api/careers/[slug]/jobs?limit=20` — ISR 1 hour

#### Job APIs
| API | Auth | Coverage |
|-----|------|----------|
| Remotive | None | Remote-only, 18 category slugs |
| Jobicy | None | Remote-only, tag-based |
| Himalayas | None | Remote-only, keyword search |
| Adzuna | Free key | Multi-country: US, IN, GB, SG, AU |
| The Muse | Free key | US-focused |

#### Adzuna Multi-Country
- Queries multiple countries per career in parallel
- Currency symbols: US=$, IN=₹, GB=£, SG=S$, AU=A$
- Countries per sector configured in `adzunaCountries` field

#### Remotive Category Mapping
- Use category alone (NOT search+category combined — returns 0 results)
- Verified slugs: `software-development`, `ai-ml`, `finance`, `marketing`, `product`, `design`, `human-resources`, `legal`, `education`, `medical`, `devops`, `data`, `writing`, `qa`, `sales-business`, `customer-service`, `project-management`, `all-others`

### Progress Tracking (Gamification)
- 3 SVG donut rings: Knowledge (blue), Skills (green), Experience (amber)
- Stored in localStorage per user per career (no auth for MVP)
- Bi-monthly cycles with benchmark messages
- Notification dots on tabs showing new content count

### Environment Variables (Vercel)
| Variable | Purpose |
|----------|---------|
| ADZUNA_APP_ID | Adzuna job API (multi-country) |
| ADZUNA_APP_KEY | Adzuna job API (multi-country) |
| THE_MUSE_API_KEY | The Muse job API |

## Important Conventions
- All URLs must use `careertalks.space` (NOT www.careertalks.space)
- Career slugs must match content directory names exactly
- Tool pages are `"use client"` — metadata goes in sibling `layout.tsx` files
- Sitemap is dynamic in `src/app/sitemap.ts` — includes all pages, tools, comparisons
- OG image is edge-rendered at `src/app/opengraph-image.tsx`
- `lightningcss` native module prevents `npm run build` locally — use `npx tsc --noEmit` for type checking
- ISR caching: use `revalidate = 3600` (1 hour) on API routes and external fetch calls

## Ecosystem
- **AI Think Tank**: aithinktank.space (sister site)
- **The Practise Ground**: thepractiseground.in (sister site)
- Cross-promo via `FloatingPromoBar` (sticky bottom bar, kept) — `CrossPromoStrip` was removed

## Task Tracker
See `TODO.md` in project root for pending tasks and roadmap items.
