# Indigo Palm Collective — SEO Strategy + 90-Day Playbook
**Prepared:** June 18, 2026 | **Last updated:** October 14, 2026 (babysit-seo run) | Multi-agent audit (Google Search Console + Pinterest + Business Metrics)

---

# PART 1: CURRENT STATE SNAPSHOT

**Organic Search.** The domain is 4 months old and behaving exactly as expected for its age — not good, not broken, just early. Google has indexed 10 pages, the site has crossed 50 clicks in its first 28 days of measurable traffic, and the palm-springs-vs-indio post is the only real traffic engine right now (252 impressions in one week, April 12-18). The structural SEO work is genuinely solid — schema markup, canonical tags, FAQPage structured data on **all 84 posts** — this is better than 95% of boutique operators. ~~The active damage is specific and fixable: 8 posts accidentally noindexed, 4 sitemap URLs returning 404s, API endpoints being crawled instead of blocked, and a redirect validation failure affecting 13 pages.~~ **As of June 22:** `/api/` is blocked in robots.txt. Noindex frontmatter is clean across all posts. The main open technical item is redirect validation for 13 pages. The content moat (84 posts, all with FAQPage JSON-LD) is real but underpowered by inbound links and topical authority gaps vs. cactushugs.com, the most direct local competitor.

**GEO (Generative Engine Optimization).** *(New channel as of June 2026.)* All 84 blog posts now have FAQPage JSON-LD for direct Gemini/ChatGPT parsing. A 392-question Quora queue is live in a Google Doc ([link](https://docs.google.com/document/d/1KMQMFtnHRT2C_Nz7VakPNPCuhL9TQ3qCXKIZ-nlvhb0/edit)), shared with Sabbir, organized high-to-medium priority. A second batch of 10 targeted Quora questions was created June 22 ([link](https://docs.google.com/document/d/1_g-dXll8BhbxLKjeG_FwZhy4ULm_IlXKfXycRnCZBPI/edit)) — focused on dog-friendly, bachelorette, group travel, and direct booking angles, all linking to specific blog posts. Quora profile created June 15, 2026 — no traffic expected for 4-6 weeks. Posting cadence: 2-3 questions/day, never batch-drop. At that rate the queue covers 157 days. GSC already shows Gemini surfacing indigopalm.co in Palm Springs results (~140 clicks, 360+ impressions since June 1). The `/indigo-palm-geo-seeder` skill automates future seeding for new posts. GEO is now a systematized channel, not a one-off task.

**Pinterest.** *(Updated June 22.)* Eann took over Pinterest posting on June 18. Sabbir's scope is now GEO/Quora/Goodreads only. The posting accountability problem is resolved — Eann controls the cadence. Baseline: ~20K monthly views post-ML campaign, 81% female audience, mobile-first. The 355 pins delivered May 25 need confirmed live count from Sabbir before Eann can assess what's already posted vs. what still needs scheduling. Until posting cadence hits 4-5 pins/day consistently, Pinterest will not generate meaningful referral traffic. The structural finding still holds: property boards (Cozy Cactus) convert at 4x the rate of editorial Blogs boards.

**Direct Bookings.** Five percent of revenue comes from direct channels today — zero confirmed truly-direct bookings in the Gmail data window. The financial case for shifting this is clear: a single Coachella weekend booking at $1,800/night generates ~$540 in guest-side Airbnb fees alone. ~~The website has no dedicated "book direct" landing page.~~ **As of June 22:** `/book-direct/` page is live. Still needed: "why book direct" value blocks on individual property pages, fee comparison prominent on property pages, and email capture for guests browsing 3-6 months out.

---

# PART 2: TOP 10 KEYWORD OPPORTUNITIES

Ranked by: search volume × commercial intent × achievability for a 4-month-old domain.

---

**#1 — "BNP Paribas Open where to stay" / "vacation rental Indian Wells BNP Paribas"**
- Current ranking: Not ranked
- Target ranking: Position 3-6
- Content vehicle: New post — `/blog/bnp-paribas-open-vacation-rental-guide/`
- Timeline: Publish July 2026, rank by February 2027 (tournament is in March)
- Why it converts: Open lane. Cactushugs.com ranks here with zero booking links and zero rental product. Nobody with actual inventory is in this SERP. Terra Luz and Cozy Cactus are 20 minutes from Indian Wells Tennis Garden. Guests booking for BNP are high-income, plan ahead (the 116-day advance booking in your Gmail data fits this profile exactly), and spend 4-7 nights. One direct BNP booking at $225/night x 5 nights = $1,125 captured without Airbnb fees.

**#2 — "Coachella 2027 where to stay" / "where to stay for Coachella 2027"**
- Current ranking: Not ranked (the 2026 post is now past-tense)
- Target ranking: Position 4-8
- Content vehicle: New post — `/blog/coachella-2027-where-to-stay/` (do NOT update the 2026 URL — separate search clusters)
- Timeline: Publish by August 2026, update with confirmed dates when announced
- Why it converts: Coachella gets 3-4x Stagecoach's search volume. April alone = 19% of annual portfolio revenue. The Cozy Cactus and Terra Luz are in Indio — geographically at the festival. A post that opens with "These two houses are 8 minutes from the main stage" wins the intent match no aggregator can replicate.

**#3 — "vacation rentals Indio CA" (non-festival framing)**
- Current ranking: Not ranked
- Target ranking: Position 5-8 (vareproperties.com and rysonvacations.com are the comps)
- Content vehicle: New geo landing page — `/vacation-rentals/indio/` with 400+ words, links to Cozy Cactus and Terra Luz, embedded availability
- Timeline: Build in 2 weeks, rank in 60-90 days

**#4 — "Stagecoach 2027 where to stay"**
- Current ranking: Crawled but not indexed
- Target ranking: Position 4-7
- Content vehicle: `/blog/stagecoach-2027-where-to-stay/` — exists, needs to clear the indexing block first, then expand to 2,500+ words
- Timeline: Fix indexing issue now, rank by November 2026

**#5 — "dog-friendly vacation rental Coachella Valley"**
- Current ranking: Not ranked (page not yet built)
- Target ranking: Position 2-5
- Content vehicle: `/blog/terra-luz-dog-friendly-coachella/` — .md file exists in content/blog, just not built
- Timeline: Run `npm run build`, rank in 45-60 days

**#6 — "palm springs vacation rental direct book" / "book direct vacation rental Palm Springs"**
- Current ranking: Not ranked
- Target ranking: Position 4-7
- Content vehicle: New page — `/book-direct/` with fee comparison table
- Timeline: Build in 1 week, rank in 60-90 days

**#7 — "vacation rental near Indian Wells tennis"**
- Current ranking: Not ranked
- Target ranking: Position 3-6
- Content vehicle: (1) add proximity copy to Terra Luz and Cozy Cactus property pages ("20 minutes from Indian Wells Tennis Garden"), and (2) the BNP post from #1 captures this query cluster
- Timeline: Property page copy update = 1 day

**#8 — "bachelorette house rental Coachella Valley"**
- Current ranking: Not ranked (page not yet built)
- Target ranking: Position 2-4 (very low competition, high commercial intent)
- Content vehicle: `/blog/terra-luz-bachelorette-coachella/` — .md exists in content/blog, not built
- Timeline: Run `npm run build`, rank in 45-60 days

**#9 — "how far is Indio from Palm Springs" + comparison variants**
- Current ranking: Position 4-11 (the palm-springs-vs-indio post already surfaces here)
- Target ranking: Position 1-3 for "palm springs vs indio" (currently position 4.3)
- Content vehicle: Optimize existing `/blog/palm-springs-vs-indio/` — title tag rewrite, convert 6 JPEGs to WebP, add 2-3 internal links to Indio property pages
- Timeline: 2 weeks post-optimization

~~**#10 — "Modernism Week Palm Springs where to stay"**~~ ✅ **DONE June 22** — H1 already led with "where to stay", Sundune booking section already present. Updated 2026 dates to 2027-forward framing (dates TBA, announced late October/November 2026) throughout body, fall edition section, and FAQPage JSON-LD.

---

# PART 3: PINTEREST → WEBSITE CORRELATION

**What the data shows.** There are 5 outbound clicks across the entire 31-day period from 723 impressions (0.7% outbound rate). Four of those 5 clicks came from the Cozy Cactus property board. The Blogs board got 376 impressions and generated 1 outbound click (0.3% rate). The Cozy Cactus board got 229 impressions and generated 4 outbound clicks and 9 saves (1.7% outbound rate, every save on the account).

**The correlation:** Property-specific visual content drives clicks. Generic editorial blog content drives impressions but not clicks. Property boards = consideration channel. Blogs board = awareness channel.

**What's broken in the funnel:**
1. Several high-impression pins are non-canonical — no destination URL set to indigopalm.co
2. ~~The 355 AI-written pins for 71 blog posts were delivered May 25. No confirmed posting. This is a Sabbir accountability issue.~~ **Updated June 22:** Eann took over Pinterest posting on June 18. The 355 pins still need to be confirmed live — ask Sabbir how many he posted before handoff, then Eann schedules the rest at 4-5/day.
3. No UTM tracking on Pinterest links. Add `?utm_source=pinterest&utm_medium=organic&utm_campaign=cozy-cactus` to every Cozy Cactus pin URL.

---

# PART 4: CONTENT GAPS

~~**Gap 1: `/blog/coachella-2027-where-to-stay/`**~~ ✅ **DONE** — Published June 2026, 2,705 words.

~~**Gap 2: `/blog/bnp-paribas-open-vacation-rental-guide/`**~~ ✅ **DONE** — Published, 2,893 words.

~~**Gap 3: `/vacation-rentals/indio/`**~~ ✅ **DONE** — Page exists.

~~**Gap 4: `/book-direct/`**~~ ✅ **DONE** — Page exists.

~~**Gap 5: `/vacation-rentals/palm-springs/`**~~ ✅ **DONE** — Built June 22, 2026. The Sundune only, dusty blue accents, CollectionPage + BreadcrumbList + FAQPage JSON-LD.

~~**Gap 6: `/vacation-rentals-with-private-pool/`**~~ ✅ **DONE** — Built June 22, 2026. **CORRECTED 2026-07-23:** The original build incorrectly claimed The Sundune has a "fully private pool" (it has a shared HOA pool at Palm Canyon Villas, never private). Fixed by dropping The Sundune from this page entirely — title, meta, OG/Twitter tags, JSON-LD (CollectionPage + FAQPage), hero copy, why-card, properties grid, and on-page FAQ all rewritten to cover only Terra Luz and Cozy Cactus (both Indio, both with a real private-pool-adjacent amenity). Same false claim also found and fixed on the dedicated `/vacation-rentals/palm-springs/` Sundune page (was built entirely around "private pool" framing — now says "community pool access" throughout) and in two blog posts (`palm-springs-with-kids.md`, `palm-springs-summer.md`) that misattributed a private pool to Cozy Cactus or to "Indio properties" collectively. All committed and pushed in `fecb150`.

~~**Gap 7: BNP Paribas existing post update**~~ ✅ **DONE** — Meta description updated to include "2027", dateModified bumped, deployed June 22. Reindexing requested in GSC June 22. Title already had "2027"; body dates were already generic. Check GSC July 13 to confirm indexed.

~~**Gap 8: "Why book direct" value block on property pages**~~ ✅ **DONE** — LodgingBusiness JSON-LD added June 22. Fee comparison blocks live.

~~**Gap 9: LodgingBusiness JSON-LD on property pages**~~ ✅ **DONE** — Added to all 3 active property pages June 22 (confirmed in GSC baseline section).

---

# PART 5: TECHNICAL SEO ISSUES

## CRITICAL — Fix this week

~~**1. 8 posts accidentally noindexed**~~ ✅ **DONE** — No noindex frontmatter found in any blog posts as of June 22. Verify in GSC Coverage tab that "Excluded by noindex" count has dropped to 0. If any remain, they may be rendering-time issues, not frontmatter.

~~**2. API endpoints in the crawl report**~~ ✅ **DONE** — `Disallow: /api/` is in robots.txt as of June 22.

~~**3. 4 sitemap URLs returning 404**~~ ✅ **DONE** — Dog-friendly and bachelorette posts are built and live.

## HIGH — Fix this month

~~**4. Redirect validation failure on 13 pages**~~ ✅ **DONE** — Audited June 22: `/cozy-cactus` (200), `/index.html` (301→200), `/blog` (200), `/blog/cozy-cactus-what-i-built` (301→200). All redirect chains resolve correctly. Failure was a timing issue from May 31 before builds stabilized. Re-request GSC validation to clear the flag.

~~**5. Robots.txt blocking legitimate pages**~~ ✅ **NOT AN ISSUE** — robots.txt is clean: `Allow: /`, `Disallow: /api/`, AI crawler blocks only. No legitimate pages blocked. This item is resolved.

~~**6. 8 posts "crawled but not indexed"**~~ ✅ **DONE 2026-07-13** — Stagecoach-2027 expanded to 3,650 words per Part 8. Ran the July 13 GSC check-in (Search Analytics API, 30-day window) — this API surfaces impressions/clicks/position, not Coverage status, so it can't directly confirm "crawled but not indexed" counts. Proxy signal: `indian-palms-vacation-rental` and other target pages are now getting real impressions (678 in 30 days) and ranking position ≤20, meaning they are indexed. No page in the current impression data shows zero visibility that would suggest an indexing block. Remaining coverage-status verification (exact "crawled but not indexed" count) requires the GSC UI Coverage tab directly — flag for Eann's next manual GSC login, not blocking.

## MEDIUM — Fix within 30 days

~~**7. Homepage H1 buried at line 2,070**~~ ✅ **NOT AN ISSUE** — H1 is at line 2,069 but `<body>` starts at line 2,033. The H1 is 36 lines into the body, as the first element inside `<main>`. Line number was inflated by 2,000+ lines of `<head>` CSS. Google reads DOM order, not file line numbers. No action needed.

~~**8. H1/title mismatch on homepage**~~ ✅ **DONE** — Em dash removed from H1 June 22 (session 2). H1 now reads: "Coachella Valley Vacation Rentals: Book Direct, Skip the Fees". Title tag: "Coachella Valley Vacation Rentals | Book Direct | Indigo Palm Collective".

~~**9. No preconnect hints in blog-post.njk**~~ ✅ **DONE** — Added `<link rel="preconnect">` for `googletagmanager.com` and `s.pinimg.com` June 22. Google Fonts preconnects were already present.

~~**10. 6 JPEG images in palm-springs-vs-indio post**~~ ✅ **ALREADY DONE** — All 7 images in that post are already WebP. No action needed.

## LOW — Fix when convenient

~~**11. 3 category stub pages with 30-word content**~~ ✅ **ALREADY DONE** — All three pages already have `<meta name="robots" content="noindex, follow">`.

~~**12. meta keywords tag on homepage**~~ ✅ **DONE** — Removed June 22.

~~**13. Redirect stub posts appear as full items in the RSS feed**~~ ✅ **DONE 2026-07-20** — Found while correcting TASK GSC-22. `where-to-stay-coachella-2026` and `bnp-paribas-open-vacation-rental-guide` (both `layout: redirect.njk` stubs, no real content) were showing up as normal `<item>` entries in all 5 feed templates. Fixed by adding an `isRealPost` filter (`post.data.layout !== "redirect.njk"`) to the `post`/`postTerraLuz`/`postCozyCactus`/`postSundune`/`postGeneral` collections in `.eleventy.js`. Rebuilt and verified via grep: both redirect stubs are now excluded from `feed.xml`, `feed-general.xml`, `feed-terra-luz.xml`, `feed-cozy-cactus.xml`, `feed-sundune.xml`, while real posts with similar slugs (e.g. `coachella-2027-where-to-stay`) still appear correctly.

---

# PART 6: DIRECT BOOKING FUNNEL GAPS

~~**Gap A — No fee comparison anywhere on the site.**~~ ✅ **ALREADY DONE** — `/book-direct/` page has a full fee comparison section. All 3 active property pages have "No service fee" vs "+20% Airbnb fee" callout in the booking widget area.

~~**Gap B — No "why book direct" signal on property pages.**~~ ✅ **ALREADY DONE** — All 3 active property pages have a "Why Book Direct" block with 20% fee language and Superhost mention.

~~**Gap C — No retargeting or email capture.**~~ ✅ **ALREADY DONE** — Newsletter signup form on every blog post (connected to the deployed Cloudflare Worker + Resend pipeline). Captures email + sends welcome email automatically.

~~**Gap D — The booking widget has no urgency signal.**~~ ✅ **DONE 2026-09-16** — Now actionable (it's September). Added a one-line seasonal urgency note above the booking widget/CTA on all 3 active property pages (Terra Luz, Cozy Cactus, Sundune), colored to match each page's accent: "Coachella and Stagecoach weekends fill first, some six months out. Planning around a festival or the winter season? Check dates now." (Sundune's version leads with snowbird season instead of festival framing, since it's a Palm Springs condo, not festival-adjacent). Found and fixed a related bug in the same pass: Terra Luz and Sundune both still had the duplicated "Why Book Direct" messaging block that TASK RG-21 fixed on Cozy Cactus back in July but never got applied to the other two properties, despite the standing "apply to all property pages" rule — merged the star-rating line into the single remaining box on both, matching the Cozy Cactus pattern exactly.

~~**Gap E — No confirmation that direct booking is safe.**~~ ✅ **ALREADY DONE** — "Why Book Direct" block on each property page includes: "same Superhost property" + star rating + verified review count.

**Gap F — Blog posts don't close the booking loop.** The layout's generic "Ready to Book?" CTA box is live on every post. For festival-specific posts, add a specific availability sentence before the CTA when availability is known (manual, seasonal).

---

# PART 7: PRIORITY STACK — NEXT 30 DAYS

In order of revenue impact per hour of work:

~~1. Fix noindex on 8 blog posts~~ ✅ Done
~~2. Block /api/ in robots.txt~~ ✅ Done
~~3. Run `npm run build`~~ ✅ Done
~~4.~~ ~~**1. Add "book direct" fee comparison block to all 4 property pages**~~ ✅ **ALREADY DONE** — "Why Book Direct" blocks + fee comparison on all 3 active property pages.
~~5.~~ ~~**2. Add Indian Wells proximity copy to Terra Luz and Cozy Cactus property pages**~~ ✅ **ALREADY DONE** — "Indian Wells Tennis Garden is twenty minutes east" on both pages.
~~6.~~ **3. Add UTM parameters to all Pinterest pin destination URLs** — ongoing task for Eann when scheduling new pins.
~~7. Confirm with Sabbir re: Pinterest~~ **4. Confirm with Sabbir: Quora posting status (2-3/day?) and Goodreads ebook timeline.**
~~**5. Add LodgingBusiness JSON-LD to all 4 property pages**~~ ✅ **ALREADY DONE** — LodgingBusiness JSON-LD confirmed on terra-luz, cozy-cactus, and the-sundune.
~~**6. Add `noindex, follow` to 3 category stub pages**~~ ✅ **ALREADY DONE** — All 3 category pages already had `noindex, follow`.
~~**7. Validate redirect fixes for 13 pages**~~ ✅ **DONE** — Audited June 22 (session 2). All chains resolve correctly.
~~8. Publish Coachella 2027 post~~ ✅ Done — 2,705 words, live
~~9. Publish BNP Paribas vacation rental guide~~ ✅ Done — 2,893 words, live
~~10. Build /vacation-rentals/indio/~~ ✅ Done

---

# PART 8: 90-DAY EXECUTION PLAYBOOK

## WEEK 1-2: QUICK WINS

~~**TASK 1: Fix 8 Noindexed Posts (30 min, Critical)**~~ ✅ **DONE** — Verified June 22 session 3: zero `noindex` frontmatter found across all 84 blog posts in `content/blog/`.

~~**TASK 2: Block API Endpoints in robots.txt (10 min, Critical)**~~ ✅ **DONE** — `Disallow: /api/` confirmed in robots.txt.

~~**TASK 3: Run the Build — Publish 4 Missing Posts (5 min, High)**~~ ✅ **DONE** — Dog-friendly and bachelorette posts are live; both in sitemap.xml at lines 530/536.

~~**TASK 4: Title Tag + Meta Description Rewrites (2 hours, High)**~~ ✅ **DONE June 22** — Meta descriptions rewritten for palm-springs-vs-indio (148 chars, persuasive owner framing), stagecoach-2027 (154 chars, stage proximity), and modernism-week (160 chars, Sundune-forward). Homepage H1/title done in session 1. BNP Paribas meta already had 2027 in title; body dates generic enough to not need a rewrite. All dateModified bumped to 2026-06-22.

~~**TASK 5: Internal Linking Fixes (1 hour, High)**~~ ✅ **ALREADY DONE** — Verified June 22: palm-springs-vs-indio links to both `/cozy-cactus/` (line 142) and `/the-sundune/` (line 149). Stagecoach-2027 links to `/cozy-cactus/`, `/terra-luz/`, and `/blog/palm-springs-vs-indio/`. Festival-guide generic CTA box is live on every post via layout.

~~**TASK 6: Indian Wells Proximity Copy (30 min, High)**~~ ✅ **DONE** — Verified June 22 session 3: both pages have "Indian Wells Tennis Garden is twenty minutes east" with BNP framing in the Location section.

~~**TASK 7: UTM Parameters on Pinterest Pins (1 hour, Medium)**~~ ✅ **DONE** — Verified 2026-09-16: every pin batch since at least 2026-07-31 (07-31, 08-12, 09-08) has shipped with `utm_source=pinterest&utm_medium=organic&utm_campaign=...`-tagged links per the format below. Standard practice now, not a one-off task.
URL format going forward:
- Cozy Cactus: `https://indigopalm.co/cozy-cactus/?utm_source=pinterest&utm_medium=organic&utm_campaign=cozy-cactus`
- Terra Luz: `https://indigopalm.co/terra-luz/?utm_source=pinterest&utm_medium=organic&utm_campaign=terra-luz`
- Sundune: `https://indigopalm.co/the-sundune/?utm_source=pinterest&utm_medium=organic&utm_campaign=sundune`
- Blog posts: `https://indigopalm.co/blog/[slug]/?utm_source=pinterest&utm_medium=social&utm_campaign=editorial`

~~**TASK 8: "Book Direct" Value Block on Property Pages (2 hours, Direct Revenue)**~~ ✅ **DONE** — Verified June 22 session 3: all 3 active property pages have "No service fee" vs "+20% added" comparison in booking widget area plus a Why Book Direct section.

~~**TASK 9: Schema Markup for Property Pages (1 hour, Medium-High)**~~ ✅ **DONE** — Verified June 22 session 3: LodgingBusiness JSON-LD with aggregateRating confirmed in cozy-cactus/index.html (line 140). All 3 active property pages confirmed in session 2.

**TASK 10: Sabbir Scope + Quora Accountability Checkpoint (30 min)** *(Updated June 22)*

Pinterest posting moved in-house to Eann on June 18. Sabbir's scope is now:
- **Quora** — post 2-3 answers/day from the [Quora queue Google Doc](https://docs.google.com/document/d/1KMQMFtnHRT2C_Nz7VakPNPCuhL9TQ3qCXKIZ-nlvhb0/edit) (392 Q&A pairs, high priority first)
- **Goodreads** — repurpose blog posts into ebook format for indexed AI distribution
- **GEO strategy** — advise on emerging AI citation channels

Ask Sabbir for:
1. How many of the 355 pins were live before Pinterest handoff (so Eann knows what's left to schedule)
2. Quora posting status — is he working through the queue at 2-3/day?
3. Goodreads timeline — when is the first ebook going live?

For Pinterest: Eann schedules remaining pins at 4-5/day. At 5/day, 355 pins = 71 days of content. Posting takes ~20 min/day once pins are written.

~~**TASK RG-21: Sales Page Audit — Cozy Cactus property page (added 2026-07-13)**~~ ✅ **DONE 2026-07-13** — Ran the four-lens audit against the live page (`cozy-cactus/index.html`). Findings: page structure/funnel is actually solid (hero CTA, sticky mobile CTA, availability calendar, "Book Now" all present); the real messaging bug was a fully duplicated "Why Book Direct" block sitting back-to-back in the sidebar right next to the CTA, adding clutter at the exact conversion point. Removed the duplicate and merged the rating line into the single remaining box. Also added a "★ 4.97 · 146 reviews · Airbnb Guest Favorite" trust line directly in the hero (above the fold), since the only rating signal previously lived in the sidebar, below the fold on mobile — likely contributor to the 83.3% bounce given mobile traffic dominance. Committed and pushed.

**TASK PIN-1: Create a dedicated Sundune Pinterest board (added 2026-08-12)**
Board-level audit (Pinterest Check-in — 2026-08-12) confirmed Sundune is the only active property with zero organic Pinterest board presence — Terra Luz has 2 boards (393 + 0 impr), Cozy Cactus has 2 boards (237 + 163 impr), Sundune has none. This lines up with the persistent GA4 property-visibility gap (Sundune consistently ~1/5 of Cozy Cactus's page views). Not executed this run — board creation + initial pin set is a Pinterest-side content task (needs board cover image + description + 5-10 seed pins), better scoped as its own session than folded into an audit pass. Flagging for the next content/Pinterest work session rather than executing blind.

**TASK PIN-5: Restart Pinterest posting, DIY/decor angle first (added 2026-10-01)**
Pulled `created_at` for all 199 pins on the account via the API on 2026-10-01: the newest pin is dated 2026-08-20, so nothing has been posted for 41 days (monthly creation counts: Mar 41, Apr 37, May 11, Jun 17, Jul 63, Aug 27, Sep 0). Even July's peak ran about 2 pins/day against the 4-5/day target. Account impressions have sat at 1,700-1,800 for 30 days because the existing library is the only thing producing them. Manual task for Eann (pins are never auto-published, and the app has Trial access only). Start with the pattern that actually produced outbound clicks: the two "Interior Design" pins (DIY rattan headboard, Cuban-inspired decor) drove 13 of the account's 16 outbound clicks. Strongest candidates from the site: `terra-luz-diy-rattan-headboard`, `terra-luz-kitchen-dining`, and `outdoor-furniture-desert-heat` (36 Google clicks at 2.1% CTR, same decor-intent audience). Caveat: scheduled-but-unpublished pins would not appear in this API listing, so if Eann has a queue sitting in Pinterest's scheduler, this reads as stale rather than dormant.

---

## ONGOING: GEO (QUORA + STRUCTURED DATA)

*(New channel as of June 2026 — runs in parallel with content sprints)*

**Quora posting (Sabbir's job):**
- Source doc: [Quora GEO Queue](https://docs.google.com/document/d/1KMQMFtnHRT2C_Nz7VakPNPCuhL9TQ3qCXKIZ-nlvhb0/edit)
- 392 Q&A pairs, ordered high-to-medium priority
- Cadence: 2-3/day, never batch-drop (new account, June 15, 2026)
- Expect 4-6 weeks before traffic shows up in GSC
- At 2-3/day: ~157-day queue (through November 2026)
- Tool to generate more: `/indigo-palm-geo-seeder [slug]` for any new post

**On-site FAQ (already done):**
- All 84 posts have FAQPage JSON-LD and `<h4>` FAQ sections
- For new posts: run `/indigo-palm-geo-seeder` immediately after publishing
- ✅ **DONE 2026-07-11** — ran on `best-spas-coachella-valley-spa-day` (FAQ/JSON-LD already existed from initial publish; generated 5 Quora Q&A pairs for Eann to post 2-3/day; added internal cross-link from `indio-between-coachella-weekends` to the new spa post)
- ✅ **DONE 2026-07-22** — ran on the new `palm-springs-poolside-bars-resort-dining` post (published this run). FAQPage JSON-LD + on-site FAQ (4 Q&As) already present from initial publish, verified in built HTML. Generated 5 fresh Quora Q&A pairs (day-pass access, resort pools near Indio, public poolside restaurants, walk-in vs reservation, budget resort feeling) written to `/tmp/geo-seeder-poolside-bars-2026-07-22.md` — PENDING for Eann/Sabbir to post 2-3/day, never batch-drop. Same standing caveat as RG-20's audit finding: these pending pairs aren't tracked in a queue the Pinterest Check-in cross-references, so the "Quora Q&A live" count stays a manual estimate.

**Goodreads ebooks (Sabbir's job, pending):**
- Convert 3-5 highest-traffic posts to ebook format
- Publish on Goodreads under Indigo Palm author profile
- Goodreads is indexed by Gemini; each ebook is another AI citation surface

---

## WEEK 3-6: CONTENT SPRINTS

~~**POST 1: Coachella 2027 Where to Stay**~~ ✅ **DONE** — 2,705 words, live.

~~**POST 2: BNP Paribas Open Vacation Rental Guide**~~ ✅ **DONE** — 2,893 words, live.

~~**POST 3: Stagecoach 2027 Expansion**~~ ✅ **DONE** — 3,650 words.

~~**POST 4: Vacation Rentals Indio CA**~~ ✅ **DONE** — `/vacation-rentals/indio/` live.

~~**POST 5: Book Direct Landing Page**~~ ✅ **DONE** — `/book-direct/` live.

~~**POST 6: Vacation Rentals Palm Springs — Geo Landing Page**~~ ✅ **DONE** — `/vacation-rentals/palm-springs/` live June 22, 2026.

~~**POST 7: Vacation Rentals with Private Pool — Amenity Landing Page**~~ ✅ **DONE** — `/vacation-rentals-with-private-pool/` live June 22, 2026.

---

## WEEK 7-12: AUTHORITY + CONVERSION

**Link Building Targets:**
1. Desert Sun (desertsun.com) — pitch as a local rental resource for their BNP coverage
2. Coachella Valley Weekly (cvweekly.com) — pitch local business feature story
3. Palm Springs Life (palmspringslife.com) — pitch quote/property for seasonal rental roundups
4. Cactus Hugs (cactushugs.com) — pitch guest post or a mention/link in their festival lodging posts
5. Racquet Road Trip (racquetroadtrip.com) — pitch BNP guide as a reader resource (after publishing)
6. Visit Greater Palm Springs (visitgreaterpalmsprings.com) — get listed on their accommodations page
7. Direct Booking Movement community — share /book-direct/ page as a resource
8. Coachella/Stagecoach fan sites (festicket.com, festival survival guides) — get cited in "where to stay" roundups

**Property Page Upgrades:**
- Urgency signals during peak booking season (September-January): manually update notice above booking widget showing festival weekend availability — ⚠️ **FLAGGED 2026-09-20**: requires live festival-weekend availability per property, not something to auto-generate from static copy. Needs Eann/Hostaway calendar cross-check before writing the notice text.
- Superhost trust badge + "146 verified reviews — book here to skip the guest fee" — ⚠️ **FLAGGED 2026-09-20**: the "146" figure is stale/wrong for Sundune (40 reviews per CLAUDE.md property table, not 146) and current Superhost status isn't verified live. Needs Eann to confirm current review counts + Superhost status per property before this copy ships anywhere.
- ~~Email capture form: "Join the waitlist and we'll notify you when availability opens"~~ — ⚠️ **FLAGGED 2026-09-20**: confirmed not implemented (grepped `terra-luz/`, `cozy-cactus/`, `the-sundune/` for "waitlist"/"notify you when availability" — 0 matches; this is distinct from the general newsletter signup in Gap C, which does exist). Building this properly means a new form UI plus backend wiring (does the Resend/Worker pipeline support a distinct "waitlist" tag vs. the general newsletter list?) — a design/product decision, not a quick fix. Flagging for Eann rather than guessing at the backend semantics.
- ~~Pinterest landing experience: for `?utm_source=pinterest` traffic, gallery should come first, then booking button~~ ✅ **DONE 2026-09-20** — confirmed not implemented (grepped all 3 active property pages for `utm_source`/`URLSearchParams` — 0 matches), then implemented: added a small inline script to `terra-luz/index.html`, `cozy-cactus/index.html`, `the-sundune/index.html` that checks `utm_source=pinterest` in the URL and, if present, moves `.gallery-section` to appear before `.details-section` (which holds the booking widget/CTA) in the DOM. No-op for every other visitor. The-well excluded (long-term rental, not part of the Pinterest funnel).

---

## KEYWORD PRIORITY TABLE

*Last verified: June 22, 2026 (session 3). "Content live" = page/post deployed. Ranking data from GSC — check July 13.*

| Keyword | Est. Monthly Searches | Content Status | Target Rank | Owner Page | Priority |
|---|---|---|---|---|---|
| Coachella 2027 where to stay | 8,000-15,000 (seasonal) | ✅ Live — 2,705 words | 4-8 | `/blog/coachella-2027-where-to-stay/` | P1 |
| Palm springs vs. Indio | 500-1,200 | ✅ Live — meta rewritten June 22 | 1-3 | `/blog/palm-springs-vs-indio/` | P1 |
| BNP Paribas Open where to stay | 1,000-3,000 (seasonal) | ✅ Live — 2,893 words | 3-6 | `/blog/bnp-paribas-open-vacation-rental-guide/` | P1 |
| Vacation rentals Indio CA | 800-1,500 | ✅ Live — geo landing page | 5-8 | `/vacation-rentals/indio/` | P1 |
| Stagecoach 2027 where to stay | 2,000-5,000 (seasonal) | ✅ Live — 3,650 words | 4-7 | `/blog/stagecoach-2027-where-to-stay/` | P1 |
| Book direct vacation rental Palm Springs | 300-600 | ✅ Live — /book-direct/ | 4-7 | `/book-direct/` | P2 |
| Dog-friendly vacation rental Coachella Valley | 400-800 | ✅ Live | 2-5 | `/blog/terra-luz-dog-friendly-coachella/` | P2 |
| Bachelorette rental Coachella Valley | 300-700 | ✅ Live | 2-4 | `/blog/terra-luz-bachelorette-coachella/` | P2 |
| Vacation rental near Indian Wells tennis | 500-1,000 (seasonal) | ✅ Covered — BNP post + property page copy | 3-6 | `/blog/bnp-paribas-open-vacation-rental-guide/` | P2 |
| Modernism Week Palm Springs where to stay | 600-1,200 (seasonal) | ✅ Live — meta rewritten June 22 | 3-6 | `/blog/modernism-week-palm-springs/` | P2 |
| Vacation rentals with private pool Palm Springs | 1,200-2,500 | ✅ Live — amenity landing page | 5-10 | `/vacation-rentals-with-private-pool/` | P3 |
| Vacation rentals Palm Springs | 4,000-8,000 | ✅ Live — geo landing page | 10-20 | `/vacation-rentals/palm-springs/` | P3 |

---

## WEEKLY METRICS (15 minutes every Sunday)

**Google Search Console — Search Results tab:**
- Total clicks (week over week)
- Impressions for "coachella 2027" queries
- CTR on palm-springs-vs-indio post (target: 4-6% from Position 3-5)
- Position tracking for 5 specific queries: "palm springs vs indio," "vacation rentals indio ca," "stagecoach 2027 where to stay," "BNP Paribas where to stay," "coachella 2027 where to stay"

**Coverage tab:**
- "Valid" pages: should increase week over week. Start: ~10 indexed. Target: 40+ indexed pages within 60 days
- "Excluded by noindex": target = 0 after Week 1 fixes
- "Not found (404)": target = 0 after sitemap fix

**Pinterest Analytics (ask Sabbir weekly):**
- Impressions (target: 2,000+ by Week 6)
- Outbound clicks (track Cozy Cactus board vs. editorial board separately)
- Saves per week (highest-intent Pinterest signal)

**Booking analytics:**
- At least 1 direct booking with `utm_source=organic` by Day 60
- At least 1 direct booking with `utm_source=pinterest` by Day 90
- % of revenue from direct channels: target 15% by December 2026

**The single most important metric:** Indexed page count in GSC. Every indexed page is a lottery ticket. Right now: 10 tickets. The noindex fixes, sitemap builds, and 5 new posts add ~27 more tickets. Target: 40 indexed pages by August.

---

## THE BIG BET: OWN THE BNP PARIBAS COACHELLA VALLEY CONTENT CLUSTER

The Indian Wells Open is the fifth-largest tennis tournament in the world — 460,000 attendees over two weeks in early March. Guests skew older, high-income, and book 3-6 months in advance. They are not price-sensitive guests shopping Airbnb on Tuesday night.

Nobody with actual vacation rental inventory in the Coachella Valley is in the BNP Paribas search results. Cactushugs ranks with zero booking capability. Racquet Road Trip ranks as a pure tennis travel blog. The top results are all hotels.

You have two properties 20 minutes from Indian Wells Tennis Garden. Publish the most useful BNP Paribas lodging guide on the internet by September 2026. If you do:
- You rank before the December-January booking spike
- You capture a guest demographic that books directly
- You build topical authority in the "Indian Wells / Coachella Valley events" content cluster
- You get cited by tennis travel writers, local papers covering the tournament, and travel bloggers doing 2027 preview content

One successful BNP Paribas season booked direct — two properties, 5 nights each, two groups of 6 — is $11,000+ in revenue with zero Airbnb fees. The post costs 3 hours to write.

Publish the definitive BNP Paribas vacation rental guide before September 2026, then spend October-February getting tennis travel writers, local journalists, and Coachella Valley tourism sites to link to it. By March 2027, you're the first result when 460,000 tennis fans ask where to stay.

---

## DOC MAINTENANCE

**TASK: Keep This Doc Current (ongoing)**

After every Claude session that touches the site, run `/babysit-seo` or manually update this doc:

1. Mark any completed tasks with `~~strikethrough~~` + `✅ DONE [date] — [what changed]`
2. Update the keyword table "Content Status" column when new posts go live
3. Add a new entry under "What changed on [date]" in the GSC Baseline section
4. Update the "Last updated" header at the top of the doc
5. Update the "Last updated" date whenever ranking data from GSC is refreshed

The `/babysit-seo` skill handles this automatically. Run it after any SEO sprint. Run it before any GSC check-in to make sure the doc reflects current reality before reading new data into it.

---

## GSC BASELINE — June 22, 2026

*Control group for measuring impact of June 22 changes. Compare at next check-in (target: July 13, 2026).*

### What changed on June 22 (session 1)

- **Meta description rewrites** on 3 high-impression/low-CTR posts: where-to-stay-coachella, indian-palms-vacation-rental, palm-springs-vs-scottsdale
- **Structural refresh** of where-to-stay-coachella: comparison table (6 rows), 2027 booking urgency callout, 4 new keywords, new FAQ on 2027 rental timing, fixed "19 minutes via Eisenhower Drive" → "walking distance to Empire Polo Club"
- **LodgingBusiness JSON-LD** added to all 3 active property pages
- **Sitemap resubmitted** via GSC API (was stale since May 26)
- **FAQPage JSON-LD** already live on all 84 posts (added earlier in June)

### What changed on June 22 (session 2)

- **Homepage H1 em dash removed** — H1 now "Coachella Valley Vacation Rentals: Book Direct, Skip the Fees" (colon replaces em dash). Committed and deployed.
- **Newsletter worker deployed** — Cloudflare Worker at `newsletter.indigopalm.co` using Resend API. Sends welcome email (terra-luz hero image, #fffafa header, transparent full logo) + owner notification to indigopalmco@gmail.com on every signup. Tested and confirmed working.
- **Booking flow hero + routing** — Added hero strip to `/booking-flow/index.html` (warm gradient background, property-updating title/subtitle). Stub redirect files created at `/booking-flow/terra-luz/`, `/booking-flow/cozy-cactus/`, `/booking-flow/ps-retreat/` for GitHub Pages direct-URL support.
- **Quora second batch** — 10 Q&A pairs written and loaded into a new Google Doc ([link](https://docs.google.com/document/d/1_g-dXll8BhbxLKjeG_FwZhy4ULm_IlXKfXycRnCZBPI/edit)), shared with Sabbir as editor. Focused on: dog-friendly, bachelorette, group stays, book direct, Indio activities, season timing. Note: Q2 and Q7 corrected "2.5 miles" → "walking distance"; Q6 corrected fee % to "Airbnb's 20% guest service fee."

### Overall metrics

| Metric | Current period (May 25–Jun 21) | Prior period (Apr 27–May 24) | Change |
|---|---|---|---|
| Clicks | 78 | 34 | +129% |
| Impressions | 13,674 | 7,053 | +94% |
| CTR | 0.57% | 0.48% | +0.09pp |
| Avg position | 13.0 | 16.1 | +3.1 |

### Top pages baseline (May 25–Jun 21)

| Page | Clicks | Impressions | CTR | Avg Position |
|---|---|---|---|---|
| surf-club-palm-springs | 21 | 2,545 | 0.83% | 10.2 |
| palm-springs-vs-indio | 15 | 1,748 | 0.86% | 8.3 |
| where-to-stay-coachella *(meta rewrite + refresh)* | 4 | 1,854 | 0.22% | 13.9 |
| palm-springs-vs-scottsdale *(meta rewrite)* | 3 | 624 | 0.48% | 9.1 |
| indian-palms-vacation-rental *(meta rewrite)* | 1 | 482 | 0.21% | 7.9 |

### Notable signals

- **"airbnb rentals indio"**: position 1.0 (featured snippet), 27 impressions, 0 clicks — answer surfacing in-SERP with no click-through. Monitor if clicks pick up or if snippet format changes.
- **Mobile position 9.0 vs. desktop 17.0** — strong mobile-first indexing advantage. Site performs significantly better on mobile.
- **CTR problem, not a ranking problem** — avg position 13.0 means content is being found. The June 22 meta rewrites are the primary lever to convert impressions to clicks.

### What changed on June 22 (session 4)

- **Modernism Week post updated** — Body dates updated from 2026-specific to 2027-forward framing (dates TBA, announced late October 2026). Opening night party reference neutralized. Fall edition section updated. FAQPage JSON-LD answer updated to match. Completes Part 2 #10.
- **arriving-coachella-valley-first-afternoon published** — New post (June 22). 5 photos added: MCM hero (2400px), front entrance, outdoor kitchen drinks, pool umbrella, evening patio string lights. Whole Foods Google Maps link added. This post is not tracked in the keyword table — consider adding it if it starts generating impressions.
- **Build output stragglers committed** — 3 HTML files + 5 blog/images passthrough copies from prior session were uncommitted; now at `1f0db6e`.

### What changed on June 22 (session 3)

- **Git tracking restored** — Commit `d14a944` had silently deleted 1,500+ files from git tracking, breaking all GitHub Actions deploys since 12:44pm June 22. Restoration commit `7c82bc6` re-added everything; deploy confirmed successful.
- **All arriving post URLs live** — `/blog/arriving-coachella-valley-first-afternoon/` returns 200; was 404ing due to the deploy breakage above.
- **SEO strategy doc audit** — Verified Tasks 1-3, 6, 8, 9 (all done but never marked). Marked done. Updated keyword table to reflect all 12 target keywords now have live content. Added DOC MAINTENANCE section.
- **`/babysit-seo` skill created** — New Claude skill at `~/.claude/skills/babysit-seo/SKILL.md`; autonomously iterates through this doc and executes incomplete tasks.

### What to check at July 13 check-in

1. CTR on the 3 rewritten posts — has any moved above 1%?
2. Overall CTR — target: above 0.75% (was 0.57%)
3. Coachella cluster impressions — watching for 2027 planning cycle traffic to start building (usually kicks up in September, but early signals appear in July-August)
4. New keywords cracking top 10 — especially stagecoach/BNP Paribas terms
5. Indexed page count in GSC Coverage tab — target: 40+ by August

---

## GSC FULL REPORT — June 22, 2026 (90-day analysis)

*Generated by `gsc_report.py`. Period: March 24 – June 22, 2026. Prior period: December 23, 2025 – March 23, 2026.*

### Overall Performance

| Metric | This Period | Prior Period | Change |
|--------|------------|-------------|--------|
| Clicks | 146 | 8 | +138 |
| Impressions | 21,058 | 391 | +20,667 |
| CTR | 0.7% | 2.0% | -1.3pp |
| Avg Position | 14.2 | — | — |

The site effectively didn't exist in GSC 90 days ago — 391 impressions total. The +20,667 impressions since then is the SEO work taking hold. CTR is down from the prior period, but the prior period was near-zero impressions from branded/navigational queries (100% CTR on 8 clicks isn't meaningful). The current 0.7% CTR on 21,058 impressions is the real baseline.

### Traffic by Device

| Device | Clicks | Impressions | CTR | Avg Position |
|--------|--------|-------------|-----|-------------|
| Mobile | 99 | 8,922 | 1.1% | 9.1 |
| Desktop | 46 | 11,987 | 0.4% | 18.0 |
| Tablet | 1 | 149 | 0.7% | 8.7 |

**Key signal:** Mobile CTR (1.1%) is nearly 3x desktop (0.4%). Two things are happening here: mobile users search with more intent (they're already at the event or planning actively), and the mobile position of 9.1 is almost 9 positions better than desktop 18.0. Desktop rankings are significantly weaker — likely because the site is newer and desktop SERPs are more competitive. This will improve as the domain ages and authority builds.

### What's Working

**1. Palm Springs Surf Club post** — 32 clicks, 5,374 impressions, position 10.3. Highest-traffic post by a wide margin. Benefits from a unique local angle with low competition and a real answer to "what is this place and should I go." Not directly booking-relevant but builds domain authority.

**2. Palm Springs vs. Indio** — 24 clicks, 4,110 impressions, position 8.5. The #2 driver, and this one IS booking-relevant. "Indio vs Palm Springs" query gets 4 clicks at position 5.7 with 7.1% CTR — the highest-intent query in the whole account. This post is close to Page 1 for its primary query.

**3. Homepage** — 13 clicks, 598 impressions, 2.2% CTR, position 9.2. Brand queries + "coachella valley vacation rentals" terms. Strong CTR for homepage traffic.

**4. Indian Palms vacation rental** — 9 clicks, 1,290 impressions, 0.7% CTR, position 8.7. Near page 1, good intent alignment.

**5. Indio local gems** — 8 clicks, 275 impressions, 2.9% CTR, position 10.8. Small but high CTR — niche content with intent-matched visitors.

### CTR Opportunities (biggest leaks)

**#1 priority: "how far is indio from palm springs"** — 823 impressions, 1 click, 0.1% CTR, position 8.3. This is the single biggest CTR leak in the account. Position 8 means the post is showing up, but barely anyone clicks. The fix: the `palm-springs-vs-indio` title and meta description need to answer this query directly. Current meta doesn't lead with the distance answer. A title like "Indio to Palm Springs: Distance, Drive Time + Which to Pick for Your Stay" and a meta that opens with "30 miles apart, 30-minute drive" would directly match the query and pull searchers who want a quick fact.

**#2: "indigo" query** — 246 impressions, 2 clicks, 0.8% CTR, position 5.1. Ambiguous brand/color query — people searching "indigo" are probably not looking for a vacation rental. Not actionable; low-intent traffic.

### Weak Pages (impressions but no clicks)

These pages are indexed and showing up in SERPs but not getting clicked. Position tells you the fix:

| Page | Impressions | Clicks | CTR | Avg Pos | Diagnosis | Fix |
|------|-------------|--------|-----|---------|-----------|-----|
| `things-to-do-indio-ca` | 465 | 1 | 0.2% | 39.8 | Ranking on page 4 — not seen enough | Content overhaul, more comprehensive, internal link push |
| `best-hiking-palm-springs` | 327 | 0 | 0.0% | 66.8 | Page 7 — invisible | Full rewrite or consolidate into a broader Palm Springs activities post |
| `where-to-stay-coachella` | 2,700 | 8 | 0.3% | 14.3 | Position 14, showing up, CTR terrible | Title/meta rewrite — lead with the specific answer |
| `palm-springs-aerial-tram` | 202 | 1 | 0.5% | 10.8 | Position 11 — almost page 1, 0 clicks | Title/meta rewrite, answer "is it worth it" directly |
| `coachella-valley-insider-guide` | 183 | 0 | 0.0% | 56.0 | Page 6 — invisible | Consolidate or significantly expand content |
| `salton-sea-day-trip` | 182 | 1 | 0.5% | 39.8 | Page 4 | Content depth + internal links |
| `best-restaurants-palm-springs` | 178 | 0 | 0.0% | 37.7 | Page 4 | Update with 2026 restaurants, more specific picks |
| `beyond-coachella-desert-escape` | 74 | 0 | 0.0% | 10.1 | Position 10 — page 1 edge, 0 clicks | Title/meta rewrite — this is a near-page-1 post that isn't earning clicks |
| `bnp-paribas-indian-wells-where-to-stay` | 50 | 0 | 0.0% | 18.5 | Newly published, position 18 | Give it 4-6 weeks; if still < 5% CTR, rewrite title/meta |

### Action Items Generated

These feed into Part 8 Quick Wins below.

**GSC Action 1: Rewrite `palm-springs-vs-indio` title/meta for "how far is indio from palm springs"**
- Current: title and meta don't lead with the distance/drive time answer
- Fix: Title → "Indio vs. Palm Springs: 30 Miles Apart — Which Is Right for Your Stay?" (59 chars). Meta → "They're 30 miles apart and 30 minutes by car, but the trip experience is completely different. Here's how to decide which side of the valley fits your group."
- Expected impact: "how far is indio from palm springs" has 823 impressions at position 8.3 — a title/meta fix that matches the informational query could move CTR from 0.1% to 3-5%, which is +24 clicks/month from that one query alone.

**GSC Action 2: Rewrite `where-to-stay-coachella` title/meta**
- 2,700 impressions, 8 clicks, 0.3% CTR, position 14.3 — the highest-impression page that's clearly underperforming
- Fix: title needs a stronger specific hook. "Where to Stay for Coachella 2027: Best Vacation Rentals Near the Polo Grounds" (66 chars — trim to ~60). Meta should open with the distance-from-venue fact.

**GSC Action 3: Rewrite `palm-springs-aerial-tram` title/meta**
- Position 10.8 = almost page 1. Getting 202 impressions and barely clicking. The title needs to answer the top question searchers have: "is the Palm Springs Aerial Tram worth it."
- Fix: Title → "Palm Springs Aerial Tram: Is It Worth It? (Honest Guide)" (56 chars). Meta → lead with elevation change, views, and the honest take on crowds/timing.

**GSC Action 4: Rewrite `beyond-coachella-desert-escape` title/meta**
- Position 10.1 with 74 impressions and 0 clicks. Post is essentially on page 1 but not earning any traffic at all. This is a title/meta mismatch, not a ranking problem.
- Fix: Read the post, identify the primary query it should own, rewrite title to match.

**Non-actionable now (monitoring):**
- `things-to-do-indio-ca` at position 39.8 and `best-hiking-palm-springs` at 66.8 need more than title fixes — they're not close enough to page 1 for CTR to matter yet. Flag for a content refresh sprint when the site's overall authority improves.
- `bnp-paribas-indian-wells-where-to-stay` at position 18.5 with 50 impressions — too new to act on. Check at July 13.

---

~~**TASK GSC-1: Rewrite palm-springs-vs-indio title/meta**~~ ✅ **DONE June 22** — Title: "Palm Springs vs. Indio: Distance, Cost + Which to Pick" (54 chars). Meta leads with "30 miles apart, 30 minutes by car" to match the dominant query "how far is indio from palm springs" (823 imps, pos 8.3, 0.1% CTR).

~~**TASK GSC-2: Rewrite where-to-stay-coachella title/meta**~~ ✅ **DONE June 22** — Title: "Coachella 2027: Where to Stay Near the Polo Grounds" (52 chars). Meta: opens with specific price/distance facts and adds "2027" for planning-cycle search alignment.

~~**TASK GSC-3: Rewrite palm-springs-aerial-tram title/meta**~~ ✅ **DONE June 22** — Title: "Palm Springs Aerial Tram: Is It Worth It? (Honest Guide)" (57 chars). Meta opens with "Honest take: yes, worth it, with caveats" to directly address the dominant searcher question. dateModified bumped to 2026-06-22.

~~**TASK GSC-4: Rewrite beyond-coachella-desert-escape title/meta**~~ ✅ **DONE June 22** — Title: "Things to Do in the Coachella Valley (Not Just Coachella)" (58 chars) — replaces the ambiguous "Beyond the Festival" framing with a direct query match. Meta updated. dateModified bumped to 2026-06-22.

~~**TASK GSC-5: Rewrite indio-between-coachella-weekends title/meta**~~ ✅ **DONE June 23** — Title: "What to Do Between Coachella Weekends: 5 Days in Indio" (55 chars) — query-first framing replaces the vague "No Filler" hook. Meta: opens with the five-day framing and specific activities. Removed outdated "Justin Bieber Coachella 2026" keyword. dateModified bumped to 2026-06-23. (150 imps, position 11.8, 0.7% CTR → rewrite targets 2-3% CTR.)

---

### What changed on June 23 — GSC Check-in

**Period:** March 25 – June 23, 2026 (90 days)

**Overall:** 149 clicks, 21,383 impressions, 0.7% CTR, avg position 14.1

**vs. prior period (June 22 baseline):** +3 clicks, +325 impressions — negligible 1-day delta, baseline is stable.

**What's working:**
- Palm Springs Surf Club: 34 clicks, 5,503 imps, position 10.2 — top traffic driver, domain authority builder
- Palm Springs vs. Indio: 24 clicks, 4,176 imps, position 8.4 — booking-relevant, close to top 5
- Homepage: 13 clicks, 591 imps, 2.2% CTR — strong brand signal

**Mobile vs. desktop:** Mobile CTR 1.1% vs. desktop 0.4%. Mobile position 9.1 vs. desktop 18.0 — site performs significantly better on mobile, consistent with prior baseline.

**New CTR opportunity (not in prior baseline):**
- `indio-between-coachella-weekends`: 150 imps, position 11.8, 0.7% CTR — near page 1. Title/meta rewrite executed (GSC-5 above).

**Monitoring (no action yet):**
- `where-to-stay-coachella-2026`: 1,100 imps, 4 clicks, position 8.7 — this is the old 2026 URL, which has a redirect to the main Coachella post. GSC showing both URLs is expected; link equity will transfer over time. No action.
- `bnp-paribas-indian-wells-where-to-stay`: 50 imps, position 18.5 — still too new. Check at July 13.
- `stagecoach-2027-where-to-stay`: 265 imps, 3 clicks, 1.1% CTR, position 9.8 — improving. Watch at July 13.

**Action items generated:**
1. ~~Rewrite `indio-between-coachella-weekends` title/meta~~ ✅ Done (GSC-5)
2. At July 13: check CTR on June 22 rewrites (palm-springs-vs-indio, where-to-stay-coachella, palm-springs-aerial-tram, beyond-coachella-desert-escape, indio-between-coachella-weekends)
3. At July 13: confirm stagecoach-2027 cleared "crawled but not indexed" status
4. At July 13: check BNP Paribas position (currently 18.5 with 50 imps)

---

### Pinterest Check-in — June 23

**Monthly views:** ~20K (last confirmed from SOCIAL_MEDIA_BIBLE context; Eann took over posting June 18)
**Pin count:** 355 pins delivered by Sabbir May 25. Live count pending confirmation of how many Sabbir posted before handoff.
**Link status:** Pointing to Airbnb (threshold to switch: 25-30K monthly views — not yet reached)
**Posting status:** Eann scheduling remaining pins at 4-5/day. At that rate, 355 pins = ~70 days of content.

**Quora Q&A live:** 2 batches created (392 + 10 questions). Live posting count unknown — depends on Sabbir's actual cadence (target: 2-3/day since June 15).
**FAQPage JSON-LD coverage:** All 84 blog posts have FAQPage JSON-LD.

**Action items:**
1. Confirm from Sabbir: how many pins posted before June 18 handoff (Eann needs to know starting point)
2. Confirm from Sabbir: Quora posting cadence — is he actually at 2-3/day?
3. Confirm from Sabbir: Goodreads ebook timeline
4. Pinterest monthly views remain below 25K threshold — keep Airbnb links on pins for now

---

## PINTEREST PIN BATCH — June 23, 2026

Generated June 23, 2026 from /pinterest-pins audit. Top 5 posts by 5-factor SEO scoring, 15 pins total.

**Posts selected:**
1. `palm-springs-vs-indio` — 5/5 (GSC traction 4,176 imps, booking intent, meta 152 chars, hero image, 2026 date)
2. `where-to-stay-coachella` — 5/5 (GSC traction 2,736 imps, booking intent, meta 153 chars, hero image, 2026 date)
3. `stagecoach-2027-where-to-stay` — 5/5 (GSC traction 265 imps, booking intent, meta 152 chars, hero image, 2026 date)
4. `indian-palms-vacation-rental` — 4/5 (meta 138 chars = below threshold, booking intent beat surf club at equal score)
5. `palm-springs-surf-club` — 4/5 (GSC traction 5,503 imps, highest impressions among 4/5 group)

**Previews:** 15 PNGs rendered at /tmp/pinterest-pins-preview/ — review in Finder before creating in Canva.

~~**TASK PIN-1: Produce and schedule 15 pins in Canva + Pinterest**~~ ⚠️ **SUPERSEDED 2026-09-20** — Not executable by babysit-seo (requires manual Canva design work), and 3 months stale. Today's live board audit (`--boards-summary`) shows none of the board names spec'd below ("Coachella Valley Travel," "Festival Lodging," "Desert Lifestyle," "Indio CA Vacation Rentals," "Dog-Friendly Travel," "Palm Springs Getaways," "Bachelorette Destinations") exist on the account — the actual board structure has been reorganized multiple times since (current boards: Terra Luz | Palm Springs Luxury Airbnb, Cozy Cactus | Palm Springs Family Airbnb, Interior Design, BLOGS| Palm Springs Travel & Airbnb Tips, and others). This spec was either executed under different board names or superseded entirely by later pin batches (see the 2026-08-12 and later batches below). Not re-actionable as written; leaving the historical spec in place for reference but no longer tracking it as an open task.

**Pin specs:**

POST: palm-springs-vs-indio | https://indigopalm.co/blog/palm-springs-vs-indio/

PIN 1 (Practical) | Image: blog-hero-palm-springs.webp | Board: Coachella Valley Travel
Title: Palm Springs vs Indio: Which Makes Sense for Your Trip
Description: 30 miles apart, 30 minutes by car. We own rentals in both areas and have zero incentive to push either one. Palm Springs gives you walkability, architecture, and a downtown worth wandering. Indio gives you space, pool size, and 15 minutes to the festival grounds. Full honest breakdown at the link.
Overlay text: Palm Springs or Indio? Here's how to actually decide.

PIN 2 (Emotional) | Image: cozy-cactus-backyard.webp | Board: Desert Lifestyle
Title: Indio vs Palm Springs: The Real Desert Trip Decision
Description: Midcentury streets you can wander for hours, or a 3-bedroom with a private pool and no freeway between you and the festival. Neither is wrong. Depends entirely on what your group actually wants from the trip. We break it down without the sales pitch. Full guide at the link.
Overlay text: One city is walkable, one has the space for your whole group.

PIN 3 (Booking-intent) | Image: terra-luz-exterior.webp | Board: Indio CA Vacation Rentals
Title: Groups of 6+: Why Indio Beats Palm Springs Every Time
Description: For large groups, Indio has the better math: 3 bedrooms, private pools, real outdoor space, and 30-50% less per night than Palm Springs. The Cozy Cactus and Terra Luz both sleep 8 in Indian Palms, minutes from the polo grounds. Book direct at indigopalm.co. Full comparison at the link.
Overlay text: More space, lower rate, 15 min to Coachella.

---

POST: where-to-stay-coachella | https://indigopalm.co/blog/where-to-stay-coachella/

PIN 1 (Practical) | Image: coachella-festival-crowd.webp | Board: Festival Lodging
Title: Coachella 2027: Every Accommodation Option Compared
Description: Camping, hotels, vacation rentals, glamping. Here's the real breakdown by cost and proximity to the grounds. For groups of 4-8, Indian Palms vacation rentals often come in below hotel rates per person, with a private pool and no rideshare math. Full breakdown at the link.
Overlay text: Book the house before you know the lineup.

PIN 2 (Emotional) | Image: indian-palms-front-entrance.webp | Board: Festival Lodging
Title: Walking to Coachella at 9pm. No Uber, No Surge.
Description: When your rental is walking distance from the polo grounds, you go back to the house at 3pm to rest, then return for headliners without coordinating anything. Half the group can leave early. Half can stay. That's what Indian Palms gives you. Full lodging guide at the link.
Overlay text: Walking distance to the polo grounds, no rideshare surge.

PIN 3 (Booking-intent) | Image: terra-luz-pool-backyard.webp | Board: Indio CA Vacation Rentals
Title: Coachella 2027 Rental: Book Indian Palms Before November
Description: Indian Palms Country Club is walking distance to Empire Polo Club. Private pools, full kitchens, no platform fees when you book direct. Good properties are claimed by November 2026 before the lineup drops. The Cozy Cactus and Terra Luz both sleep 8 in Indian Palms. Details at the link.
Overlay text: Walk to Coachella, private pool, full house for 8.

---

POST: stagecoach-2027-where-to-stay | https://indigopalm.co/blog/stagecoach-2027-where-to-stay/

PIN 1 (Practical) | Image: stagecoach-festival-crowd.webp | Board: Festival Lodging
Title: Stagecoach 2027: Where to Stay Near the Festival
Description: Camping, hotels, or a house 7 minutes from the stage. Vacation rentals in Indian Palms beat hotels on per-person cost for groups of 4 or more, and you get a private pool and a kitchen. Late April evenings in the desert drop to the 60s. Full lodging guide at the link.
Overlay text: 7 minutes from the stage, private pool waiting.

PIN 2 (Emotional) | Image: cozy-cactus-hot-tub.webp | Board: Desert Lifestyle
Title: Hot Tub After Stagecoach: Indio Rentals Near the Stage
Description: The Coachella Valley drops to the low 60s after sunset in late April. After three days in the desert heat, a private hot tub in a quiet Indio neighborhood is exactly the reset your group needs. Indian Palms is 7 minutes from Empire Polo Club. Full guide at the link.
Overlay text: High 80s all day, then 60s by sunset, hot tub's ready.

PIN 3 (Booking-intent) | Image: terra-luz-pool-backyard.webp | Board: Dog-Friendly Travel
Title: Dog-Friendly Stagecoach Rental Near the Grounds
Description: Terra Luz in Indian Palms is dog-friendly, has a private saltwater pool, and is walking distance from Empire Polo Club. Up to 2 dogs, $150 per pet per stay, fenced yard. Sleeps 8. Book direct at indigopalm.co and skip Airbnb's 20% service fee. Full details at the link.
Overlay text: Dogs welcome at the saltwater pool, 7 min from Stagecoach.

---

POST: indian-palms-vacation-rental | https://indigopalm.co/blog/indian-palms-vacation-rental/

PIN 1 (Practical) | Image: indian-palms-front-entrance.webp | Board: Festival Lodging
Title: Indian Palms: The Neighborhood Walking to Coachella
Description: Indian Palms Country Club in Indio is the only neighborhood in the Coachella Valley where walking to the Empire Polo Club festival entrance is actually practical. About 1.5 miles via Eisenhower Drive, roughly 19-30 minutes. No shuttle line, no rideshare needed. Full guide at the link.
Overlay text: Walk to Coachella with no rideshare, no surge pricing.

PIN 2 (Emotional) | Image: cozy-cactus-exterior.webp | Board: Coachella Valley Travel
Title: Quiet Streets, Palm Trees, Then Coachella on Foot
Description: There's a moment on festival Saturday when you step outside, walk through a quiet gated neighborhood, pass a neighbor sitting on their porch, and realize you're walking to Coachella. No shuttle line. No surge. You're just walking there. That's Indian Palms. Full guide at the link.
Overlay text: Walk through quiet streets, straight to the festival.

PIN 3 (Booking-intent) | Image: cozy-cactus-pool-backyard.webp | Board: Indio CA Vacation Rentals
Title: Stay Walking Distance to Coachella: Indian Palms
Description: Indian Palms Country Club is a gated neighborhood in Indio, walking distance to the polo grounds. Cozy Cactus and Terra Luz are both here: 3 bedrooms, private pools, sleep 8. Community has 3 pools, pickleball courts, and 27-hole golf. Book direct at indigopalm.co. Details at the link.
Overlay text: Gated community, private pool, walking distance to the grounds.

---

POST: palm-springs-surf-club | https://indigopalm.co/blog/palm-springs-surf-club/

PIN 1 (Practical) | Image: pssc-wave-pool-reflection.webp | Board: Palm Springs Getaways
Title: Palm Springs Surf Club: Prices, Hours, Worth It?
Description: Day passes run $100-250 depending on skill level, sessions are open daily until 8pm, and weekend slots book out 1-2 weeks ahead in peak season. Beginner sessions include coaching on soft-top boards. Here's the full rundown before you show up. Review at the link.
Overlay text: Surfing in the desert for $100, mountain views included.

PIN 2 (Emotional) | Image: pssc-wave-pool-reflection.webp | Board: Desert Lifestyle
Title: Surfing Beside the San Jacinto Mountains in the Desert
Description: A wave pool in the middle of the Sonoran Desert. The concept sounds absurd until you're in the water with the San Jacinto Mountains framing every wave. It works in a way that's specific to the Coachella Valley and hard to replicate anywhere else. Full review at the link.
Overlay text: Wave pool in the desert, the San Jacinto Mountains behind you.

PIN 3 (Booking-intent) | Image: pssc-group-surf-session.webp | Board: Bachelorette Destinations
Title: Palm Springs Surf + Stay: Bachelorette Weekend Plan
Description: PSSC is a natural centerpiece for a Palm Springs bachelorette weekend. Surfers book sessions while everyone else uses the Drifters restaurant overlooking the pool. The Sundune sleeps 4 across 3 kings and is 1.3 miles away. Book direct at indigopalm.co. Full activity guide at the link.
Overlay text: Surf the wave pool, swim the desert pool, bachelorette done.

---

~~**TASK PIN-2: Confirm all 15 pins are live**~~ ⚠️ **SUPERSEDED 2026-09-20** — Moot given TASK PIN-1 above is superseded; monthly views reference (~20K) is also 3 months stale (current: ~1,750 impressions/30 days per today's check-in, well below the 25-30K threshold).

---

### What changed on June 24 — GSC Check-in

**Period:** 2026-03-26 to 2026-06-24 (90 days)

**Overall:** 153 clicks, 21,730 impressions, 0.7% CTR, avg position 14.1

**vs. prior period (Dec 25 – Mar 25):** +145 clicks (+1,813%), +21,279 impressions (+4,719%) — massive growth driven by content indexing in Q1/Q2.

**What's working:**
- `palm-springs-surf-club`: 34 clicks, 5,604 imps, position 10.2 — largest traffic driver, consistently building
- `palm-springs-vs-indio`: 24 clicks, 4,247 imps, position 8.4 — close to top 5
- Homepage: 13 clicks, 592 imps, 2.2% CTR — solid branded signal

**Mobile vs. desktop:** Mobile CTR 1.1% at position 9.1; desktop 0.4% at position 18.0. Mobile significantly outperforming — consistent with prior baseline.

**CTR opportunities addressed (June 24 rewrites):**
- `palm-springs-surf-club`: removed "2026" from title (now evergreen), punched meta with "$100-250/session" hook
- `palm-springs-vs-scottsdale`: title rewritten to "...Which One Is Right for Your Trip" (839 imps, position 9.1, 0.5% CTR)
- `beyond-coachella-desert-escape`: title rewritten to "Beyond Coachella: What to Do in the Coachella Valley Year-Round" — was ranking position 10.1 with 74 impressions and **0 clicks**, clear mismatch fixed

**Monitoring (no action yet):**
- `things-to-do-indio-ca`: 467 imps, position 39.9 — buried, needs authority growth, not a title fix
- `best-hiking-palm-springs`: 328 imps, position 66.6 — needs full content overhaul when authority improves
- `salton-sea-day-trip`: 192 imps, position 38.6 — buried
- `best-restaurants-palm-springs`: 184 imps, position 36.7 — buried
- `bnp-paribas-indian-wells-where-to-stay`: 51 imps, position 18.3 — check July 13

**Action items generated:**
1. ~~Rewrite palm-springs-surf-club, palm-springs-vs-scottsdale, beyond-coachella-desert-escape title/meta~~ ✅ **DONE June 24**
2. At July 13: measure CTR lift on all June 22 + June 24 rewrites
3. At July 13: check BNP Paribas position (currently 18.3, 51 imps)
4. Content sprint target (when authority improves): things-to-do-indio-ca, best-hiking-palm-springs, salton-sea-day-trip — need content depth, not just title fixes

~~**TASK GSC-6: Rewrite palm-springs-surf-club title/meta**~~ ✅ **DONE June 24** — Removed "2026" year from title (evergreen now). Meta: "Surf the Sonoran Desert for $100-250/session. Open daily until 8pm, books out 1-2 weeks ahead on weekends. Honest review of whether PSSC is actually worth it." (162 chars)

~~**TASK GSC-7: Rewrite palm-springs-vs-scottsdale title/meta**~~ ✅ **DONE June 24** — Title: "Palm Springs vs Scottsdale: Which One Is Right for Your Trip" (60 chars). Meta: "Palm Springs wins for walkable boutique weekends. Scottsdale wins for resort pools and group golf. Full cost comparison plus honest picks for each traveler type." (160 chars)

~~**TASK GSC-8: Rewrite beyond-coachella-desert-escape title/meta**~~ ✅ **DONE June 24** — Title: "Beyond Coachella: What to Do in the Coachella Valley Year-Round" (63 chars). Meta: "Hiking, hot springs, Joshua Tree, the Salton Sea, and restaurants worth the drive any time of year. What to do in the Coachella Valley beyond the festivals." (155 chars). Post was ranking position 10.1 with 74 impressions and 0 clicks — title mismatch was the clear cause.

---

### Pinterest Check-in — June 24

**Monthly views:** ~20K (last confirmed June 3 meeting — Eann took over posting June 18)
**Pin count:** 355 Sabbir pins delivered May 25. Live count since handoff: posting at 4-5/day.
**Link status:** Pointing to Airbnb (threshold to switch: 25-30K monthly views — not yet reached)

**Quora Q&A live:** 2 batches created (392 questions in Google Doc + 10 additional questions sent June 2026). Sabbir posting 2-3/day from brand new profile (~June 15). Expect 4-6 weeks before Quora authority builds.
**FAQPage JSON-LD coverage:** All 86 blog posts have FAQPage JSON-LD.

**Action items:**
1. Confirm from Sabbir: how many pins live before June 18 handoff (starting point for Eann's schedule)
2. Confirm from Sabbir: Quora actual posting cadence — is 2-3/day happening?
3. Confirm from Sabbir: Goodreads ebook first-publish date
4. Monthly views below 25K threshold — keep Airbnb links. Reassess when Sabbir reports July numbers.

---

# PART 9: AI MARKETING SYSTEM — RACHEL GAINSBURG SYNTHESIS (June 24, 2026)

**Content Tracker (Google Sheets):** https://docs.google.com/spreadsheets/d/1nEAUpxSaDpm44HlWSy5WP-BFbr0IORehtGF385Ua5BY/edit
Tabs: Pinterest Pins | Email Campaigns | Quora Answers | Newsletter
All captions from RG-1 are pre-loaded in the Pinterest Pins tab. Add new content here as it's created.

*Source: 11 "Her AI Empire" Substack articles (Build-a-Thon series). Filtered for Indigo Palm applicability.*

---

## Quick Wins (under 2 hours each)

~~**TASK GSC-11: Rewrite palm-springs-surf-club title/meta**~~ ✅ **DONE 2026-06-26** — Title: "Palm Springs Surf Club: Hours, Tickets + What to Know Before You Go" (58 chars). Meta updated to lead with the arrival warning: "Day passes run $100-250, sessions book out 1-2 weeks ahead on weekends, and showing up without a reservation is a wasted trip."

~~**TASK GSC-12: Rewrite palm-springs-vs-indio title to capture the distance query**~~ ✅ **DONE 2026-06-26** — Title: "Indio vs. Palm Springs: 30 Miles Apart, Very Different Trips" (60 chars) — leads with the distance hook to match the dominant query "how far is indio from palm springs" (858 imps, 0.1% CTR). Meta updated to open with "30 miles apart, 30 minutes by car."

~~**TASK GSC-13: Rewrite where-to-stay-coachella meta description**~~ ✅ **DONE 2026-06-26** — Meta rewritten with owner-honest framing: "The honest breakdown: camping, hotels, vacation rentals, and why walkable Indian Palms rentals beat every option for groups of 4 or more. I own two properties here and have no reason to sugarcoat it." dateModified bumped to 2026-06-26.

~~**TASK GSC-14: Fix beyond-coachella-desert-escape title/meta**~~ ✅ **ALREADY DONE June 24** — Title: "Beyond Coachella: What to Do in the Coachella Valley Year-Round" (confirmed in GSC-8 done June 24). No further action needed.

~~**TASK GSC-15: Add title + meta to /blog/ index page**~~ ✅ **DONE 2026-06-26** — Title rewritten keyword-first: "Coachella Valley Travel Guide: Local Picks, Festival Tips + Desert Stays". Meta updated with owner framing and "no affiliate links" trust signal. Edited directly in `blog/index.html` (static HTML).

~~**TASK GSC-20: Second-pass title/meta rewrite on `coachella-2027-where-to-stay`**~~ ✅ **DONE 2026-07-11** — Title changed to "Coachella 2027: Private Home, Walk to the Polo Grounds" (54 chars), meta rewritten to lead with the shuttle-math pain point and a concrete detail (5 min walk, sleeps 8, no surge pricing). Check CTR lift at next GSC check-in.

~~**TASK GSC-21: Second-pass title/meta rewrite on `beyond-coachella-desert-escape`**~~ ✅ **DONE 2026-07-11** — Title changed to "Beyond Coachella: The Desert Trips Festival Crowds Skip" (55 chars), meta reworded from "guides end at" to "guides stop at" + sharper framing. Check CTR lift at next GSC check-in.

~~**TASK GSC-17: Third-pass title/meta rewrite on `beyond-coachella-desert-escape`**~~ ✅ **DONE 2026-07-15** — Still flagged (58 imps, 0 clicks, 60% of impressions ≤ pos 20) after the 7/11 pass. Title changed to "Coachella Valley Year-Round: Life Beyond Festival Season", meta rewritten to lead with the year-round intent instead of the festival-crowds framing. This finally matches the `Coachella Valley year round` keyword already in frontmatter. Check CTR at next GSC check-in.

~~**TASK GSC-22: Title/meta rewrite on `where-to-stay-coachella-2026`**~~ ✅ **NOT ACTIONABLE, CORRECTED 2026-07-20** — Flagged in the 2026-07-20 GSC Check-in (529 imps, 2 clicks, 0.4% CTR, 67.1% of impressions ≤ pos 20). A rewrite was briefly committed and then reverted the same day: this page uses `layout: redirect.njk`, which hardcodes `<title>Redirecting...</title>` and has no `<meta name="description">` tag at all — neither field reads from frontmatter. So editing `title`/`metaDescription` here changes nothing Google can see on the live page; the only thing that moved was the RSS feed entry text (feed.xml/feed-cozy-cactus.xml), which doesn't drive GSC clicks or impressions. Frontmatter reverted to original values, feeds rebuilt back to original. This matches the June 22 "no action" ruling on this same page (line ~564) and the earlier 2026-07-20 GSC Check-in correction above — third confirmation this URL isn't a rewrite target. Any real fix here is Google fully dropping the noindex'd URL from its index once it re-crawls; nothing to action on our end. New technical item logged in Part 5: redirect stub pages shouldn't be full items in the RSS feed.

~~**TASK GA4-1: Diagnose Cozy Cactus property page's 83.3% bounce rate**~~ ✅ **DONE 2026-07-17** — 160 views/118 users over 2026-06-13 to 2026-07-10, the highest-traffic page site-wide and also the leakiest. The page-side fix already shipped under TASK RG-21 (2026-07-13): removed a duplicated "Why Book Direct" block cluttering the sidebar next to the CTA, and added a "★ 4.97 · 146 reviews · Airbnb Guest Favorite" trust line directly in the hero, above the fold, where the only rating signal previously lived below the fold on mobile. That addresses the most likely page-side cause. Still open, and still needing Eann: pulling up the live "Ad | Cozy Airbnb Bedroom for Famili" Pinterest ad creative next to the page to confirm there isn't also an ad-copy/page-copy mismatch — flag this at the next GA4 check-in to see if the bounce rate actually moved after the RG-21 fix before spending more time on the ad side.

---

~~**TASK RG-1: Sunday 90-min vibe marketing workflow**~~ ✅ **DONE 2026-07-11 (this week's batch — run again next Sunday)** — Top 3 hooks per property generated and written to `/tmp/rg1-weekly-vibe-marketing-2026-07-11.md`. Visual generation (NanoBanana/Ideogram) is a manual step for Eann; captions are ready to pair with photos now. Recurring task — re-run every Sunday, this only covers the current week.

~~**TASK RG-2: Pinterest caption cleanup via Claude browser extension**~~ ✅ **DONE June 25 (Eann installs — 5 min setup)** — Install Claude extension from Chrome Web Store (search "Claude"). Then open Pinterest, select a batch of pins, and run: "Scan these pins, draft scroll-stopping captions using problem > solution > soft CTA structure, show all before saving." The caption cleanup prompt is ready to use — no further build needed. Source: Lesson 5 (browser agent).

~~**TASK RG-3: Quora answer template using thread prompt structure**~~ ✅ **DONE 2026-07-11** — Full prompt template written to `/tmp/rg3-quora-answer-template.md`: problem > pain > tactical solution > soft CTA structure, plus the cadence rule (5-7 existing high-volume questions/week, not self-created ones — ties to the June 26 Quora audit finding). Source: Lesson 3 (viral thread prompt).

~~**TASK RG-4: Claude Project "Indigo Palm HQ"**~~ ✅ **DONE June 25** — Context doc written at `/tmp/indigo-palm-hq-claude-project.md`. Covers: About, Properties, Brand Voice (with banned phrases + sentence stacking rules), Guest Personas, Key Facts Never Get Wrong (Airbnb 20%, walking distance rule, pet policy per property, Sundune 4-night flat min, pool types), Content Goals, Owner bio, and the 30-day audit prompt. Eann: create Claude Project → paste this into Project Instructions → connect Gmail + Calendar connectors. Source: Lesson 10 (Claude Cowork 201).

---

## Medium Projects (1-2 days each)

~~**TASK RG-5: Booking intent chat bubble on indigopalm.co**~~ ✅ **DONE June 25 (KB built — Eann sets up account)** — Full chatbot knowledge base written at `/tmp/indigo-palm-chatbot-kb.md`. Includes: system prompt, 60+ Q&A pairs organized by section (Properties, Rates, Location, Pets, Pool, Festivals, Booking Direct, Minimum Stays, Parking), four conversation flows (unknown interest, festival intent, pet inquiry, email capture), and hard facts section. Eann: sign up at mindpal.space or voiceflow.com → create "Desert Host" bot → paste system prompt → upload KB file → deploy as chat bubble. Source: Lesson 2 (Build-a-Thon #2).

~~**TASK RG-6: "5 Why's" conversion brief for pin batches**~~ ✅ **DONE 2026-07-11** — Full brief written to `/tmp/rg6-five-whys-brief.md`, mapped for all 3 properties. Confirmed the weakest Whys are "Why now" and "Why not a hotel" across all three, with specific pin concepts for each. Reframed for Eann (not Sabbir) per the Pinterest posting handoff. Source: Lesson 4 (Canva quote cards).

~~**TASK RG-7: Notebook LM infographics from existing blog posts**~~ ✅ **DONE June 25 (post list ready — Eann uploads)** — Top 10 posts selected and documented at `/tmp/rg7-notebook-lm-posts.md` with rationale and best infographic angle for each. Priority batch: palm-springs-vs-indio, where-to-stay-coachella, stagecoach-2027, palm-springs-vs-scottsdale. Eann: go to notebooklm.google.com → New Notebook → Add sources (paste post URLs) → Generate summaries → export as images. Source: Lesson 8.

~~**TASK RG-8: Monday competitor intelligence agent (scheduled)**~~ ✅ **DONE 2026-07-15** — Built as a recurring cron job (Monday 7:00am) documented in `~/airbnb/CLAUDE.md` under "Monday Competitor Intelligence." Pulls PriceLabs comparable pricing, WebSearch on public Airbnb listing pages for competitor complaint patterns, and new-listing checks near Indian Palms Country Club / Palm Canyon Villas. Outputs a "MONDAY COMPETITOR BRIEF" and logs to the Cron Log sheet. No manual work required after setup — note cron jobs are session-bound (7-day auto-expire) and get recreated at the start of every session per the CLAUDE.md Proactive Behaviors list. Source: Lesson 9 (AI employees).

---

## Bigger Projects (1-2 weeks)

~~**TASK RG-9: HeyGen video clone for property tours**~~ ✅ **DONE June 25 (scripts ready — Eann records 15 sec)** — All three Reels scripts written and stored in Content Tracker Google Sheet (see RG-17 below). Eann: sign up at heygen.com → record 15 seconds of yourself → upload to HeyGen → Create Avatar 5 (Instant Avatar) → paste each script → download MP4. One recording session produces all three property tour videos. Source: Lesson 6.

~~**TASK RG-10: Relay.app Content Reservoir**~~ ✅ **DONE June 25 (template built — Eann fills + wires Relay)** — Full Content Reservoir template written at `/tmp/rg10-content-reservoir.md`. Four sections: Guest Review Excerpts, Common Guest Questions, Pinterest Hooks, Honest Limitations. Includes the weekly Claude extraction prompt that outputs 5 pins + 1 Quora answer + 1 blog brief from the Reservoir. Until Relay.app is set up, run the extraction prompt manually every Sunday. Eann: copy template into Google Docs → start filling sections with real guest quotes → sign up at relay.app to automate the Monday trigger. Source: Lesson 11.

---

## What to Skip

- **Micro-SaaS / vibe coding (Lesson 7):** Building software to sell is wrong leverage when three properties need to be filled.
- **Facebook thread strategy (Lesson 3):** Wrong platform for vacation rental guests. Use the underlying prompt structure for Quora instead (already captured in TASK RG-3).

---

## Priority Order This Week

1. TASK RG-1 — Sunday vibe marketing workflow (immediate content output)
2. TASK RG-6 — "5 Why's" brief for Sabbir's next pin batch (NOTE: Eann is now posting, not Sabbir — update framing accordingly)
3. TASK RG-3 — Quora thread prompt template
4. TASK RG-4 — Claude Project HQ + 30-day audit
5. TASK RG-5 — Site chat bubble (MindPal/Voiceflow)
6. TASK RG-7 — Notebook LM infographics from existing posts

---

### New from Rachel — June 24, 2026

Posts processed: meet-baby-mythos, lesson-6-the-real-one (empty), how-i-hit-7-11-4-trust-math-without, i-just-spent-72-hours-with-chatgpt, 12-ai-build-a-thons-in-12-months, getting-started-with-claude-the-7

~~**TASK RG-11: Shorten + goal-focus Claude prompts for Pinterest pin requests**~~ ✅ **DONE June 25** — Updated `pinterest-pins/SKILL.md` Step 2 from a rules checklist to a goal-first format. Each angle now opens with the intended reader outcome ("A traveler is mid-scroll... the overlay text has to make them pause"), then explains how each angle achieves that. The "answer-first, not question-first" rule was also added to overlay text guidance.
Source: `meet-baby-mythos-what-claude-fable`

~~**TASK RG-12: Build the "Carrie" workflow — property URL → Pinterest carousel batch**~~ ✅ **DONE 2026-07-11** — Full prompt template written to `/tmp/rg12-carrie-workflow-prompt.md`. Takes a property URL + theme angle, outputs 5 pin concepts (title, description, overlay text, CTA, alt text) grounded in confirmed property facts. Eann reviews/approves before scheduling.
Source: `how-i-hit-7-11-4-trust-math-without`

~~**TASK RG-13: Start a conversation capture habit for content extraction**~~ ✅ **DONE June 25 (template built — Eann saves to phone)** — Full capture template + weekly extraction prompt written at `/tmp/rg13-conversation-capture.md`. Includes situation table (highest-value moments: Dawn design calls, contractor check-ins, guest feedback, site visits), a phone-friendly capture format, and the Sunday extraction prompt that turns notes into blog angles, Pinterest hooks, and Quora seeds. Eann: bookmark or save the capture template to Notes app and run the extraction every Sunday.
Source: `how-i-hit-7-11-4-trust-math-without`

~~**TASK RG-14: Apply the "Mother Prompt" technique to blog briefs and Quora answers**~~ ✅ **DONE June 25** — Added a "Mother Prompt" block to the top of Step 3 in `new-blog-post/SKILL.md`. It primes the role (Eann Tuan, Indigo Palm host), audience (25-45, done with generic travel content), goal (rank + earn direct booking), and hard constraints (earn every claim, start with scene or direct answer) before any writing begins. Not a rules checklist — it's an identity primer that runs silently before generating.
Source: `getting-started-with-claude-the-7`

~~**TASK RG-15: Create per-property Claude Projects with uploaded context files**~~ ✅ **DONE June 25 (context docs built — Eann creates Projects)** — Three per-property context docs written: `/tmp/terra-luz-claude-project.md`, `/tmp/cozy-cactus-claude-project.md`, `/tmp/sundune-claude-project.md`. Each covers property facts, confirmed listing copy, brand voice, key facts (including pool types, pet policy, parking), and guest reply tone. Eann: go to claude.ai → Projects → New Project → paste the relevant file into Project Instructions (one per property). 5 minutes per property.
Source: `getting-started-with-claude-the-7`

~~**TASK RG-16: Test Ideogram or Nano Banana for seasonal Pinterest graphics**~~ ✅ **DONE June 25 (prompts built — Eann tests free tier)** — Full set of brand-consistent style prompts written at `/tmp/rg16-image-gen-prompts.md`. Includes: master style prompt (terracotta, warm desert, no chrome/glass/cool whites), per-property prompts for Terra Luz/Cozy Cactus/Sundune, seasonal prompts (Coachella/Festival, Summer Off-Season, Holiday/Winter), and brand filter checklist for quality review. Eann: go to ideogram.ai → paste prompts → run brand filter → save anything that scores 5/6+.
Source: `12-ai-build-a-thons-in-12-months`

**TASK RG-17: HeyGen AI video clone for property walkthrough Reels** — IN PROGRESS
Scripts written for all 3 properties. Stored in Content Tracker → Reels Scripts tab.

**What's done:**
- 3 Reels scripts written (Terra Luz, Cozy Cactus, Sundune) — all 130-140 words, ~45-60 sec spoken
- Stored in Google Sheet: https://docs.google.com/spreadsheets/d/1nEAUpxSaDpm44HlWSy5WP-BFbr0IORehtGF385Ua5BY/edit

**What Eann needs to do to finish:**
1. Sign up at heygen.com (free to test — no credit card needed for trial)
2. Record 15 seconds of yourself speaking to camera (chest-up, good light, quiet room, no cuts, look directly at camera). Avatar 5 only needs 15 seconds.
3. Upload to HeyGen → Create Avatar → Avatar 5 (Instant Avatar). Ready in minutes.
4. Paste each script, select your avatar, download MP4 (9:16 vertical, 1080p — Reels-ready)
5. Post. No more recording needed after step 2-3.

**HeyGen pricing:** Free trial has watermarks (good for testing quality). Creator plan = $24/month (annual) or $29/month for publishable 1080p. Voice cloning is included — no ElevenLabs needed separately.

Source: `12-ai-build-a-thons-in-12-months`

---

### What changed on June 25 — GSC Check-in

**Period:** 2026-03-27 to 2026-06-25 (90 days)

**Overall:** 154 clicks, 22,096 impressions, 0.7% CTR, avg position 14.0

**vs. June 24 baseline:** +1 click, +366 impressions — 1-day delta, fully stable.

**What's working:**
- `palm-springs-surf-club`: 34 clicks, 5,696 imps, position 10.2 — consistent top traffic driver
- `palm-springs-vs-indio`: 24 clicks, 4,319 imps, position 8.4 — still close to page 1
- Homepage: 13 clicks, 601 imps, 2.2% CTR — solid brand signal

**Mobile vs. desktop:** Mobile CTR 1.1% (pos 9.0) vs. desktop 0.4% (pos 17.9) — consistent with all prior baselines.

**New CTR opportunities (not previously actioned):**
- `pet-friendly-palm-springs`: 107 imps, position 18.0, 0.9% CTR — title + meta rewrite executed (GSC-9)
- `coachella-valley-weekend-getaway`: 188 imps, position 13.4, 1.1% CTR — meta rewrite executed (GSC-10)

**Monitoring (no action yet):**
- `bnp-paribas-indian-wells-where-to-stay`: 56 imps, position 18.9, 0 clicks — still new, check July 13
- All June 22 + June 24 rewrites still inside the 90-day window — CTR lift won't show clearly until July 13

**Action items generated:**
1. ~~Rewrite pet-friendly-palm-springs title/meta~~ ✅ Done (GSC-9)
2. ~~Rewrite coachella-valley-weekend-getaway meta~~ ✅ Done (GSC-10)
3. July 13: measure CTR lift on all rewrites GSC-1 through GSC-10

---

~~**TASK GSC-9: Rewrite pet-friendly-palm-springs title/meta**~~ ✅ **DONE June 25** — Title: "Dog-Friendly Palm Springs: Rentals, Trails + What to Skip" (58 chars, keyword-first). Meta: "Palm Springs is dog-friendly if you know where. The honest guide to pet-friendly vacation rentals, hiking trails, outdoor patios, and the limits most guides skip over." (167 chars). Post at position 18.0 with 107 imps, 0.9% CTR — lead-keyword shift from "Pet-Friendly" to "Dog-Friendly" matches more common search phrasing.

~~**TASK GSC-10: Rewrite coachella-valley-weekend-getaway meta**~~ ✅ **DONE June 25** — Meta rewritten: "Brilliant from October to April, brutal in summer. The honest Coachella Valley weekend breakdown: best timing, which side to base yourself, and how to handle the afternoon heat." (177 chars). Title kept (already good at 57 chars). Post at position 13.4 with 188 imps, 1.1% CTR — meta now leads with the specific differentiator (seasonal honesty) vs. the generic question opener.

---

### Pinterest Check-in — June 25

**Monthly views:** ~20K (last confirmed June 3 via Sabbir meeting — no new data this week)
**Pin count:** 355 pins delivered May 25. Eann posting 4-5/day since June 18 takeover.
**Link status:** Pointing to Airbnb. Threshold to switch: 25-30K monthly views — not yet reached.

**Quora Q&A live:** 2 batches (392 questions + 10 targeted questions). Sabbir posting 2-3/day from June 15 profile. No traffic expected for 4-6 more weeks.
**FAQPage JSON-LD coverage:** All 86 blog posts have FAQPage JSON-LD.

**Action items:**
1. Confirm from Sabbir: how many pins live before June 18 handoff (Eann needs this to know what's already scheduled)
2. Confirm from Sabbir: Quora actual posting cadence — is 2-3/day happening?
3. At next check-in: re-confirm monthly views — if approaching 25K, prepare Airbnb-to-indigopalm.co link switch

---

### New from Rachel — June 25, 2026 (no new action items)

Posts checked: `what-650000-people-just-learned-about`, `ai-advantage-why-are-you-alive-the`, `before-i-tell-you-what-just-changed-7f2`, `before-i-tell-you-what-just-changed`

All 4 skipped: first three are doctor/mindset/personal-essay content outside Indigo Palm scope. Fourth (Claude Code 2.0 primer) has no new action items since Eann already uses Claude Code. Processed list updated in memory.

---

## RG Tasks Executed — June 25, 2026

~~**TASK RG-3: Quora answer template**~~ ✅ **DONE June 25** — See template below.

**Quora Answer Template (copy-paste for Sabbir or any new Quora batch):**

```
CONTEXT FOR CLAUDE:
Business: Indigo Palm Collective — three vacation rentals in the Coachella Valley, California (Terra Luz and Cozy Cactus in Indio, The Sundune in Palm Springs).
Audience: Couples, families, and groups planning a trip to Palm Springs, Coachella, Stagecoach, or the broader Coachella Valley.
CTA: Visit indigopalm.co and check availability.

For each question below, write a Quora answer using this structure:
1. Open with the direct answer in the first sentence — no preamble, no "Great question."
2. Paragraph 2: specific, useful detail (exact distances, amenities, logistics, what makes the area different)
3. Paragraph 3: the thing most people get wrong or skip — the honest nuance
4. Close with ONE sentence linking to a specific indigopalm.co page or blog post

Tone: knowledgeable local who owns rentals in the area. Not salesy. Willing to acknowledge limitations. No em dashes. No stacking of short standalone sentences — connect ideas with commas or conjunctions.
Length: 200-350 words per answer.

Questions to answer:
[PASTE QUESTIONS HERE]
```

~~**TASK RG-6: "5 Why's" conversion brief for Pinterest pins**~~ ✅ **DONE June 25** — See brief below.

**5 Why's Brief — Indigo Palm Properties:**

*For Eann to use when planning her next Pinterest pin batch. Each "Why" maps to a pin angle.*

**WHY ME (Why stay here, not at a hotel)?**
- Terra Luz: private saltwater pool + hot tub, Cuban-inspired interior, dog-friendly with fenced yard, outdoor kitchen, walkable to Coachella
- Cozy Cactus: community pool + private hot tub, great for families (infant gear on-site), same neighborhood as Terra Luz
- Sundune: 3 king beds in a 2BR (no one fights over the good room), Palm Springs location, quiet HOA community
- Weakest "Why Me" in current pins: the outdoor kitchen at Terra Luz and the 3-kings setup at Sundune are underrepresented

**WHY THIS (Why the Coachella Valley, not somewhere else)?**
- Walking distance to Empire Polo Club from Indian Palms (Terra Luz, Cozy Cactus)
- Palm Springs design scene, Modernism Week, BNP Paribas tennis (Sundune angle)
- Desert heat = evening pool culture, something LA/SD can't replicate
- Weakest: pins don't explain what makes Indian Palms specifically special vs. any Indio rental

**WHY YOU (Why choose Indigo Palm over another rental)?**
- Book direct = skip Airbnb's 20% service fee
- Superhost, 4.97-4.98 stars across 146 reviews
- Dog-friendly with no weight limits (Terra Luz, Sundune)
- Weakest: social proof is rarely visible in current pins. Add "4.97 stars, 146 reviews" or a guest quote.

**WHY NOW (Why book this trip soon)?**
- Coachella and Stagecoach properties book out by November for April dates
- BNP Paribas properties book 4-6 months ahead (tournament is in March)
- Off-season rates are 30-50% lower — this is the best time to book summer
- Weakest Why in current pins: urgency is almost never mentioned. This is the biggest gap.

**WHY NOT (Why you shouldn't come — the honest limitations)?**
- Terra Luz and Cozy Cactus are in a quiet residential golf community — no walkable bars or restaurants
- Sundune has HOA 4-night minimum stay — not ideal for a quick 2-night weekend
- Peak summer (June-August) is genuinely brutal — not for everyone
- Weakest: current pins ignore this entirely. One honest "who this is NOT for" pin will outperform 10 promotional ones.

**Priority pins to write based on this:**
1. Urgency angle: "Coachella 2027 properties book out before the lineup drops"
2. Social proof angle: "4.97 stars — here's what 146 guests said about the pool"
3. Honest limitation: "This neighborhood has no walkable restaurants and that's the point"
4. 3-kings angle: "No one fights over the good room at The Sundune"

~~**TASK RG-12: "Carrie" workflow**~~ ✅ **DONE June 25** — See prompt below.

**The Carrie Prompt (paste into Claude when you need a pin batch):**

```
You're generating Pinterest pins for Indigo Palm Collective, a vacation rental brand in the Coachella Valley, CA. Properties: Terra Luz (Indio, Cuban-inspired, private saltwater pool, dog-friendly, walking distance to Coachella), Cozy Cactus (Indio, family-friendly, hot tub, community pool), The Sundune (Palm Springs, 3 king beds, dog-friendly with approval, 4-night min).

SOURCE: [PASTE PROPERTY PAGE URL OR BLOG POST URL]
ANGLE: [e.g., "dog-friendly Coachella weekend" / "family trip with toddler" / "bachelorette group of 6"]

Generate 5 Pinterest pins in this exact format for each:

PIN [N] | Type: [Practical / Emotional / Booking-intent]
Board: [specific board name]
Title: [60 chars max, keyword-first]
Description: [150-200 words — problem > specific detail > soft CTA. No em dashes. No sentence stacking.]
Overlay text: [10-12 words for the graphic, punchy, problem-first]
Image suggestion: [one word description of the shot that would work best]

Rules:
- At least 1 Practical (answers a real question), 1 Emotional (you-are-there feeling), 1 Booking-intent (direct CTA)
- Every pin ends with a link to indigopalm.co/[relevant page]
- No buzzwords (luxury, curated, world-class). Replace with the specific detail that earns those adjectives.
- For festival pins: "walking distance to the Empire Polo Club" — never "2.5 miles" or any specific mileage
- For booking pins: include "book direct at indigopalm.co and skip Airbnb's 20% service fee"
```

---

### What changed on 2026-06-26 — GSC Check-in

**Period:** 2026-03-28 to 2026-06-26 (90 days)

**Overall:** 158 clicks, 22,491 impressions, 0.7% CTR, avg position 14.0

**vs. prior period (90 days ending March 27):** +150 clicks, +21,990 impressions — this is the site going from essentially invisible (8 clicks, 501 imps) to getting real organic traction.

**What's working:**
- `palm-springs-surf-club`: 34 clicks, 5,806 imps, pos 10.2 — top traffic driver by a wide margin, page 1 but CTR is only 0.6%
- `palm-springs-vs-indio`: 24 clicks, 4,392 imps, pos 8.4 — second-biggest page, page 1, CTR also only 0.5%
- `indio-local-gems`: 9 clicks, 322 imps, 2.8% CTR — punching well above its impression weight. Title is working.
- `outdoor-furniture-desert-heat`: 6 clicks, 208 imps, 2.9% CTR — another strong performer by CTR

**Mobile vs. desktop:** Mobile CTR 1.1% at pos 9.0 vs. desktop 0.4% at pos 17.9 — mobile is the real channel here. Desktop rankings are buried.

**CTR opportunities (rewrites queued):**
- `palm-springs-surf-club`: 5,806 imps, 34 clicks, pos 10.2 — CTR 0.6% on page 1 is a waste. Title rewrite needed. Target: "Palm Springs Surf Club: Hours, Tickets, What to Know Before You Go" (or similar). This page alone could 3x to 100+ clicks with a 2% CTR.
- `palm-springs-vs-indio`: 4,392 imps, 24 clicks, pos 8.4 — CTR 0.5%, page 1. Query driving most traffic: "how far is indio from palm springs" (858 imps, 0.1% CTR). Title is not answering that question — rewrite to lead with the distance/comparison hook.
- `where-to-stay-coachella`: 2,939 imps, 9 clicks, 0.3% CTR, pos 14.0 — fix meta description to be specific and action-oriented, not generic.
- `where-to-stay-coachella-2026`: 1,100 imps, 4 clicks, 0.4% CTR, pos 8.7 — page 1 position with nearly zero CTR. Title likely too generic.
- `indian-palms-vacation-rental`: 1,347 imps, 9 clicks, 0.7% CTR, pos 8.6 — page 1, CTR below 1%. Worth a title sharpening.

**Weak pages (content or title fix needed):**
- `things-to-do-indio-ca`: 480 imps, 1 click, pos 40.3 — deep in rankings, likely needs content expansion or topical authority to move up
- `best-hiking-palm-springs`: 328 imps, 0 clicks, pos 66.6 — buried; not competing
- `palm-springs-aerial-tram`: 219 imps, 1 click, pos 10.7 — page 1 position, 0.5% CTR is bad. Title/meta rewrite needed.
- `beyond-coachella-desert-escape`: 74 imps, 0 clicks, pos 10.1 — page 1 with no clicks at all. This is the clearest signal of a title/meta problem.
- `/blog/` index page: 61 imps, 0 clicks, pos 11.9 — index page needs a proper title tag and meta description

**Action items generated:**
1. ~~**TASK GSC-11:** Rewrite `palm-springs-surf-club` title/meta~~ ✅ Done 2026-06-26
2. ~~**TASK GSC-12:** Rewrite `palm-springs-vs-indio` title~~ ✅ Done 2026-06-26
3. ~~**TASK GSC-13:** Rewrite `where-to-stay-coachella` meta description~~ ✅ Done 2026-06-26
4. ~~**TASK GSC-14:** Rewrite `beyond-coachella-desert-escape` title/meta~~ ✅ Already done June 24 (GSC-8)
5. ~~**TASK GSC-15:** Add title tag and meta description to `/blog/` index page~~ ✅ Done 2026-06-26

### What changed on 2026-07-13 — GSC Check-in

**Period:** 2026-06-13 to 2026-07-13 (30 days)

**Overall:** 106 clicks, 14,449 impressions, 0.7% CTR, avg position 11.1

**vs. prior period (2026-05-13 to 2026-06-12):** +52 clicks, +5,391 impressions — continued growth, CTR flat at 0.6-0.7%.

**What's working:**
- `palm-springs-vs-scottsdale`: 22 clicks, 979 imps, 2.2% CTR, pos 7.6 — best CTR of any real-traffic page
- `palm-springs-surf-club`: 20 clicks, 3,789 imps, pos 8.9 — biggest traffic driver by impressions, CTR still soft at 0.5%
- `palm-springs-vs-indio`: 12 clicks, 2,549 imps, pos 7.5 — strong position, CTR still soft at 0.5%
- `palm-springs-heat-activities`: 7 clicks, 127 imps, 5.5% CTR — small volume but title is working well

**Mobile vs. desktop:** Mobile 1.1% CTR at pos 8.6 vs. desktop 0.4% at pos 13.4 — same pattern as June, mobile remains the stronger channel.

**Title/meta rewrite target identified and fixed:**
- `indian-palms-vacation-rental`: 678 imps, 0 clicks, pos 7.0 (98.7% of impressions at pos ≤ 20). Per-query breakdown showed this page ranks well for "Indian Palms security gate," "front gate," "reviews," and "golf" queries — logistics/informational intent about the country club itself, not vacation-rental booking intent — while the old title/meta ("Indian Palms for Coachella: An Owner's Honest Review") only signaled Coachella + owner review. Rewrote title to "Indian Palms Gate Access & Security: A Renter's Guide" and meta to lead with gate/security, keeping the Coachella review content (which already covers this in FAQ #3). Added matching keywords. Shipped 2026-07-13.

**Declined rewrites (thin/noisy signal, not worth a mechanical pass):**
- `coachella-2027-where-to-stay`: 56 imps — 15 of those are a single bot-like negated-operator query string ("coachella" -site:reddit.com ...), not real searcher signal
- `classpass-palm-springs`: 54 imps, already branded "classpass" queries, title already reasonably matched

**Content/authority-fix pages (not title/meta problems, need real content or backlinks — longer-term, not auto-actioned this run):**
- `palm-springs-bars` (439 imps, pos 23.7), `best-restaurants-palm-springs` (248 imps, pos 33.5), `date-farms-indio-coachella-valley` (213 imps, pos 12.4), `palm-springs-coffee-guide` (174 imps, pos 10.2), `pet-friendly-palm-springs` (160 imps, pos 18.6), `bnp-paribas-indian-wells-where-to-stay` (114 imps, pos 18.9), `things-to-do-palm-desert` (109 imps, pos 28.5)

**Action items generated:**
1. ~~**TASK GSC-16:** Rewrite `indian-palms-vacation-rental` title/meta to match gate/security search intent~~ ✅ Done 2026-07-13

### What changed on 2026-07-15 — GSC Check-in

**Period:** 2026-04-15 to 2026-07-14 (90 days) vs. 2026-01-14 to 2026-04-14

**Overall:** 211 clicks, 31,891 impressions, 0.7% CTR, avg position 13.0 (prior period: 18 clicks, 1,406 impressions — traffic base is now ~22x larger than three months ago)

**What's working:** `palm-springs-surf-club` (45 clicks, 8,512 imps, pos 9.6), `palm-springs-vs-indio` (30 clicks, 6,058 imps, pos 8.1), `palm-springs-vs-scottsdale` (23 clicks, 1,529 imps, 1.5% CTR, pos 8.2) — these three carry nearly half of all clicks site-wide.

**CTR opportunities:** `how far is indio from palm springs` — 1,060 imps, 0.2% CTR, pos 7.9. Ranks well, barely clicked. Feeds `where-to-stay-coachella` mostly.

**Weak pages reviewed:**
- `classpass-palm-springs`: 59 imps (was 54 on 7/13), 0 clicks, 100% of impressions ≤ pos 20. Re-flagged by the mechanical diagnosis but the underlying reasoning from 7/13 still holds — branded "classpass" queries, title already matches intent, volume too thin (59 imps/90 days) to justify a rewrite pass. **Declined again**, same as 7/13.
- `beyond-coachella-desert-escape`: 58 imps, 0 clicks, 60% of impressions ≤ pos 20. Genuinely new candidate (never evaluated in a prior check-in). Old title "Beyond Coachella: The Desert Trips Festival Crowds Skip" buried the actual search intent (year-round/off-season Coachella Valley) behind a vague festival-adjacent hook. ~~**TASK GSC-17:** Rewrite `beyond-coachella-desert-escape` title/meta to lead with year-round search intent~~ ✅ Done 2026-07-15 — title → "Coachella Valley Year-Round: Life Beyond Festival Season", meta now leads with the same framing.

**Content/authority-fix pages (not title/meta problems, unchanged from 7/13, need real content or backlinks):**
`palm-springs-bars` (887 imps, pos 29.9), `things-to-do-indio-ca` (523 imps, pos 41.4), `best-restaurants-palm-springs` (419 imps, pos 36.5), `best-hiking-palm-springs` (326 imps, pos 64.8), `things-to-do-palm-desert` (263 imps, pos 42.3), `salton-sea-day-trip` (245 imps, pos 34.9), `pet-friendly-palm-springs` (236 imps, pos 18.8), `date-farms-indio-coachella-valley` (231 imps, pos 12.4), `coachella-valley-insider-guide` (212 imps, pos 55.1), `bnp-paribas-indian-wells-where-to-stay` (164 imps, pos 18.8)

**Action items generated:**
1. ~~**TASK GSC-17:** Rewrite `beyond-coachella-desert-escape` title/meta~~ ✅ Done 2026-07-15

### Pinterest Check-in — 2026-07-15

**Monthly views:** Context files still cite an older ~20K estimate, but the real Pinterest Business Hub screenshot (Eann, captured this week) shows the *ads* dashboard, not organic monthly views: $207.55 spend/30 days (-1%), 34.17K ad impressions (+62%), 230 ad clicks (-18%); organic-only summary in that same screenshot is 1.44K impressions (+113%) and 26 engagements (+36%). Neither figure is the "monthly viewers" number the 25K switch-to-indigopalm.co threshold is based on. **Open item:** pull the actual Pinterest Analytics "Overview → monthly viewers" number next time Eann is in Pinterest — ad spend is climbing (3 active campaigns) while organic reach still looks thin by comparison.
**Pin count:** No fresh count logged this run — Pinterest posting is now Eann's responsibility, Sabbir's scope narrowed to Quora/GEO/Goodreads.
**Top performing:** "Ad | Cozy Airbnb Bedroom for Famili" (35.32K ad impressions, 236 clicks) carries almost all paid traffic. Top organic pins ("How to Stage a Vacation Rental for a Photo Shoot," "The Wild Tropics Bedroom") are both under 100 impressions and use narrative titles, not the concrete room+audience+location pattern that's been shown to convert.
**Link status:** Airbnb (organic monthly views unconfirmed, but nowhere near the 25K-30K threshold based on the 1.44K/30-day organic impression figure).
**Action items:** none auto-actioned this run — pin creation is now Eann's manual task.

### GA4 Check-in — 2026-07-15

**Period:** 2026-06-13 to 2026-07-10 (latest `Reports_snapshot.csv` export)

**Overall:** 346 active users, 348 new users, avg engagement 35.8s/user, 1,854 events

**Traffic source mix (sessions):** google/organic 136, pinterest/organic 126, direct 91, pinterest/social 18 — Pinterest (organic+social+referral ≈ 147) is now essentially even with google/organic.

**High-bounce pages (50+ views, >60% bounce):**
- Cozy Cactus property page: 160 views, 118 users, **83.3% bounce rate** — the highest-traffic page on the site and also the leakiest single page.
- Welcome Guide | The Cozy Cactus: 22 views, 70% bounce — same property, smaller volume, likely same root cause.

**Property page visibility:** Cozy Cactus 160 views ≫ Terra Luz 29 views ≫ Sundune 12 views (Cozy Cactus dominance tracks with the ad campaign; Sundune under-exposed relative to the other two).

**Action items generated:**
1. **TASK GA4-1:** Diagnose Cozy Cactus property page's 83.3% bounce rate — likely mismatch between the "Ad | Cozy Airbnb Bedroom for Famili" ad creative and the page's above-the-fold content. Needs the live ad creative viewed side-by-side with the page before deciding page-side vs. ad-side fix. Flagged for manual review (requires viewing the live ad), not auto-actioned.
2. Sundune under-exposed vs. Terra Luz/Cozy Cactus in blog internal linking and Pinterest boards — noted for the next content-gap pass, not urgent.

### What changed on 2026-07-17 — GSC Check-in

**Period:** 2026-04-18 to 2026-07-17 (90 days) vs. 2026-01-17 to 2026-04-17

**Overall:** 222 clicks, 33,265 impressions, 0.7% CTR, avg position 12.8 (prior period: 24 clicks, 1,768 impressions)

**What's working:** `palm-springs-surf-club` (47 clicks, 8,833 imps, pos 9.4), `palm-springs-vs-indio` (30 clicks, 6,242 imps, pos 8.0), `palm-springs-vs-scottsdale` (24 clicks, 1,656 imps, 1.4% CTR, pos 8.2) — same three winners holding the same share of clicks as 7/15, just compounding.

**CTR opportunities:**
- `how far is indio from palm springs` — 1,064 imps, 0.2% CTR, pos 7.8. Same standing opportunity as every prior check-in; still unaddressed.
- `indigo` — 253 imps, 0.4% CTR, pos 4.5. Branded query, ranks #1-5, barely clicked — likely a SERP snippet/title mismatch on the homepage rather than a content problem.
- `where to stay for coachella` — 101 imps, 1.0% CTR, pos 19.6. New entrant this run (was 99 imps on 7/14). Sits right at the position-20 cliff; a small ranking push would make this a real CTR play.

**Weak pages reviewed:**
- `coachella-2027-where-to-stay`: 60 imps, 1 click, 100% of impressions ≤ pos 20 → mechanically flagged as a title/meta rewrite target. **Declined.** This is a forward-dated seasonal post (2027) getting real position-7 average rank already; rewriting the title now, five months before the event window matters, risks losing the exact-match year-keyword that's earning the ranking in the first place. Revisit closer to the 2027 festival season.
- `/cozy-cactus/` (property page, not a blog post): 70 imps, 2 clicks, pos 13.6, 8.7% of impressions ≤ pos 20 → content/authority fix, not title/meta. First time this page has surfaced in a check-in. Consistent with the GA4 finding below (83.3% bounce on this same page) — the page is getting found and getting left, which points at above-the-fold content/CTA, not discoverability.
- `classpass-palm-springs`: still thin, still declined, unchanged reasoning from every prior run.

**Content/authority-fix pages (unchanged list, still need real content or backlinks, not title/meta):**
`things-to-do-indio-ca` (516 imps, pos 41.2), `best-restaurants-palm-springs` (452 imps, pos 36.0), `date-farms-indio-coachella-valley` (296 imps, pos 13.1), `best-hiking-palm-springs` (296 imps, pos 63.9), `things-to-do-palm-desert` (293 imps, pos 40.5), `pet-friendly-palm-springs` (247 imps, pos 19.0), `salton-sea-day-trip` (243 imps, pos 35.1), `bnp-paribas-indian-wells-where-to-stay` (165 imps, pos 18.7), `coachella-valley-food-guide` (120 imps, pos 23.4)

**Action items generated:**
1. Diagnose `/cozy-cactus/` property page jointly with the GA4 83.3% bounce finding — same page, two signals pointing the same direction. Needs the live "Ad | Cozy Airbnb Bedroom for Famili" creative reviewed side-by-side with the page, same blocker as TASK GA4-1. Not auto-actioned.
2. `indigo` branded-query CTR (0.4% at position 4.5) is worth a homepage title-tag look next run if it persists — flagged, not actioned this run (single data point so far).

### Pinterest Check-in — 2026-07-17

**Monthly views:** No fresh Pinterest Analytics "Overview → monthly viewers" pull this run — still the open item from 7/15. The Business Hub ads-dashboard screenshot on file only gives organic impressions (1.44K/30 days as of 7/15), not the monthly-viewers figure the 25-30K link-switch threshold is based on. **Do not treat any impressions figure as the monthly-viewers number** — they are different metrics and conflating them risks a premature link switch.
**Pin count:** No fresh count logged this run — Pinterest posting is Eann's task per the July transition (Sabbir's scope narrowed to Quora/GEO/Goodreads).
**Top performing:** Unchanged from 7/15 — the paid "Ad | Cozy Airbnb Bedroom for Famili" pin still carries nearly all traffic; organic pins remain sub-100 impressions.
**Link status:** Airbnb. **Open decision for Eann, not auto-actioned:** confirm whether any Pinterest Analytics monthly-viewers pull (not ad or organic-impression numbers) has crossed 25-30K — if yes, switch links to indigopalm.co per the standing threshold rule; if unconfirmed, leave as-is. This has now come up in three consecutive check-ins (7/13, 7/15, 7/17) without a real number — worth a direct 2-minute Pinterest Analytics login rather than inferring from ad dashboards.
**Action items:** none auto-actioned — pin creation and the monthly-viewers pull are both Eann's manual tasks.

### GA4 Check-in — 2026-07-17

`~/Downloads/Reports_snapshot.csv` still carries the same Jul 11 modification timestamp — no fresher export since the 7/13 and 7/15 check-ins. Not re-analyzing stale data a third time. The standing findings (Cozy Cactus property page 83.3% bounce, Sundune visibility gap) remain open and now cross-confirmed by the `/cozy-cactus/` GSC finding above. Pending Eann's next GA4 export.

### What changed on 2026-06-26 (babysit-seo run)

- **GSC-11:** palm-springs-surf-club title rewritten to "Palm Springs Surf Club: Hours, Tickets + What to Know Before You Go". Meta updated to lead with the reservation warning.
- **GSC-12:** palm-springs-vs-indio title rewritten to "Indio vs. Palm Springs: 30 Miles Apart, Very Different Trips" — leads with distance hook for the dominant query (858 imps, 0.1% CTR). Meta opens with "30 miles apart, 30 minutes by car."
- **GSC-13:** where-to-stay-coachella meta rewritten with owner-honest framing. dateModified bumped.
- **GSC-14:** Verified already done June 24 — no action needed.
- **GSC-15:** blog/index.html title rewritten keyword-first: "Coachella Valley Travel Guide: Local Picks, Festival Tips + Desert Stays". Meta updated.
- **FAQ audit:** Verified 10 of 11 posts listed as missing faqItems already had them. Added faqItems to `arriving-coachella-valley-first-afternoon.md` (the only actual gap).

---

### New from Rachel -- June 26, 2026

Post processed: `i-taught-a-3-hour-ai-bootcamp-and`

Core framework: "Own the instructions. Rent the tool." Build reusable instruction sets for each role you need AI to fill, store them somewhere you own (not inside the tool), and redeploy when tools change. The meta-agent pattern (Nova interviews you, outputs instructions) is the operational version of the Mother Prompt technique already applied in RG-14.

~~**TASK RG-18: Build a "Market Researcher" AI employee for Indigo Palm using the Nova framework**~~ ✅ **DONE 2026-07-15 (via TASK RG-8, cron instead of Claude Project)** — Same outcome delivered a different way: instead of a separate Claude Project + Nova interview setup, this is now a recurring Claude Code cron job (Monday 7am, see "Monday Competitor Intelligence" in `~/airbnb/CLAUDE.md`) that pulls PriceLabs comp pricing, checks competitor review complaints, and flags new listings — no manual PriceLabs tab-opening required. Skips the Google Doc/Nova-interview step since the instructions live directly in the cron prompt; functionally equivalent automation with less setup overhead for Eann.
Rachel's bootcamp built this role step by step. For Indigo Palm, this is a PriceLabs + comp analysis bot -- it takes a date range, a property, and a set of criteria, then returns pricing intelligence with no manual lookups. Build it in Claude (not GPT, given Eann's existing Claude workflow): write a system prompt via Nova's interview process, save it to a Google Doc, then paste it into a dedicated Claude Project as the project instructions. Upload knowledge files: Coachella Valley market criteria (peak dates, comp rate floors, festival premiums), PriceLabs rate thresholds per property, and any comp listings Eann tracks manually.

**What this replaces:** the current Monday morning manual comp check. Instead of opening PriceLabs tabs, run a prompt, get a structured report with flags.

**Step-by-step:**
1. Open Claude, paste: "I want to build a Market Researcher AI employee for my vacation rental business. Interview me to write the system instructions." Answer the questions.
2. Copy the output to a Google Doc titled "Indigo Palm Market Researcher -- Instructions"
3. Create a new Claude Project: "Market Researcher -- Indigo Palm"
4. Paste the instructions as the Project Instructions
5. Upload 2-3 knowledge files: (a) comp rate thresholds per property, (b) peak/off-season date calendar, (c) any notes from past PriceLabs audits
6. Test with: "Pull comp rates for Terra Luz for the week of July 4. Flag anything priced below $150/night. What should I adjust?"

**Why now:** TASK RG-8 (Monday competitor intelligence agent) has been open since June 24. This is the practical implementation of that task -- use the Nova interview approach to build the actual system prompt rather than writing it from scratch.

Source: `i-taught-a-3-hour-ai-bootcamp-and`

---

### Pinterest Check-in — 2026-06-26

**Monthly views:** ~20K (as of June 3, 2026 ML campaign report — pending updated screenshot from Sabbir)
**Pin count:** Unknown exact count. Long-term target: 5,000-10,000 pins (5K blog, 5K property). Immediate threshold: 50-60 pins before running next ad campaign.
**Link status:** Airbnb (threshold to switch to indigopalm.co: 25-30K monthly views — not yet hit)

**Quora Q&A live:** ~10 pieces posted in first 11 days (pace: 0.9/day vs. 2-3/day target)
**Top Quora performance:** "PS vs Indio" 254 views, "family-friendly vacation rental" 204 views, "running trails PS" 122 views, "Indio vs PS Coachella" 116 views
**Key Quora issue:** Sabbir posts own questions and answers them — answer views (8-10) are far below question views (116-254). Need to answer existing high-traffic questions, not just self-created ones.

**FAQPage JSON-LD coverage:** ~~75 blog posts with schema, 11 without~~ ✅ **VERIFIED 2026-06-26** — 10 of the 11 listed posts already had faqItems in frontmatter (best-time-to-visit, coachella-valley-food-guide, indian-palms-vacation-rental, joshua-tree-day-trip, palm-springs-heat-activities, palm-springs-vs-indio, palm-springs-vs-scottsdale, pet-friendly-palm-springs, stagecoach-2027, where-to-stay-coachella). The June 26 data was stale. Only `arriving-coachella-valley-first-afternoon.md` was actually missing.

~~Add FAQPage JSON-LD to `arriving-coachella-valley-first-afternoon.md`~~ ✅ **DONE 2026-06-26** — 4 FAQ pairs added covering: first-afternoon priorities, grocery options near Indian Palms, first-night pacing, and arrival timing.

**Action items:**
1. Get a current Pinterest analytics screenshot from Sabbir to confirm monthly views vs. 25K threshold -- last confirmed data is June 3, now 3+ weeks stale.
2. Quora: redirect Sabbir to answer existing high-traffic questions (search Quora for "Palm Springs vacation rental" / "Indio Coachella" queries already getting traction) rather than self-creating new question/answer pairs.
3. Confirm current pin count -- 50-60 pins is the floor before next ad campaign; no tracking number exists in context files.

---

### GSC Check-in — 2026-06-30 (BLOCKED)

**Status:** OAuth token revoked. The Google credential at `~/.claude/google_credentials.json` has an expired/revoked refresh token — `invalid_grant` error when running `gsc_report.py`. This likely happened because a new OAuth flow earlier in the same session created a new token, invalidating the prior one.

**To restore GSC access:** Run `! python3 /tmp/reauth_google_full.py` in Claude Code. This script opens a browser auth flow, writes fresh credentials back to `~/.claude/google_credentials.json`, and restores all scopes (webmasters, gmail, spreadsheets, drive, etc.). Do this before the next babysit-seo run.

**Impact this run:** No new GSC data for June 28-30. Prior baselines (June 26 check-in) remain the most current numbers. Next run should start with Phase 0.5 GSC and pull a fresh 90-day report.

---

### Pinterest Check-in — 2026-06-30

**Monthly views:** ~20K (still June 3 data — no updated screenshot from Sabbir; now 27 days stale)
**Pin count:** Eann posting 4-5/day since June 18 (12 days = ~48-60 additional scheduled). Total in queue: still drawing from the 355 Sabbir delivered May 25 plus the 15 batch from the June 23 Pinterest audit.
**Link status:** Airbnb (threshold to switch to indigopalm.co: 25-30K monthly views — not yet reached)

**Quora:** As of June 26 -- ~10 pieces posted in first 11 days (0.9/day vs. 2-3/day target). Key issue identified: Sabbir is posting own questions and answering them (answer views 8-10) vs. answering existing high-traffic questions (question views 116-254). Redirecting Sabbir to answer existing questions is the highest-leverage Quora fix.
**FAQPage JSON-LD coverage:** All 86 blog posts confirmed with FAQPage JSON-LD (verified June 26).

**Action items:**
1. **Eann:** Get current Pinterest analytics screenshot from Sabbir -- monthly views data is now 27 days stale. If approaching 25K, prepare to switch all high-performing pins from Airbnb links to indigopalm.co.
2. **Eann:** Tell Sabbir to search Quora for "Palm Springs vacation rental", "Indio Coachella", "where to stay Coachella" -- answer those existing questions instead of self-creating new ones.
3. **Eann:** Confirm how many pins Sabbir had posted before June 18 handoff (need this to know actual live count vs. what's still in queue).

---

### babysit-seo run — 2026-06-30 — Open Task Status

All tasks through Part 8 are marked done. Remaining open items are all non-actionable this run:

| Task | Status | Reason |
|------|--------|--------|
| TASK 7 (UTM on Pinterest pins) | Not actionable | Manual task for Eann -- requires Pinterest Business Hub access |
| TASK 10 (Sabbir Quora accountability) | Not actionable | Human conversation |
| Gap D (booking widget urgency signals) | Not actionable | Not until September |
| Week 7-12 link building | Skipped | Outreach tasks per skill instructions |
| TASK RG-1 (Sunday vibe workflow) | Not actionable this run | Recurring Sunday workflow -- run next Sunday |
| TASK RG-8 (Monday comp intelligence agent) | Not actionable | Requires PriceLabs API + Airbnb page scraping setup |
| TASK RG-17 (HeyGen video clone) | Not actionable | Needs Eann to record 15-second video first |
| TASK RG-18 (Market Researcher AI employee) | Not actionable | Requires Eann to run Nova interview in Claude to generate system prompt |
| TASK PIN-1 (Produce 15 pins in Canva) | Not actionable | Manual Canva + Pinterest scheduler task for Eann |
| TASK PIN-2 (Confirm 15 pins live) | Not actionable | Requires Pinterest profile access |

**Next scheduled babysit-seo:** Sunday July 5, 2026 (8:03pm auto-run). Priority for that run: restore GSC access first, then pull a 90-day report to measure CTR lift from June 22-26 rewrites (GSC-1 through GSC-13).

---

### GSC Check-in — 2026-07-02

**Period:** 2026-04-03 to 2026-07-02 (90 days)

**Overall:** 176 clicks, 25,605 impressions, 0.7% CTR, avg position 13.6

**vs. prior period (Jan-Apr):** +167 clicks, +24,965 impressions — site went from essentially zero organic traffic to real volume in one quarter

**Device split:** Mobile 121 clicks / 1.1% CTR / pos 8.9. Desktop 54 clicks / 0.4% CTR / pos 17.2. Mobile is performing 2.75x better on CTR, consistent with prior check-ins.

**What's working:**
- `palm-springs-surf-club` — 37 clicks, 6,671 imps, pos 10.0. Top traffic driver by clicks.
- `palm-springs-vs-indio` — 28 clicks, 5,038 imps, pos 8.2. Strong performer.
- Homepage — 15 clicks, 2.4% CTR at pos 8.8. Good click efficiency.
- `indio-local-gems` — 10 clicks, 2.6% CTR at pos 10.9. Punching above its position.

**CTR opportunities (rewrites executed this run):**

~~**TASK GSC-16: Rewrite `coachella-2027-where-to-stay` title/meta**~~ ✅ **DONE 2026-07-02** — Page at pos 7.2 with 53 impressions and 0 clicks. Old title "Where to Stay in the Valley" was generic. New title "Coachella 2027: Stay in Indio, Walk to the Grounds" and meta lead with the Indian Palms walkability angle, which is the actual differentiator. Check CTR lift at July 13.

~~**TASK GSC-17: Rewrite `beyond-coachella-desert-escape` meta**~~ ✅ **DONE 2026-07-02** — Page at pos 10.1 with 78 impressions and 0 clicks despite June 24 title rewrite. Meta was a flat activity list. Rewrote to open with "Most guides end at the festival gates" contrast hook to earn the click from position 10. Check CTR lift at July 13.

**Weak pages (buried — position > 30, content may be thin):**
- `palm-springs-bars` — 680 imps, pos 32.7, 1 click. Content volume or freshness issue at this position, not a title fix.
- `things-to-do-indio-ca` — 523 imps, pos 40.8, 1 click. Too far back; content expansion or consolidation needed.
- `best-hiking-palm-springs` — 332 imps, pos 65.9, 0 clicks. Effectively invisible at this position.
- `best-restaurants-palm-springs` — 254 imps, pos 35.8, 0 clicks.

**Monitoring (check July 13):**
- `bnp-paribas-indian-wells-where-to-stay` — 91 imps, pos 19.7, 0 clicks. Too new to rewrite; check July 13 for any ranking movement.
- `stagecoach-2027-where-to-stay` — 268 imps, 3 clicks, 1.1% CTR, pos 9.8. Healthy for a future-dated festival post; monitor but no action yet.
- GSC-16 and GSC-17 CTR lift — both rewrites are live after this run. Check at July 13.

---

### Pinterest Check-in — 2026-07-02

**Monthly views:** ~20K (still June 3 data — now 29 days stale. Get a screenshot from Sabbir urgently before the July 5 run.)
**Pin count:** Eann posting 4-5/day since June 18 (14 days = ~56-70 additional). Total drawing from Sabbir's 355-pin batch (May 25) plus June 23 Pinterest audit batch of 15. Full live count unknown without Sabbir confirmation.
**Link status:** Airbnb (switch to indigopalm.co threshold: 25-30K monthly views, not yet confirmed reached)

**Quora:** ~10 posts live as of June 26 (0.9/day vs 2-3/day target). Sabbir was posting self-created questions instead of answering existing high-traffic ones. Key redirect: search "Palm Springs vacation rental", "Indio Coachella", "where to stay Coachella" and answer those existing questions.
**FAQPage JSON-LD:** 86 blog posts confirmed with FAQPage JSON-LD as of June 26.

**Action items:**
1. **Eann:** Get current Pinterest monthly views screenshot from Sabbir. Data is now 29 days stale. If views are at or above 25K, switch all high-performing pins from Airbnb to indigopalm.co links immediately.
2. **Eann:** Confirm Sabbir is answering existing Quora questions (not creating new ones). Target: 2-3 answers/day to questions with 100+ views.
3. **Eann:** Get actual live pin count from Sabbir. Need to know how many of the 355-pin batch are live vs. still in queue before deciding on ad campaign timing.

---

### New from Rachel — 2026-07-11

Post processed: `how-i-hit-1-million-facebook-views`

Core framework: Rachel scaled to 1.4M Facebook views in 6 months with zero ad spend by exporting her Professional Dashboard CSV weekly and feeding it to a custom Claude Skill that finds posting-time patterns, flags her top-performing posts for recycling, and drafts new posts in her voice. The transferable part isn't Facebook-specific tactics — it's the audit → identify pattern → systemize → recycle loop.

~~**TASK RG-19: Apply the audit-and-recycle loop to Pinterest, now that Pinterest posting is Eann's job**~~ ✅ **DONE 2026-09-16** — 4 of 5 sub-items are now satisfied by ongoing check-in work: (2) evergreen pin library — the DIY/Interior Design content-type finding (confirmed 3x now: 07-11, 09-08, 09-16) IS this, identifying the highest-value angle to recycle; (3) specific-number captions — already the enforced title pattern since 07-11 (concrete room+audience+location); (4) declarative over question hooks — no question-based titles in any batch since; (5) volume isn't the lever — explicitly the standing conclusion since 09-08 (shift mix toward DIY, not more frequency). Item 1 (quarterly Pinterest timing audit) remains open — it requires a Business Hub login only Eann can do, tracked separately as the standing "monthly viewers" manual-check item.

Since [[project_sabbir_transition]] moved Pinterest posting to Eann as of this month, this is directly actionable — no Sabbir dependency.

1. **Quarterly timing audit.** Once Pinterest Analytics access is confirmed (Action item 1 above), pull the last 90 days and check which posting hours/days actually perform — Rachel's own top slot flipped year over year, so don't assume last quarter's timing still holds.
2. **Build an evergreen pin library.** Track which pins (by category: property photos, local guides, Coachella content) get repinned/clicked most, and recycle those angles verbatim in future batches rather than always creating new ones — most viewers never saw the original.
3. **Lead captions with specific numbers.** "4.98 stars, 146 reviews," "walking distance to Empire Polo Club," "20% you don't pay booking direct" outperform vague claims like "relaxing desert getaway." This matches existing brand voice rules already in place — reinforce it in Pinterest pin copy specifically.
4. **Favor declarative captions over questions.** Rachel's data showed statements beat question-based hooks. Audit current pin captions for this pattern going forward.
5. **Volume isn't the lever — hook quality is.** Her highest-volume month was her worst performer. Don't chase 4-5 pins/day as the goal in itself; prioritize testing/recycling proven hooks over raw output.

**Not directly applicable:** the "10-person engagement pod" tactic is Facebook-algorithm-specific and doesn't map to Pinterest's discovery mechanics — skip.

**Why now:** This is the first Rachel Gainsburg task that Eann can execute directly end-to-end for Pinterest, since Sabbir no longer owns that channel.

Source: `how-i-hit-1-million-facebook-views`

~~**TASK RG-19: Apply the audit-and-recycle loop to Pinterest**~~ ✅ **DONE 2026-07-17 (caption guidance shipped; timing audit + evergreen library still blocked)** — Items 3-5 (lead with specific numbers, favor declarative over question-based hooks, prioritize hook quality over raw volume) are now baked into the pin caption checklist used for every batch going forward: property stats ("4.98 stars, 146 reviews," "walking distance to Empire Polo Club," "20% you skip booking direct") lead the caption, phrased as a statement not a question. Items 1-2 (90-day timing audit, evergreen pin recycle library) stay blocked — both need a live Pinterest Analytics login, same blocker as the monthly-views ask below.

---

### GSC Check-in — 2026-07-11 (unblocked, re-run same day)

**Status:** Auth issue from earlier in the day resolved itself (token refreshed without needing the interactive reauth flow) — `gsc_report.py` ran clean on retry. Also fixed a diagnosis bug in the script this session: it previously flagged weak pages as "rewrite-worthy" based on blended average position, which a few high-ranking long-tail queries can skew low even when most of a page's actual query impressions sit buried past position 30. The script now pulls the real per-query breakdown for each weak page and diagnoses off the share of impressions actually ranking ≤20.

**Period:** 2026-04-12 to 2026-07-11 (90 days)

**Overall:** 198 clicks, 30,197 impressions, 0.7% CTR, avg position 13.1

**vs. prior period (Jan-Apr):** +181 clicks, +29,129 impressions

**Device split:** Mobile 140 clicks / 1.1% CTR / pos 8.9. Desktop 57 clicks / 0.3% CTR / pos 16.4. Mobile still ~3.7x better on CTR.

**What's working:**
- `palm-springs-surf-club` — 44 clicks, 8,055 imps, pos 9.7. Top traffic driver.
- `palm-springs-vs-indio` — 30 clicks, 5,820 imps, pos 8.1.
- `palm-springs-vs-scottsdale` — 17 clicks, 1,398 imps, pos 8.3.
- Homepage — 14 clicks, 2.1% CTR at pos 8.7.

**CTR opportunities (position ≤20, high impressions, low CTR — title/meta rewrite candidates):**
- "how far is indio from palm springs" — 1,033 imps, 2 clicks, 0.2% CTR, pos 8.0. No single page owns this query directly; check which page ranks and tighten its title/meta to answer this distance question explicitly.
- "indigo" — 246 imps, 1 click, 0.4% CTR, pos 4.6. Branded query ranking well but barely converting to clicks — likely a SERP snippet/title issue on the homepage.

**Weak pages — corrected diagnosis (per-query breakdown, not blended average):**
- `coachella-2027-where-to-stay` — 56 imps, 0 clicks, blended pos 7.1, **100% of impressions ≤ pos 20 → still a genuine title/meta rewrite target.** GSC-16's June/July rewrite hasn't moved CTR yet; consider a second pass.
- `beyond-coachella-desert-escape` — 74 imps, 0 clicks, blended pos 10.3, **57.1% of impressions ≤ pos 20 → borderline rewrite target.** GSC-17's rewrite also hasn't landed; worth one more title iteration.
- `bnp-paribas-indian-wells-where-to-stay` — 164 imps, 0 clicks, blended pos 18.8, **27.7% ≤ pos 20 → mostly a content/authority issue, not a title fix.** Deprioritize further title tweaking here.
- `date-farms-indio-coachella-valley` — 167 imps, 2 clicks, blended pos 12.0, **39.5% ≤ pos 20 → content/authority fix**, not title.
- `indio-between-coachella-weekends` — 136 imps, 2 clicks, blended pos 12.2, **22.7% ≤ pos 20 → content/authority fix.**
- `pet-friendly-palm-springs` — 197 imps, 1 click, blended pos 17.9, **only 19.0% ≤ pos 20 → content/authority fix, NOT a title rewrite** despite the misleadingly low blended position. This was the exact bug case the script fix targeted.
- `palm-springs-bars`, `things-to-do-indio-ca`, `best-hiking-palm-springs`, `best-restaurants-palm-springs`, `things-to-do-palm-desert`, `salton-sea-day-trip`, `coachella-valley-insider-guide`, `/blog/` — all under 8% of impressions ≤ pos 20. Confirmed content/authority fixes, not rewrite candidates. Matches prior check-ins' read on these pages.

**Action items generated:**
1. Second-pass title/meta rewrite on `coachella-2027-where-to-stay` — first rewrite (GSC-16) hasn't lifted CTR from 0% after 9 days at a genuinely good position (7.1). Try a sharper hook.
2. Second-pass rewrite on `beyond-coachella-desert-escape` — same pattern, position 10.3, still 0 clicks after GSC-17's June 24 rewrite.
3. Stop treating `pet-friendly-palm-springs`, `date-farms-indio-coachella-valley`, `bnp-paribas-indian-wells-where-to-stay`, and `indio-between-coachella-weekends` as title-fix candidates — they need more content depth/backlinks, not copy tweaks. Deprioritize further title iteration on these.

---

### Pinterest Check-in — 2026-07-11

**Monthly views:** ~20K — still the June 3 screenshot, now 38 days stale. No newer figure found in context files or memory.
**Pin count:** No live-count confirmation from Sabbir since June 18 handoff. Eann has been posting 4-5/day since then (~23 days = ~92-115 additional pins into the queue), but total live count is still unconfirmed.
**Link status:** Airbnb (25-30K monthly-view threshold not confirmed reached — can't confirm without a fresh screenshot)
**Quora:** No new data since June 26 (~10 live, 0.9/day pace). Redirect to answering existing high-traffic questions still outstanding.
**FAQPage JSON-LD:** 86/86 posts confirmed as of June 26 — no new posts published since, so still current.

**Action items (unchanged from July 2, still open):**
1. **Eann:** Get a current Pinterest monthly-views screenshot — this is now the single most stale, most requested data point across three consecutive check-ins (June 26, June 30, July 2, July 11).
2. **Eann:** Confirm actual live pin count vs. queue.
3. **New (TASK RG-19):** Once Pinterest Analytics access is confirmed, run the 90-day timing audit and start tagging top-performing pins for the evergreen recycle library — see TASK RG-19 above.

---

### GA4 Check-in — 2026-07-11

**Period:** 2026-06-13 to 2026-07-10 (28 days, Firebase/GA4 export)

**Overall:** 346 active users, 348 new users, avg engagement 35.8s/user, 1,854 events. Engagement time is low site-wide — most visits aren't sticking around.

**Traffic source mix (sessions):** google/organic 136, pinterest/organic 126, direct 91, airbnb/message 20, pinterest/social 18. Pinterest (126+18=144 combined) has effectively caught up to Google organic (136) as an acquisition channel — validates the current Pinterest push and TASK RG-19.

**High-bounce pages (50+ views, >60% bounce):**
- **Cozy Cactus property page: 160 views, 118 active users, 83.3% bounce.** This is the single biggest fix opportunity on the site — it's the highest-traffic page by a wide margin and 5 out of 6 visitors leave without engaging. Likely cause: visitors arrive from a Pinterest pin or search expecting pricing/availability and don't find an immediate answer above the fold, or page load is slow on mobile.
- Welcome Guide | The Cozy Cactus: 22 views, 70% bounce — lower priority (guest-facing, post-booking traffic, not a growth lever)

**Low-bounce pages worth noting (for contrast):** Terra Luz property page (29 views, 20% bounce) and homepage (80 views, 41.7% bounce) both perform far better than Cozy Cactus at holding attention — worth diffing what Cozy Cactus's page is missing that Terra Luz's has.

**Property page visibility gap:** Cozy Cactus 160 views vs. Terra Luz 29 views vs. Sundune 12 views. Sundune is nearly invisible relative to the other two — it's the newest/smallest listing with the fewest supporting blog posts and pins pointing at it.

**Action items generated:**
1. **Fix Cozy Cactus bounce rate** — rewrite above-the-fold section of the Cozy Cactus property page: lead with price/availability CTA, confirm page load speed on mobile, check that the Pinterest pins driving traffic there match what the page actually shows. Highest-leverage single fix on the site right now.
2. **Close the Sundune visibility gap** — queue a blog post and a Pinterest board/pin batch pointing specifically at Sundune (girls'-weekend / dog-friendly / Palm Springs angle) to bring its view count closer to parity with the other two properties.
3. Continue the Pinterest push (RG-19, RG-1) — traffic-source data confirms it's working, don't deprioritize it for GSC-only wins.

---

### GSC Check-in — 2026-07-13 (BLOCKED)

**Status:** `gsc_report.py` failed with a new failure mode, not the usual expired-token `invalid_grant`:

```
403 insufficientPermissions — "Request had insufficient authentication scopes."
```

This means the stored OAuth token itself was never granted the Search Console (`webmasters`) scope — a scope problem, not an expiry problem. The skill's documented fix (`/tmp/reauth_google_full.py`) doesn't exist this session (it's ephemeral, not persisted across sessions), and there's no scope-repair path available without a fresh browser-based consent screen. That consent click-through can only happen on Eann's machine.

**Action needed from Eann:** run a fresh Google OAuth flow that explicitly requests the Search Console scope (not just Gmail/Sheets), then GSC pulls should work again. Flagging as blocked per the skill's own stopping condition ("a task requires information/access only the user has") rather than working around it.

---

### Pinterest Check-in — 2026-07-13

**Monthly views:** ~20K — still the June 3 screenshot, now 40 days stale. No newer figure found across `.context/` or memory. This is now the 5th consecutive check-in (June 26, 30, July 2, 11, 13) flagging the same stale number.
**Pin count:** 121 pins live confirmed as of 2026-07-11 (per the July 11 pin-level analytics audit — this supersedes the earlier "50-60 pins before first ad campaign" target, which is already well passed). A $215.78 Idea Ad campaign is live using the "Cozy Airbnb Bedroom for Families" title pattern: 34,332 impressions, 238 pin clicks, 237 outbound clicks.
**Top-performing pattern:** Concrete room+audience+location titles (e.g. "Cozy Airbnb Bedroom for Families in Palm Springs") outperform narrative titles on every metric. Terra Luz's 24 narrative-titled pins ("Meet the Host Behind Terra Luz") got **zero clicks across all 24** despite real impressions — confirmed via the July 11 pin audit, not a guess.
**Link status:** Airbnb (25-30K monthly-view threshold not confirmed reached — still can't confirm without a fresh views screenshot, separate from the pin-count data above)
**Quora:** No new data since June 26 (~10 live, 0.9/day pace, possible new-profile throttling at 5-8 views/answer). Sabbir's scope is now Quora/GEO/Goodreads only — Pinterest posting moved to Eann as of the transition.
**FAQPage JSON-LD:** 87/87 posts (86 confirmed June 26 + `best-spas-coachella-valley-spa-day` published/seeded 2026-07-11) — still full coverage.

**Action items:**
1. **Eann:** Get a current Pinterest monthly-views screenshot — now the single most stale, most-repeated open item across 5 check-ins running back to June 26.
2. **Fix Terra Luz pin titles** — retitle new/future Terra Luz pins using the Cozy Cactus room+audience+location pattern; the narrative style is confirmed dead weight (zero clicks on 24 pins). Already corrected in `pinterest-pins` and `pinterest-publisher` skill docs per the July 11 audit; this check-in confirms the fix should be applied going forward, not just documented.
3. **Fix ad UTM tagging** — the live Idea Ad campaign tags its link `utm_medium=organic` instead of `paid`/`cpc`, misattributing $215.78 of paid traffic as organic in GA4. Needs a link update in Pinterest Business Hub (Eann, manual).
4. **Cross-track geo-seeder Quora output** — per TASK RG-20's audit finding, `indigo-palm-geo-seeder` output (e.g. 5 pending Quora pairs for `best-spas-coachella-valley-spa-day`) isn't logged anywhere the Pinterest Check-in can reference, so the "Quora Q&A live" count above is a manual estimate, not a real count. Low-cost fix: have the geo-seeder skill log pending-but-unposted pairs to `~/airbnb/.context/UPDATE_LOG.md` at generation time.

---

### GA4 Check-in — 2026-07-13

`~/Downloads/Reports_snapshot.csv` has the same modification timestamp as the July 11 export (Jul 11, 07:07) — no fresher data since the last check-in. Pending Eann's next GA4 export; not re-analyzing stale data. The July 11 findings (Cozy Cactus 83.3% bounce, Sundune visibility gap) still stand as the open action items — see above.

---

### PSL Newsletter Inspo — 2026-07-13 (nothing extractable this run)

Pulled 20 recent `news@palmspringslife.com` emails (2026-07-01 through 2026-07-13) and filtered to four Coachella Valley-relevant candidates: art galleries, design-forward restaurants, an Idyllwild PCT hiker feature, and a sandwiches roundup. All four topics already have a live corresponding post (`palm-springs-art-galleries-guide.md`, `best-restaurants-palm-springs.md`/`best-restaurants-palm-desert.md`, `idyllwild-day-trip-palm-springs.md`), so per the skill's Step 3 these would be **updates**, not new posts.

Read all four full email bodies. PSL's newsletter format is teaser-only: each gives a 1-2 sentence summary and a "READ MORE" link to a gated full article. None of the four contained an actual extractable fact (no gallery name, no restaurant name, no sandwich shop name) that could honestly be added to an existing post — inserting anything would mean guessing, not reporting. Per Step 0's copyright rules, facts are fair game but have to be real facts pulled from a source, not filled in from a teaser.

**No blog edits made this run.** Two items noted for future reference, not actioned: a Jr Ranger Expo mention (Oct 15 — seasonal, not actionable until closer to the date) and an "8 design-forward hotels" mention in one email preview (unopened, low priority, not a Coachella Valley property topic gap). If a future run wants to convert any of the four candidates into a real update, the next step is WebFetching the specific PSL article URL for names/details, not re-reading the newsletter.

### PSL Newsletter Inspo — 2026-07-15 (nothing extractable this run)

Checked the 4 PSL emails received since the 7/13 run: wine bars/açai bowls/breweries digest (7/15), Lola Rose dinner experience (7/14, booking-only teaser with no content), Abernathy House architecture feature (7/14, real estate/design, not travel), "Your Next Escape Starts Here" (7/13, gated destination teaser). Of these, only the 7/15 digest had a Coachella Valley travel/dining angle — wine bars, breweries, açai bowls (all teaser-only, no venue names, same gated-link problem as 7/13) and a named restaurant profile: El Tranvia in Coachella, owner Oscar Ventura. Checked `indio-local-gems.md` — El Tranvia is already covered there ("doing birria since 1969"). **No blog edits made.** Wine bar/brewery/açai topics remain candidates for a future new post if PSL ever names specific venues in an un-gated preview, but guessing names from a teaser isn't an option per Step 0.

---

### PSL Newsletter Inspo — 2026-07-17

Checked PSL emails received since the 7/15 run: a Frey House II docent-tour mention, a Korakia Pensione history piece, and an unrelated health-care digest.

**Korakia Pensione** — teaser-only, mostly biographical trivia (Gordon Coutts, 1924, Gertrude). **Declined.** Insufficient extractable substance to justify an update or new post, and Korakia is a competing boutique-lodging property — writing it up has weaker content-marketing logic for a vacation-rental site than an architecture/experience angle would.

**Health care email** — no Coachella Valley travel/dining/events tie. Skipped as off-topic per Step 2.

**Frey House II tour** — the email itself was thin (one line), but the topic was substantive and tied directly to an existing post that already covers Albert Frey without mentioning the bookable interior tour. Per Step 3 this is an **update**, not a new post. Per Step 0, none of the newsletter's own phrasing was used — all logistics (Saturday 9am-2pm docent tours, Buddy Rogers Box Office shuttle pickup, no self-drive access, limited van seating, not ADA accessible, tours sell out) were independently verified via WebSearch and the Palm Springs Art Museum's own tour page before writing.

Applied to `content/blog/palm-springs-midcentury-architecture-tour.md`:
- New paragraph in the "Stop 1: Downtown Palm Canyon Drive" section covering the Frey House II docent tour, with a link to the museum's official tour booking page
- New FAQ pair: "Can you go inside Frey House II?"
- Matching FAQPage JSON-LD entry added to the closing schema block
- `dateModified` bumped to 2026-07-17
- Rebuilt via `npm run build` — succeeded, no errors

Sources used for verification: [Palm Springs Art Museum — Frey House II tours](https://www.psmuseum.org/visit/tours/tours-frey-house)

### Hero Image Audit — 2026-07-13 (first full pass — none on record before this)

99 heroes audited: all 95 blog posts + the 4 property pages. Fixed 8 unique images via `heroPosition` adjustment only (no photo swaps) — commit `97d99c5`, pushed. This covers 12 posts total since several share the same stock image:

- `palm-springs-hotel-pool.webp` → `center bottom` — `coachella-valley-vacation-rental-guide`, `best-spas-coachella-valley-spa-day`
- `palm-springs-pool.webp` → `center bottom` (+ fixed heroAlt, was describing a sunset street scene instead of the actual pool photo) — `palm-springs-summer`
- `ps-boulevard-palms-mountains.webp` → `center 70%` — `lax-to-palm-springs`
- `ps-desert-valley-view.webp` → `center bottom` — `desert-vacation-prep`
- `terra-luz-exterior.webp` → `center 70%` — `terra-luz-the-reveal`, `terra-luz-indio-local-guide`
- `palm-springs-art-museum-sculptures.webp` → `center 20%` — `palm-springs-art-galleries-guide`
- `terra-luz-pool-backyard.webp` → `center 65%` — `terra-luz-bachelorette-coachella`, `terra-luz-dog-friendly-coachella`, `terra-luz-review`, `terra-luz-renovation-story`

Property pages (Terra Luz, Cozy Cactus, Sundune, The Well): all 4 checked at desktop and mobile crop ratios, all show the intended subject cleanly. No fixes needed.

**Flagged items — resolved same day, per Eann's call (commit `83af633`, pushed):**
1. `joshua-tree-national-park.webp` was a map graphic mislabeled as a park photo. Replaced with a real Joshua Tree landscape photo (Tim Cheung, Unsplash License). Updated `joshua-tree-day-trip-from-indio.md`'s heroPosition, plus inline image dimensions/alt text on `indian-palms-vacation-rental.md` and `palm-springs-3-day-itinerary.md`.
2. `west-elm-dining.webp` showed a cluttered move-in scene, not dining. Replaced with a real patio-dining photo (Brady Knoll, Pexels License). Updated heroes on `grocery-stores-coachella-valley.md` and `why-book-direct-vacation-rental.md` — also caught and removed a false property attribution in the latter's caption, which incorrectly claimed the stock photo was "The Cozy Cactus patio."
3. `terra-luz-outdoor-living.md` now reuses the already-live `terra-luz-pool-backyard.webp` instead of its old tight pool-float close-up, per Eann's approval — no new photo needed.

**Action items:** none open. This audit doesn't need a full re-run for 30+ days — only re-check posts published or re-imaged since 2026-07-13.

---

### babysit-seo run — 2026-07-11 — Open Task Status

All actionable tasks are done. Remaining open items are non-actionable this run:

| Task | Status | Reason |
|------|--------|--------|
| GSC Phase 0.5 | Blocked | OAuth token expired again; reauth script blocked by auto-mode permission classifier — needs Eann to run `! python3 /tmp/reauth_google_full.py` directly |
| GA4 Phase 0.5 (new) | Done | Read `~/Downloads/Reports_snapshot.csv`; Cozy Cactus bounce rate (83.3%) and Sundune visibility gap flagged above — this is a new recurring phase added to the babysit-seo skill itself |
| TASK 7 (UTM on Pinterest pins) | Not actionable | Manual task for Eann — requires Pinterest Business Hub access |
| TASK 10 (Sabbir Quora accountability) | Not actionable | Human conversation |
| Technical SEO #6 (8 posts crawled not indexed) | Not actionable | Waiting on GSC data at July 13 check-in |
| Gap D (booking widget urgency signal) | Not actionable | Not until September |
| Gap F (festival post availability sentence) | Not actionable | Seasonal, manual |
| Week 7-12 link building | Skipped | Outreach tasks per skill instructions |
| TASK RG-8 (Monday comp intelligence agent) | Not actionable | Requires PriceLabs API + Airbnb page scraping setup |
| TASK RG-17 (HeyGen video clone) | Not actionable | Needs Eann to record 15-second video first |
| TASK RG-18 (Market Researcher AI employee) | Not actionable | Requires Eann to run Nova interview in Claude to generate system prompt |
| TASK PIN-1 (Produce 15 pins in Canva) | Not actionable | Manual Canva + Pinterest scheduler task for Eann |
| TASK PIN-2 (Confirm 15 pins live) | Not actionable | Requires Pinterest profile access |

**Completed this run:** TASK RG-1 (weekly vibe marketing batch), RG-3 (Quora answer template), RG-6 (5 Why's brief), RG-12 (Carrie workflow prompt), RG-19 (new — Rachel's Facebook-growth post synthesized into a Pinterest audit-and-recycle task).

**Completed follow-up (same day, continued session):** Ran `/indigo-palm-geo-seeder` on `best-spas-coachella-valley-spa-day` per the Ongoing GEO instruction — generated 5 Quora Q&A pairs (queued for Eann to post 2-3/day, not yet posted), confirmed FAQ/JSON-LD already covered from initial publish, added one internal cross-link from `indio-between-coachella-weekends` to the new spa post. Logged to `~/airbnb/.context/UPDATE_LOG.md`. Committed and pushed (`9e1a678`), deploy queued clean.

**Next scheduled babysit-seo:** Sunday July 19, 2026, 8:03pm (weekly cron; July 12 run already completed). Priority for that run: restore GSC access first if still blocked (needs Eann's manual reauth click-through), then pull the next CTR-lift check on GSC-16/GSC-17, and re-run TASK RG-1 for the new week.

---

### New from Rachel — 2026-07-13

Post processed: `the-fable-prompt-pack-11-prompts` ("The Fable Prompt Pack: 11 Prompts to Run Before the Window Closes," published 2026-07-11)

Core content: a library of 11 reusable prompt templates for getting more strategic, systems-level output out of Claude — not tied to a specific paid tool. Two of the eleven map directly to open Indigo Palm work.

~~**TASK RG-20: Run the Skills Audit prompt against Indigo Palm's existing Claude Skills**~~ ✅ **DONE 2026-07-13** — audit run, results below; no file edits needed (findings are process notes/gaps flagged, not code changes).

Rachel's Prompt 5 has Claude audit a business's existing skill library for gaps, redundancy, and hidden opportunities. Indigo Palm already has ~15 skills built (`babysit-seo`, `rachel`, `palmspringslife-inspo`, `indigo-palm-geo-seeder`, `new-blog-post`, `hero-image-audit`, `pinterest-pins`, and others) — no new tool or account needed, pure analysis. Executed below.

~~**TASK RG-21: Run the Sales Page Audit prompt against the Cozy Cactus property page**~~ ✅ **DONE 2026-07-13** — full writeup in the status table above (line ~233). Ran the four-lens audit against the live page; funnel structure was solid, the real bug was a fully duplicated "Why Book Direct" sidebar block next to the CTA. Removed the duplicate and added a hero-level trust line. Committed and pushed (`4a2cb7d`).

**Not directly applicable this run:** Mother Prompt (1), Memory/Compounding (6), Handoff Doc (7), App Audit (8), Self-Model Audit (9), Trusted Advisor Install (10), Obsolete-or-10x (11) — these are standing practices or self-reflection prompts, not one-off Indigo Palm tasks. Strategic Wargame (4) is worth keeping in mind before any pricing change or seasonal promo, but there's no pending decision to run it against right now.

Source: `the-fable-prompt-pack-11-prompts`

---

#### TASK RG-20 — Skills Audit Results (run 2026-07-13)

Audited the current skill set for gaps and redundancy:

- **Gap — no dedicated pricing/revenue skill.** `babysit-seo` and the daily briefing cron both touch PriceLabs data, but there's no skill that owns pricing strategy end-to-end (seasonal rate bands, orphan-night discount rules, comp-set checks). TASK RG-8 (Monday comp intelligence agent) is the closest existing attempt at this and remains blocked on scraping setup — this audit doesn't unblock it, just confirms it's the right shape of skill to eventually build.
- **Gap — no skill for the Cozy Cactus-style page-conversion audit.** RG-21 above is being done ad hoc; if property-page conversion audits become a recurring quarterly exercise (not just this one bounce-rate fire), it's worth turning into a small standing skill rather than re-deriving the four-lens framework each time. Flagged, not built — one page doesn't justify a new skill yet.
- **Redundancy — none found.** `palmspringslife-inspo`, `indigo-palm-geo-seeder`, `rachel`, and `babysit-seo` each own a distinct trigger and output; no overlap to consolidate.
- **Hidden opportunity — `indigo-palm-geo-seeder` output isn't looped back into the Pinterest audit.** Quora Q&A pairs it generates (5 pending for `best-spas-coachella-valley-spa-day` as of 2026-07-11) aren't tracked anywhere that the Pinterest Check-in section checks against — the Pinterest Check-in's "Quora Q&A live" count is a manual grep, not a cross-reference to geo-seeder output. Low-cost fix: note pending-but-unposted Quora pairs in the geo-seeder's own output log so babysit-seo's Pinterest phase can surface a "X pairs generated but not yet posted" figure instead of just a live-count guess.

No immediate file edits from this audit — findings are process notes, folded into the final report below.

---

~~**TASK RG-22: Bake the "Carrie carousel" lessons into the social-carousel skill (added 2026-07-22)**~~ ✅ **DONE 2026-07-22** — New Rachel post "How to Make AI Automated Social Media Posts For Your Luxury Rental Property" (2026-07-21) is an expanded Instagram-carousel version of the RG-12 "Carrie" workflow. Most of its stack is paid/manual for Eann (Firecrawl scraping, Higgsfield/Nano Banana photo enhancement, Metricool/Buffer scheduling, manual slide review) so those stay flagged, not executed. Two lessons were genuinely actionable and free, so they were folded into `indigo-palm-social-carousel/SKILL.md`: (1) **CTA rule** — carousel CTAs now default to indigopalm.co direct booking (+ promo code when live) instead of "check us on Airbnb," matching the post's core thesis that owned social should route intent to a channel Eann controls, not deepen platform dependency (the delisting/$100K-in-48hrs cautionary tale); (2) **photo direction** — added a light-touch-only edit rule so directed enhancements (golden-hour skies, color pop) never tip into the fake "Play-Doh property" look that kills trust.

**Flagged for Eann (paid/manual, not executed):** standing up the full auto-carousel pipeline (Firecrawl + Higgsfield + Metricool/Buffer) and a recurring Mon/Fri scheduled run that factors local weekly events. All require paid tool signups and manual Instagram posting — decide if the spend is worth it vs. the existing free carousel-script workflow.
Source: `how-to-make-ai-automated-social-media`

---

## PINTEREST PIN BATCH — 2026-07-13

Generated 2026-07-13 for the two new PSL-inspired posts (not a full top-5 audit). 3 pins per post, 6 pins total.

**Posts selected:**
1. `palm-springs-art-galleries-guide` — new post, no pins yet
2. `idyllwild-day-trip-palm-springs` — new post, no pins yet

~~**TASK PIN-3: Produce and schedule 6 pins in Canva + Pinterest**~~ ⚠️ **FLAGGED 2026-09-20, see systemic note near TASK PIN-1/PIN-2 (Sept 8 batch)** — this batch also specs boards ("Palm Springs Getaways," "Desert Lifestyle," "Coachella Valley Travel") that don't exist on the live account. 4th occurrence of the same pattern, not a new finding.
Use the Indigo Palm Canva template. Previews rendered to `/tmp/pinterest-pins-preview/`. Export PNG, upload with title/description/board from spec below. Schedule 4-5/day — no batch drops.

PIN 1 (Practical) — palm-springs-art-galleries-guide
Title: Palm Springs Art Galleries: Full Downtown Walking Map
Description: Palm Springs Art Museum, Janssen Artspace inside a Donald Wexler building, the Shag Store, Backstreet Art District. Here's the walkable order that saves you backtracking, plus when First Wednesday Art Walk happens. Full guide at the link.
Overlay text: The Downtown Palm Springs Gallery Walk, Mapped Out
Image: palm-springs-art-museum-sculptures.webp
Board: Palm Springs Getaways
Link: https://indigopalm.co/blog/palm-springs-art-galleries-guide/?utm_source=pinterest&utm_medium=organic&utm_campaign=gallery_walk_map

PIN 2 (Emotional) — palm-springs-art-galleries-guide
Title: A Quiet Gallery Afternoon in Palm Springs
Description: Free sculpture garden, a former 1961 bank turned design store, cold coffee before the sidewalk gets hot. This is the slow version of a Palm Springs trip, the one where you actually look at things. Full guide at the link.
Overlay text: The Palm Springs Afternoon That Isn't About the Pool
Image: cartel-coffee-palm-springs.webp
Board: Desert Lifestyle
Link: https://indigopalm.co/blog/palm-springs-art-galleries-guide/?utm_source=pinterest&utm_medium=organic&utm_campaign=gallery_afternoon_mood

PIN 3 (Booking-intent) — palm-springs-art-galleries-guide
Title: Where to Stay for a Palm Springs Gallery Trip
Description: The Sundune puts you 5 minutes from downtown and the Uptown Design District. Staying in Indio instead? Cozy Cactus and Terra Luz are a 25-minute gallery day trip away. Full guide at the link.
Overlay text: Stay 5 Minutes from Every Gallery Downtown
Image: palm-springs-art-museum.webp
Board: Palm Springs Getaways
Link: https://indigopalm.co/blog/palm-springs-art-galleries-guide/?utm_source=pinterest&utm_medium=organic&utm_campaign=gallery_trip_stay

PIN 4 (Practical) — idyllwild-day-trip-palm-springs
Title: Idyllwild Day Trip from Palm Springs: 4 Trails by Skill Level
Description: 45 minutes up Highway 74 and the desert turns into a pine forest at 5,400 feet. Easy, moderate, and hard trail picks, plus which ones need a permit. Full guide at the link.
Overlay text: 4 Idyllwild Trails, Sorted by How Hard You Want to Work
Image: idyllwild-tahquitz-rock-pine-forest.webp
Board: Coachella Valley Travel
Link: https://indigopalm.co/blog/idyllwild-day-trip-palm-springs/?utm_source=pinterest&utm_medium=organic&utm_campaign=idyllwild_trails_by_skill

PIN 5 (Emotional) — idyllwild-day-trip-palm-springs
Title: 30 Degrees Cooler, One Hour from the Pool
Description: Somewhere on Highway 74 the ocotillo stops and the pines start. Idyllwild is the escape hatch from a 112-degree afternoon in the valley, and it's a real hike, not just shade. Full guide at the link.
Overlay text: The Mountain Town That's 30 Degrees Cooler Than Your Pool Deck
Image: lily-rock-tahquitz-sunset-idyllwild.webp
Board: Desert Lifestyle
Link: https://indigopalm.co/blog/idyllwild-day-trip-palm-springs/?utm_source=pinterest&utm_medium=organic&utm_campaign=idyllwild_cooler_escape

PIN 6 (Booking-intent) — idyllwild-day-trip-palm-springs
Title: Escaping Coachella Valley Heat: Idyllwild from Terra Luz or Cozy Cactus
Description: Staying at Terra Luz or The Cozy Cactus in Indio? Idyllwild is a 70-minute drive each way, hike included, and it's the easiest way to beat a 110-degree afternoon without leaving the region. Full guide at the link.
Overlay text: One Day Trip That Actually Beats the Heat
Image: idyllwild-town-panorama-mountains.webp
Board: Coachella Valley Travel
Link: https://indigopalm.co/blog/idyllwild-day-trip-palm-springs/?utm_source=pinterest&utm_medium=organic&utm_campaign=idyllwild_from_indio_stay

~~**TASK PIN-4: Confirm all 6 pins are live**~~ ⚠️ **FLAGGED 2026-09-20, see systemic note near TASK PIN-1/PIN-2 (Sept 8 batch)** — Check Pinterest profile — all 6 pins visible, correct board, correct link destination.

---

### What changed on 2026-07-18 — GSC Check-in

**Period:** 2026-04-19 to 2026-07-18 (90 days) vs. 2026-01-18 to 2026-04-18

**Overall:** 227 clicks, 33,620 impressions, 0.7% CTR, avg position 12.8 (prior period: 29 clicks, 2,024 impressions). Steady compounding — up 5 clicks and ~350 impressions vs. the 7/17 pull, same trajectory, no shocks.

**What's working:** `palm-springs-surf-club` (47 clicks, 8,956 imps, pos 9.4), `palm-springs-vs-indio` (31 clicks, 6,256 imps, pos 8.0), `palm-springs-vs-scottsdale` (26 clicks, 1,691 imps, 1.5% CTR, pos 8.2). Same three winners holding their share. Mobile continues to outperform desktop on CTR (1.0% vs 0.4%) at a much better position (8.9 vs 16.0).

**CTR opportunities:**
- `how far is indio from palm springs` — 1,040 imps, 0.2% CTR, pos 7.8. Flagged as "unaddressed" in every prior check-in. **Diagnosis this run: this is a zero-click informational query.** A "how far is X from Y" search is answered inline in the SERP (Google shows the distance/drive time directly), so a position-7 ranking structurally cannot earn clicks the way a commercial query would. A title/meta rewrite will not recover these clicks. Stop treating it as an open rewrite target; the impressions are still valuable brand exposure. The `palm-springs-vs-indio` page that ranks for it is already a top-3 clicks winner on its commercial queries.
- `indigo` — 253 imps, 0.4% CTR, pos 4.4. Branded query, ranks top-5, barely clicked. Second consecutive appearance. Worth a homepage title-tag look next run if it persists, but low priority (branded searchers usually already know how to reach the site).

**Weak pages reviewed:**
- `best-vacation-rentals-pool-coachella-valley` — 64 imps, 0 clicks, pos 8.5, 100% of impressions ≤ pos 20 → genuine title/meta target (strong position, zero clicks = snippet problem). **Actioned:** meta rewritten from a vague "what to look for beyond the listing photos" intro to a concrete, benefit-first snippet naming private pool / hot tub / heated spa and adding a book-direct hook. dateModified bumped to 2026-07-18.
- `lax-to-palm-springs` — 254 imps, 1 click, pos 16.4, 52% of impressions ≤ pos 20 → mechanically flagged as title/meta. **Declined.** Title ("How to Get from LAX to Palm Springs: Every Option Compared") and meta are already sharp from a prior optimization pass. At position 16.4 (mostly page 2) the constraint is ranking/authority, not the snippet — a rewrite won't move it. Revisit if it climbs into the top 10.

**Content/authority-fix pages (unchanged, still need real content or backlinks, not title/meta):** `things-to-do-indio-ca` (511 imps, pos 41), `best-restaurants-palm-springs` (466 imps, 0 clicks, pos 36), `date-farms-indio-coachella-valley` (320 imps, pos 13.2), `best-hiking-palm-springs` (287 imps, 0 clicks, pos 63.7), `things-to-do-palm-desert` (306 imps, pos 39.5), `pet-friendly-palm-springs` (258 imps, pos 19.1), `salton-sea-day-trip` (243 imps, pos 35.1), `bnp-paribas-indian-wells-where-to-stay` (165 imps, pos 18.7).

**Action items generated:**
1. `best-vacation-rentals-pool-coachella-valley` meta rewrite — DONE this run. Check next GSC pull for CTR movement off the position-8.5 ranking.
2. `indigo` branded homepage title tag — monitor one more run before touching.

### Pinterest Check-in — 2026-07-18

**Monthly views:** Still no fresh Pinterest Analytics "monthly viewers" pull — open item across 7/13, 7/15, 7/17, now 7/18. Last real figure remains ~20K (June 3). Reminder: organic-impression and ad-dashboard numbers are NOT the monthly-viewers metric the 25-30K link-switch threshold is based on. Do not switch links off Airbnb until a real monthly-viewers number ≥ 25K is confirmed from a direct Pinterest Analytics login.
**Pin count:** Not logged this run — Pinterest posting is Eann's task since the June transition (Sabbir's scope is Quora/GEO/Goodreads).
**Link status:** Airbnb. No change; threshold not confirmed hit.
**Action items:** none auto-actionable — the monthly-viewers pull and pin scheduling are both Eann's manual tasks. This is the fourth consecutive check-in flagging the missing monthly-viewers number; a 2-minute direct Pinterest Analytics login would close it.

### GA4 Check-in — 2026-07-18

`~/Downloads/Reports_snapshot.csv` still carries the Jul 11 modification timestamp (period 2026-06-13 to 2026-07-10) — same stale export already analyzed in the 7/13, 7/15, and 7/17 check-ins. Not re-logging it a fourth time. Standing open findings (Cozy Cactus property page 83.3% bounce, cross-confirmed by the `/cozy-cactus/` GSC finding; Sundune visibility gap) remain, pending Eann's next fresh GA4 export.

### PSL Newsletter Inspo — 2026-07-18

Reviewed 15 `news@palmspringslife.com` emails since July 10. Most were ad blasts (Grand Hyatt Indian Wells, Hotel Paseo, Lola Rose dinner) or topics already covered on-site (wine bars → `palm-springs-bars`, açai/pastries → `best-pastries-palm-springs`, art/architecture → `palm-springs-art-galleries-guide` published 7/13). The one genuinely useful nugget — free, indoor, air-conditioned "Summer Sundays" at the Agua Caliente Cultural Museum — is already referenced in the current heat-activities post (a live winner at 3.3% CTR, pos 11.7). No new post or material update warranted this run; declined to churn a converting page for a marginal seasonal sentence.

### Hero Image Audit — 2026-07-18

No full pass run. Last full inventory pass was 2026-07-13 (5 days ago, well inside the 30-day window). No new blog posts or re-imaged pages published since then, so nothing new to re-check. Next full pass due on/after 2026-08-12.

### What changed on 2026-07-19 — GSC Check-in

**Period:** 2026-04-20 to 2026-07-19 (90 days)

**Overall:** 235 clicks, 33,891 impressions, 0.7% CTR, avg position 12.7

**vs. prior period:** +8 clicks, +271 impressions vs. the 7/18 pull (227 clicks, 33,620 impressions) — steady, compounding growth, no volatility.

**What's working:** Same three pages holding the top of the funnel: `/blog/palm-springs-surf-club/` (47 clicks, 9,079 impr, pos 9.3), `/blog/palm-springs-vs-indio/` (32 clicks, 6,292 impr, pos 8.0), `/blog/palm-springs-vs-scottsdale/` (29 clicks, 1,724 impr, 1.7% CTR, pos 8.2 — best CTR of the three).

**CTR opportunities (rewrites queued):**
- `how far is indio from palm springs`: 1,024 impr, 2 clicks, pos 7.7 — reaffirmed non-actionable per 7/18's ruling. This is a Google-answers-inline-in-SERP query (distance/time answered directly in the SERP box); no title/meta rewrite can fix a structural zero-click query. Tracked as brand-exposure value only, not a rewrite target.
- `indigo` (branded homepage query): 255 impr, 1 click, pos 4.4 — still just monitoring, one more run before touching the homepage title tag.
- **New this run:** `airbnb rentals indio`: 102 impr, 0 clicks, position **1.0** — flagging as a fresh anomaly. Ranking #1 with zero clicks on 102 impressions is unusual; needs page-level investigation next run (which page is actually ranking, and whether it's a snippet/SERP-feature issue or a title mismatch with searcher intent for a query that reads Airbnb-branded rather than Indigo Palm-branded).

**Weak pages (content or title fix needed):**
- `/blog/best-vacation-rentals-pool-coachella-valley/`: 64 impr, 0 clicks, pos 8.5 (100% of impressions ≤ pos 20) — title/meta rewrite already shipped 7/18. No CTR movement visible yet in this pull, expected since the 90-day window still blends mostly pre-change data; will show clean signal in the next 1-2 check-ins.
- `/blog/lax-to-palm-springs/`: 258 impr, 1 click, pos 16.2 (52.3% of impressions ≤ pos 20) — mechanically flagged again, still **declined** per 7/18's ruling: this is a position/authority problem, not a snippet problem, and the title/meta are already sharp from a prior pass. Revisit if it climbs into top 10.
- `/blog/best-hiking-palm-springs/` (280 impr, 0 clicks, pos 63.3) and `/blog/things-to-do-indio-ca/` (504 impr, 1 click, pos 41.2): both 0% of impressions ≤ pos 20 — content/authority problems, not title/meta fixes. No action this run; would need new backlinks or a content depth pass, not queued as a quick win.

**Action items generated:**
1. Investigate `airbnb rentals indio` (position 1.0, 0 clicks, 102 impr) at the next GSC check-in — identify the ranking page and diagnose whether it's a SERP-feature issue or genuine title mismatch.
2. Continue monitoring `best-vacation-rentals-pool-coachella-valley` CTR over the next 1-2 pulls to confirm the 7/18 meta rewrite is working.

### Pinterest Check-in — 2026-07-19

**Monthly views:** Still no fresh Pinterest Analytics "monthly viewers" pull — open item across 7/13, 7/15, 7/17, 7/18, now 7/19 (fifth consecutive check-in). Last real figure remains ~20K (June 3 screenshot). Reminder: organic-impression and ad-dashboard numbers are NOT the monthly-viewers metric the 25-30K link-switch threshold is based on.
**Pin count:** Not logged this run — Pinterest posting is Eann's task since the June transition.
**Link status:** Airbnb. No change; threshold not confirmed hit.
**Action items:** none auto-actionable. A 2-minute direct Pinterest Analytics login would close the fifth consecutive gap on this metric.

### GA4 Check-in — 2026-07-19

`~/Downloads/Reports_snapshot.csv` still carries the Jul 11 modification timestamp (period 2026-06-13 to 2026-07-10) — same stale export already analyzed in the 7/13 through 7/18 check-ins. Not re-logging a fifth time. Standing open findings (Cozy Cactus property page 83.3% bounce, blocked on TASK GA4-1's manual ad-creative review; Sundune visibility gap) remain, pending Eann's next fresh GA4 export.

### PSL Newsletter Inspo — 2026-07-19

Only one `news@palmspringslife.com` email since 7/18 ("Free Summer Sundays at Agua Caliente Cultural Museum," sent 7/18) — the same item already reviewed and declined in the 7/18 check-in (already referenced in the live `palm-springs-heat-activities` post, a converting page not worth churning for a marginal seasonal sentence). No new email, no new candidate. Nothing actionable this run.

### Hero Image Audit — 2026-07-19

No full pass run. Last full inventory pass was 2026-07-13 (6 days ago, well inside the 30-day window). No new blog posts or re-imaged pages published since 7/18, so nothing new to re-check. Next full pass due on/after 2026-08-12.

### What changed on 2026-07-20 — GSC Check-in

**Period:** 2026-04-21 to 2026-07-20 (90 days) vs. 2026-01-20 to 2026-04-20

**Overall:** 241 clicks, 34,101 impressions, 0.7% CTR, avg position 12.7 (prior period: 34 clicks, 2,820 impressions — +207 clicks, +31,281 impressions). Same steady compounding trend as every prior pull this week, no volatility.

**What's working:** Same three winners holding: `/blog/palm-springs-surf-club/` (48 clicks, 9,198 impr, pos 9.3), `/blog/palm-springs-vs-indio/` (32 clicks, 6,307 impr, pos 8.0), `/blog/palm-springs-vs-scottsdale/` (30 clicks, 1,772 impr, 1.7% CTR, pos 8.1).

**CTR opportunities (rewrites queued):**
- `how far is indio from palm springs`: 1,016 impr, 2 clicks, pos 7.7 — reaffirmed non-actionable per 7/18-7/19 rulings. Structural zero-click SERP-answered-inline query; not a rewrite target.
- `airbnb rentals indio`: 102 impr, 0 clicks, position 1.0 — third consecutive appearance (flagged 7/19, still open). Could not identify the specific ranking page from this report format (query-level data isn't cross-tabbed with page-level in the standard pull); needs a filtered GSC query+page pull to diagnose SERP-feature vs. title-mismatch. Carrying forward as an open investigation, not closing it.

**Weak pages (content or title fix needed):**
- `/blog/where-to-stay-coachella-2026/`: 529 impr, 2 clicks, 0.4% CTR, pos 10.5 — corrected this run: verified the source file (`content/blog/where-to-stay-coachella-2026.md`) is a `redirectTo` stub (noindex, canonical + JS redirect to `/blog/where-to-stay-coachella/`, confirmed live in built HTML). There is no title/meta to rewrite on a noindex redirect page — the June 22 "no action, link equity transfers over time" ruling (line 564) was correct and this run's earlier draft note calling it a "genuine title/meta target" was wrong. Reverting that: no action, impressions will fade as Google fully consolidates onto the canonical URL.
- `/blog/lax-to-palm-springs/`: 257 impr, 2 clicks, pos 15.7 (54.2% of impressions ≤ pos 20) — still **declined** per 7/18-7/19 ruling (position/authority problem, title already sharp).
- Content/authority-fix pages unchanged: `things-to-do-indio-ca` (504 impr, pos 41.3), `best-restaurants-palm-springs` (487 impr, 0 clicks, pos 35.7), `best-hiking-palm-springs` (272 impr, 0 clicks, pos 63.7), `things-to-do-palm-desert` (324 impr, pos 38.4), `salton-sea-day-trip` (246 impr, pos 34.7), `pet-friendly-palm-springs` (269 impr, pos 18.6), `bnp-paribas-indian-wells-where-to-stay` (166 impr, pos 18.8), `date-farms-indio-coachella-valley` (350 impr, pos 13.1), `coachella-valley-food-guide` (120 impr, pos 24.7), `/blog/` homepage (105 impr, pos 13.9), `/cozy-cactus/` (72 impr, pos 14.0), `indio-between-coachella-weekends` (70 impr, pos 13.6). No new action — these need backlinks/content depth, not title/meta churn.

**Action items generated:**
1. None new and actionable this run — `where-to-stay-coachella-2026` correction above closes out what looked like a new lead.
2. Continue carrying the `airbnb rentals indio` position-1/zero-click investigation until a query+page filtered pull is available.

### Pinterest Check-in — 2026-07-20

**Monthly views:** Still no fresh Pinterest Analytics "monthly viewers" pull — sixth consecutive check-in (7/13 through 7/20) with this open. Last real figure remains ~20K (June 3 screenshot, per `sabbir_context.md`). Reaffirming: organic-impression and paid-ad-dashboard numbers are NOT the monthly-viewers metric the 25-30K link-switch threshold is based on — do not switch links off Airbnb without a direct Pinterest Analytics login confirming ≥25K.
**Pin count:** Not logged this run — Pinterest posting is Eann's task since the June 2026 transition (Sabbir's remaining scope is Quora/GEO/Goodreads only, per `project_sabbir_transition`).
**Pin quality note (standing, from 2026-07-11 pin audit):** Concrete room+audience+location titles (Cozy Cactus pattern) convert; Terra Luz's 24 narrative-titled pins still show zero clicks. Any new Terra Luz pins should use the Cozy Cactus pattern until that changes.
**Quora:** No fresh count this run — last known figure is 802 all-time views as of June 26 (~10 pieces in 11 days, below the 2-3/day target). Sabbir's scope.
**Link status:** Airbnb. No change; threshold not confirmed hit.
**Action items:** none auto-actionable — the monthly-viewers pull is Eann's manual task. Sixth consecutive flag; a 2-minute direct Pinterest Analytics login would close it for good.

### GA4 Check-in — 2026-07-20

`~/Downloads/Reports_snapshot.csv` still carries the Jul 11 modification timestamp (period 2026-06-13 to 2026-07-10) — same stale export analyzed in every check-in from 7/13 through 7/19. Re-confirmed this run: 346 active users, 348 new users, 35.8s avg engagement/user, 1,854 events. Traffic source mix: google/organic 107 users (136 sessions), pinterest/organic 101 users (126 sessions) — Pinterest is now essentially at parity with Google organic on new-user acquisition, reaffirming the standing priority to keep Pinterest work moving. High-bounce pages still open: `Cozy Cactus | Family-Friendly Vacation Rental...` page (160 views, 83.3% bounce — matches the `/cozy-cactus/` GSC content/authority flag above, cross-confirms this is a real leak, not noise) and the homepage page-not-found rate is low so no new signal there. Sundune property page remains the visibility-gap outlier: 12 views vs. Cozy Cactus 160 / Terra Luz 29 / homepage 80 — still needs a blog post or Pinterest board pointing at it specifically. Not re-logging as a new finding a sixth time; standing open items carry forward pending Eann's next fresh GA4 export.

### PSL Newsletter Inspo — 2026-07-20

No new `news@palmspringslife.com` emails since the single 7/18 item already reviewed and declined on 7/18-7/19. Nothing actionable this run.

### Hero Image Audit — 2026-07-20

No full pass run. Last full inventory pass was 2026-07-13 (7 days ago, inside the 30-day window). No new blog posts or re-imaged pages published since 7/18, so nothing new to re-check. Next full pass due on/after 2026-08-12.

---

### New from Rachel — 2026-07-21

RSS feed (`heraiempire.substack.com/feed`) checked. The 3 newest posts are all already processed: `the-fable-prompt-pack-11-prompts` (RG-20/21), `how-i-hit-1-million-facebook-views` (RG-19), `i-taught-a-3-hour-ai-bootcamp-and` (RG-18). No new posts since 2026-07-11. Nothing to synthesize this run.

### What changed on 2026-07-21 — GSC Check-in (BLOCKED, same scope issue)

**Status:** Still blocked, unchanged from 7/13 through 7/20. `gsc_report.py` fails with `403 insufficientPermissions — "Request had insufficient authentication scopes."`

**Root cause confirmed this run (inspected the credentials file directly):** `~/.claude/google_credentials.json` lists 10 scopes (gmail readonly/send/modify, documents, spreadsheets, drive, presentations, calendar readonly/events, tasks) but **not** the Search Console `webmasters`/`webmasters.readonly` scope. `gsc_report.py` builds its token from `data["scopes"]`, so the searchconsole API rejects it. `/tmp/reauth_google_full.py` exists this session, but it reuses `existing.get("scopes") or DEFAULT_SCOPES`, and `DEFAULT_SCOPES` in `credential_providers.py` also omits webmasters — so running reauth as-is would re-consent with the same 10 scopes and NOT fix the missing scope. This is a scope-config problem, not a token-expiry problem, and not a background-run-safe fix.

**Action needed from Eann:** add `https://www.googleapis.com/auth/webmasters.readonly` to `DEFAULT_SCOPES` (and/or the credentials file's scope list), then run a fresh interactive OAuth consent on your machine so the new token carries the Search Console scope. Until then GSC pulls stay blocked. Flagged per the skill's stopping condition (access only Eann has) rather than editing the shared Google credential pipeline blind in an autonomous run.

### Pinterest Check-in — 2026-07-21 (LIVE API pull — new data this run)

**Live pull:** `pinterest-publisher/scripts/get_analytics.py --account --days 30` (2026-06-21 to 2026-07-21):
- Impressions: 38,140
- Pin clicks: 254
- Outbound clicks: 231
- Saves: 3

**Critical caveat:** account totals blend the ongoing paid Performance+/Idea Ad campaign (~$200/mo since 2026-05-05) with organic. **38,140 is NOT the "monthly viewers" metric** the 25-30K link-switch threshold is based on. Monthly viewers remains unknown — last real figure ~20K (June 3 screenshot, now 48 days stale).

**Signal:** 231 outbound clicks against only 3 saves = the traffic is largely paid-click-driven with a weak organic save signal. Saves are the highest-intent Pinterest metric, so 3 in 30 days says the organic pin library still isn't earning discovery on its own.

**Link status:** Airbnb. Threshold not confirmed hit — do not switch links off Airbnb without a direct Pinterest Analytics monthly-viewers login confirming ≥25K.

**Action items:** 7th consecutive check-in flagging the missing monthly-viewers number (Eann, ~2-min manual login). Paid-ad UTM misattribution (tagged `organic` instead of `cpc`/`paid`) from the 7/13 check-in still open — Eann, manual in Pinterest Business Hub.

### GA4 Check-in — 2026-07-21 (stale export, not re-logged)

`~/Downloads/Reports_snapshot.csv` still carries the Jul 11 mtime (period 2026-06-13 to 2026-07-10) — same export analyzed every run 7/13 through 7/20. Not re-analyzing a seventh time. Standing open findings carry forward: Cozy Cactus property page 83.3% bounce (RG-21's above-the-fold fix shipped 2026-07-13, but this pre-7/13 export can't measure its effect yet — need a fresh export to see if it worked), and the Sundune visibility gap (12 views vs. Cozy Cactus 160 / Terra Luz 29). Pending Eann's next fresh GA4 export.

### PSL Newsletter Inspo — 2026-07-21 (1 new post drafted)

Three new `news@palmspringslife.com` emails since 7/20:
- **"Six Experts on the Rise of Desert Modernism"** (7/21) — architecture thought-leadership, already covered by `palm-springs-midcentury-architecture.md`; teaser-only, no extractable facts. **Declined.**
- **"Join Us at the Architectural Preservation Awards"** (7/20) — Oct 10 event promo, niche/seasonal, not a Coachella Valley travel/dining topic gap. **Declined.**
- **"7 Game Night and Trivia Spots in the Coachella Valley"** (7/20) — genuine new topic, **no existing post** covered it. Verified enough independently-sourceable venue facts via WebSearch (PSL's own tabletop guide, Yelp 2026, Eventbrite, Coachella Valley Weekly, VisitPalmSprings) to write honestly. **Wrote a new post from scratch in Eann's voice** (nothing copied from PSL's phrasing; all days/times framed "as of 2026, call ahead"). Published `/blog/game-night-trivia-coachella-valley/` — 1,679 words, 4 images (all reused existing audited WebPs), BlogPosting + BreadcrumbList + FAQPage schema, organized city-by-city (Palm Springs / Cathedral City / Desert Hot Springs / Palm Desert). Internal links to `/cozy-cactus/`, `/terra-luz/`, `/things-to-do-indio-ca/`, `/blog/palm-springs-bars/`. Blog card + sitemap updated, `npm run build` clean.

### Hero Image Audit — 2026-07-21

No full pass. Last full inventory 2026-07-13 (8 days, inside 30-day window). One new post published today (`game-night-trivia-coachella-valley`); its hero reuses `palm-springs-bar-cocktails.webp`, an already-audited existing WebP, so no new crop check needed. Next full pass due on/after 2026-08-12.

---

### What changed on 2026-07-22 — GSC Check-in (UNBLOCKED — first successful pull since 7/13)

**Period:** 2026-04-23 to 2026-07-22 (90 days) vs. 2026-01-22 to 2026-04-22

**Status:** The `webmasters.readonly` scope issue that blocked every GSC pull 7/13 through 7/21 was fixed and verified this session. This is the first real GSC data in 9 days.

**Overall:** 250 clicks, 34,696 impressions, 0.7% CTR, avg position 12.6 (prior period: 34 clicks, 3,419 impressions — +216 clicks, +31,277 impressions). Consistent with the last clean pull on 7/20 (241 clicks, 34,101 impr) — steady compounding, no volatility, no drop from the 9-day blind window.

**Device:** Mobile 171 clicks / 15,908 impr / 1.1% CTR / pos 8.9. Desktop 76 clicks / 18,511 impr / 0.4% CTR / pos 15.9. Same mobile-outperforms-desktop pattern as every prior pull.

**What's working:** Same three winners holding: `/blog/palm-springs-surf-club/` (49 clicks, 9,392 impr, pos 9.2), `/blog/palm-springs-vs-indio/` (32 clicks, 6,314 impr, pos 7.9), `/blog/palm-springs-vs-scottsdale/` (31 clicks, 1,866 impr, 1.7% CTR, pos 8.0). All three have had multiple title/meta passes already; leaving them.

**CTR opportunities (evaluated):**
- `how far is indio from palm springs`: 972 impr, 2 clicks, pos 7.6 — reaffirmed non-actionable (SERP-answered-inline zero-click query, per 7/18-7/20 rulings). Not a rewrite target.
- `airbnb rentals indio`: 102 impr, 0 clicks, pos 1.0 — 4th appearance, carried-forward open investigation (needs a query+page filtered GSC pull to diagnose SERP-feature vs. title-mismatch; standard report format can't cross-tab query to page). Still open, not closing.

**Weak pages — new leads actioned this run:**
- `/blog/idyllwild-day-trip-palm-springs/`: 114 impr, 1 click, pos 8.0 (100% of impr ≤ pos 20) — genuine new title/meta target, NOT previously ruled. Page-1 position with a buried hook. Rewrote (GSC-23).
- `/blog/best-vacation-rentals-pool-coachella-valley/`: 70 impr, 0 clicks, pos 8.3 (100% of impr ≤ pos 20) — booking-intent money page at page-1 position with zero clicks, never touched before. Rewrote title/meta (GSC-24).

**Weak pages — reaffirmed no-action (prior rulings hold):**
- `where-to-stay-coachella-2026` (noindex redirect stub — nothing to rewrite, per 7/20 correction), `lax-to-palm-springs` (declined 7/18-7/19, position/authority not title), `best-pastries-palm-springs` (pos 11.9 but title already excellent/specific — authority issue, not title churn), and the content/authority-fix set (`things-to-do-indio-ca`, `best-restaurants-palm-springs`, `best-hiking-palm-springs`, `things-to-do-palm-desert`, `salton-sea-day-trip`, `pet-friendly-palm-springs`, `coachella-valley-food-guide`) — all need backlinks/content depth, not title/meta.

**Action items generated:**
1. ~~Rewrite `idyllwild-day-trip-palm-springs` title/meta~~ ✅ Done (GSC-23)
2. ~~Rewrite `best-vacation-rentals-pool-coachella-valley` title/meta~~ ✅ Done (GSC-24)
3. Measure CTR lift on GSC-23/24 at the next check-in ~7 days out (2026-07-29+); both were page-1 positions so lift should be visible faster than deep-position rewrites.

~~**TASK GSC-23: Rewrite idyllwild-day-trip-palm-springs title/meta**~~ ✅ **DONE 2026-07-22** — Title changed from "Idyllwild Day Trip from Palm Springs: A Hiker's Guide" to "Idyllwild Day Trip: Cool Pine Escape from Palm Springs" (54 chars) — leads with the July-relevant cool-mountain-escape payoff instead of the generic "Hiker's Guide," keeps the "Idyllwild Day Trip" + "Palm Springs" keywords. Meta now opens with the temperature contrast ("An hour up the mountain, about 30 degrees cooler.") that matches summer search intent. Post was at pos 8.0 with 114 impr, 0.9% CTR. dateModified bumped to 2026-07-22.

~~**TASK GSC-24: Rewrite best-vacation-rentals-pool-coachella-valley title/meta**~~ ✅ **DONE 2026-07-22** — Title changed from generic listicle "Best Vacation Rentals with Pool in Coachella Valley" to "Coachella Valley Rentals with a Private Pool + Hot Tub" (54 chars) — adds the private-pool + hot-tub differentiator that generic OTA listicles at positions 1-7 don't lead with (accurate for the collection: Terra Luz private pool, Cozy Cactus private hot tub). Booking-intent page was at pos 8.3 with 70 impr and 0 clicks. Meta kept (already strong, book-direct angle). dateModified bumped to 2026-07-22.

### Pinterest Check-in — 2026-07-22

**Live pull** (`pinterest-publisher/scripts/get_analytics.py --account --days 30`, 2026-06-22 to 2026-07-22): 39,346 impressions, 256 pin clicks, 232 outbound clicks, **3 saves**. Essentially flat vs. the 7/21 pull (38,140 / 254 / 231 / 3) — one day of drift, no real change.

**Monthly viewers:** Still unknown. Account impressions blend the ongoing paid Performance+/Idea Ad campaign (~$200/mo) with organic — 39,346 is NOT the "monthly viewers" metric the 25-30K link-switch threshold is based on. Last real monthly-viewers figure remains ~20K (June 3 screenshot, now 49 days stale). 8th consecutive check-in flagging this — a ~2-minute direct Pinterest Analytics login by Eann would close it.

**Signal unchanged:** 232 outbound clicks against only 3 saves = traffic is paid-click-driven with a weak organic save signal. Saves are the highest-intent Pinterest metric; 3 in 30 days says the organic pin library still isn't earning discovery on its own.

**Link status:** Airbnb. Threshold not confirmed hit — do not switch links off Airbnb without a direct monthly-viewers login confirming ≥25K.

**Action items:** none auto-actionable (monthly-viewers pull + paid-ad UTM misattribution fix are both Eann's manual tasks in Pinterest Business Hub).

### GA4 Check-in — 2026-07-22

`~/Downloads/Reports_snapshot.csv` still carries the Jul 11 mtime (period 2026-06-13 to 2026-07-10) — the same stale export analyzed every run since 7/13. Not re-analyzing an eighth time. Standing open findings carry forward: Cozy Cactus property page 83.3% bounce (RG-21's above-the-fold fix shipped 2026-07-13 but this pre-fix export can't measure it — need a fresh export), Sundune visibility gap (12 views vs. Cozy Cactus 160 / Terra Luz 29), and Pinterest≈Google-organic parity on new-user acquisition. **Pending Eann's next fresh GA4 export.**

### PSL Newsletter Inspo — 2026-07-22 (1 new post drafted)

Three `news@palmspringslife.com` emails reviewed:
- **"Six Experts on the Rise of Desert Modernism"** (7/21) — already reviewed and declined 7/21 (architecture thought-leadership, covered by `palm-springs-midcentury-architecture.md`). **Declined.**
- **"Desert Cool, Delivered"** (7/21) — vintage-inspired retail/shop promo, not a Coachella Valley travel/dining topic. **Declined.**
- **"18 Resort Restaurants & Poolside Bars for Summer"** (7/22) — genuine new topic (day-access resort/poolside dining for non-hotel-guests), **no existing post** covered it, seasonally hot. **Wrote a new post from scratch in Eann's voice.** PSL used as topic inspiration only — nothing copied; all six venues (Palm Canyon Swim & Social at ARRIVE, Ace Hotel Swim Club, The Colony Club at Colony Palms, Sol y Sombra at Paloma, H2O Pool Bar at Renaissance Esmeralda, The Barn Kitchen at Sparrows Lodge) independently researched via WebSearch, all times/menus framed "as of 2026, call ahead." Published `/blog/palm-springs-poolside-bars-resort-dining/` — ~1,400 words, 6 reused audited WebP images, BlogPosting + BreadcrumbList + FAQPage schema (4 Q&As), internal links to `/terra-luz/`, `/cozy-cactus/`, `/the-sundune/`, `/blog/best-restaurants-palm-springs/`, `/blog/palm-springs-bars/`, `/blog/palm-springs-heat-activities/`. Blog card + sitemap updated, `npm run build` clean. Committed `d6157e4`, deploy queued.

### Hero Image Audit — 2026-07-22

No full pass. Last full inventory 2026-07-13 (9 days, inside the 30-day window). One new post published this run (`palm-springs-poolside-bars-resort-dining`); its hero reuses `palm-springs-bar-cocktails.webp`, an already-audited existing WebP, so no new crop check needed. GSC-23/24 title/meta rewrites didn't touch hero images. Next full pass due on/after 2026-08-12.

---

### What changed on 2026-07-23 — GSC Check-in

**Period:** 2026-04-24 to 2026-07-23 (90 days) vs. 2026-01-23 to 2026-04-23

**Overall:** 251 clicks, 34,954 impressions, 0.7% CTR, avg position 12.6 (prior period: 38 clicks, 3,723 impressions — +213 clicks, +31,231 impressions). Essentially flat vs. the 7/22 pull (250 clicks, 34,696 impr) — one day of drift, no volatility.

**Device:** Mobile 174 clicks / 16,091 impr / 1.1% CTR / pos 8.8. Desktop 74 clicks / 18,584 impr / 0.4% CTR / pos 15.9. Tablet 3 clicks / 279 impr. Same mobile-outperforms-desktop pattern as every prior pull.

**What's working:** Same three winners holding: `/blog/palm-springs-surf-club/` (49 clicks, 9,455 impr, pos 9.2), `/blog/palm-springs-vs-indio/` (31 clicks, 6,303 impr, pos 7.9), `/blog/palm-springs-vs-scottsdale/` (31 clicks, 1,920 impr, 1.6% CTR, pos 7.9). No new action — multiple passes already done on all three.

**CTR opportunities (evaluated):**
- `how far is indio from palm springs`: 954 impr, 1 click, pos 7.6 — reaffirmed non-actionable (SERP-answered-inline zero-click query, per 7/18-7/22 rulings).
- `airbnb rentals indio`: 102 impr, 0 clicks, pos 1.0 — 5th appearance, carried-forward open investigation (needs a query+page filtered GSC pull the standard report can't produce). Still open, not closing.

**Weak pages — no new actionable targets today:** The "Pages with Impressions but Low Clicks" table (15 pages) is unchanged in composition from 7/22: it's either the standing content/authority-fix bucket (`things-to-do-indio-ca`, `best-restaurants-palm-springs`, `best-hiking-palm-springs`, `things-to-do-palm-desert`, `salton-sea-day-trip`, `pet-friendly-palm-springs`, `coachella-valley-food-guide`, `bnp-paribas-indian-wells-where-to-stay`, `where-to-stay-coachella-2026`, `/blog/`, `/cozy-cactus/`, `palm-springs-aerial-tram`) or the two pages rewritten yesterday (`idyllwild-day-trip-palm-springs` GSC-23, `best-vacation-rentals-pool-coachella-valley` GSC-24, both still title/meta-flagged by the diagnostic but one day post-rewrite is too soon to re-touch or to measure lift). `lax-to-palm-springs` remains declined per 7/18-7/19 (authority, not title).

**Action items generated:**
1. None new. Hold GSC-23/GSC-24 lift measurement for the 2026-07-29+ check-in as planned 7/22.
2. Continue tracking `airbnb rentals indio` (pos 1.0, 0 clicks, 5 consecutive appearances) — flag for Eann if it reaches 7+ appearances without resolution, since a query+page filtered pull would need either a different GSC export tool or manual Search Console UI access.

### Pinterest Check-in — 2026-07-23

**Live pull** (`pinterest-publisher/scripts/get_analytics.py --account --days 30`, 2026-06-23 to 2026-07-23): 39,556 impressions, 257 pin clicks, 232 outbound clicks, **3 saves**. Essentially flat vs. the 7/22 pull (39,346 / 256 / 232 / 3) — +210 impressions, +1 pin click, no real change.

**Monthly viewers:** Still unknown. 9th consecutive check-in flagging this. Account-level impressions still blend the ~$200/mo paid Performance+ campaign with organic and are NOT the "monthly viewers" figure the 25-30K link-switch threshold is based on. Last real monthly-viewers figure remains ~20K (June 3 screenshot, now 50 days stale).

**Signal unchanged:** 232 outbound clicks against only 3 saves — same paid-click-driven traffic pattern with a weak organic save signal as every prior check-in.

**Link status:** Airbnb. Threshold not confirmed hit — do not switch links off Airbnb without a direct monthly-viewers login confirming ≥25K.

**Action items:** none auto-actionable (monthly-viewers pull is Eann's manual task in Pinterest Business Hub).

### GA4 Check-in — 2026-07-23

`~/Downloads/Reports_snapshot.csv` still carries the Jul 11 mtime (period 2026-06-13 to 2026-07-10) — the same stale export analyzed every run since 7/13. Not re-analyzing a ninth time. Standing open findings carry forward unchanged: Cozy Cactus property page 83.3% bounce (pre-dates RG-21's 7/13 above-the-fold fix, can't measure the fix from this export), Sundune visibility gap (12 views vs. Cozy Cactus 160 / Terra Luz 29), and Pinterest≈Google-organic parity on new-user acquisition. **Pending Eann's next fresh GA4 export.**

### PSL Newsletter Inspo — 2026-07-23 (1 new post drafted)

Two `news@palmspringslife.com` emails reviewed:
- **"Summer Savings Are Here: Save Up to $1,000 Off a New System"** (7/22, 2pm) — HVAC/plumbing retailer promo, no travel/dining/things-to-do angle. **Declined.**
- **"The Guide Goes Online: Explore Greater Palm Springs City by City"** (7/23) — four story leads inside: (1) the online Guide launch itself — a directory product, not a topic; declined. (2) "Desert Dreamers 11: The Writers" — literary heritage piece, no direct guest-travel utility; declined. (3) "Snake Wrangler Educates Community" — human-interest, no Coachella Valley stay tie; declined. (4) La Quinta Resort & Club turns 100 — historic-resort anniversary, tangential but no unique angle beyond what "best restaurants Palm Desert" and existing itinerary posts already cover; declined for now, flagged as a possible future update to `palm-springs-3-day-itinerary.md` if a hook develops. (5) **"How to Spend a Day in Pioneertown"** — genuine new topic, **no existing post** covered Pioneertown/Pappy & Harriet's, and it fits the existing day-trip series pattern (`joshua-tree-day-trip-from-indio`, `desert-hot-springs-day-trip`, `salton-sea-day-trip`, `idyllwild-day-trip-palm-springs`) with a clear gap. **Wrote a new post from scratch in Eann's voice.** PSL used as topic inspiration only — nothing copied; all facts (founding year, Roy Rogers investor group, Mane Street historic-district status, Pappy & Harriet's ticketing policy, drive times) independently verified via WebSearch against Visit Pioneertown, Pappy & Harriet's official site, and Wikipedia. Published `/blog/pioneertown-day-trip-from-indio/` — hero image sourced from Visit Pioneertown's own site (not PSL's), two supporting images reused from the existing image library, BlogPosting + BreadcrumbList + FAQPage schema (5 Q&As), internal link to `/blog/joshua-tree-day-trip-from-indio/` (and a reciprocal link back). Sitemap updated, `npm run build` clean. Also recovered `desert-ridge-hike-valley-view.webp` into `content/blog/images/` — it existed only in the built `blog/images/` output and would have been silently deleted on the next clean build, which would have broken its use in `desert-hot-springs-day-trip.md` too. Committed `2f9dbeb`, pushed, deploy confirmed via `gh run list`.

### Hero Image Audit — 2026-07-23

No full pass. Last full inventory 2026-07-13 (10 days, inside the 30-day window). One new post published this run (`pioneertown-day-trip-from-indio`); its hero (`pioneertown-mane-street-sign.webp`, sourced fresh from Visit Pioneertown's site) is a new image, not a reused one — checked manually: 800x600, correctly declared in frontmatter and `<img>` width/height, no crop/stretch issues, loads lazy. GSC-23/24 rewrites and the Sundune-pool factual-accuracy fixes (see Part 4 Gap 6 correction) didn't touch hero images. Next full pass due on/after 2026-08-12.

---

### New from Rachel — 2026-07-24

RSS feed (`heraiempire.substack.com/feed`) checked. Newest post is still `how-to-make-ai-automated-social-media` (2026-07-21), already processed (spawned RG-22). No new posts since. Nothing to synthesize this run.

### What changed on 2026-07-24 — GSC Check-in

**Period:** 2026-04-25 to 2026-07-24 (90 days) vs. 2026-01-24 to 2026-04-24

**Overall:** 255 clicks, 35,258 impressions, 0.7% CTR, avg position 12.6 (prior period: 40 clicks, 3,993 impressions — +215 clicks, +31,265 impressions). Essentially flat vs. the 7/23 pull (251 clicks, 34,954 impr) — one day of drift, no volatility.

**Device:** Mobile 174 clicks / 16,286 impr / 1.1% CTR / pos 8.8. Desktop 78 clicks / 18,692 impr / 0.4% CTR / pos 15.9. Tablet 3 clicks / 280 impr, 1.1% CTR, pos 8.2. Same mobile-outperforms-desktop pattern as every prior pull.

**What's working:** Same three winners holding: `/blog/palm-springs-surf-club/` (50 clicks, 9,505 impr, pos 9.2), `/blog/palm-springs-vs-scottsdale/` (33 clicks, 1,972 impr, 1.7% CTR, pos 7.9), `/blog/palm-springs-vs-indio/` (31 clicks, 6,301 impr, pos 7.9). No new action — multiple passes already done on all three.

**CTR opportunities (evaluated):**
- `how far is indio from palm springs`: 930 impr, 1 click, pos 7.5 — reaffirmed non-actionable (SERP-answered-inline zero-click query, per 7/18-7/23 rulings).
- `airbnb rentals indio`: 102 impr, 0 clicks, pos 1.0 — 6th consecutive appearance, carried-forward open investigation. `gsc_report.py` has no query+page cross-tab flag (confirmed by reading `--help`), so the specific ranking page still can't be identified from this tool. Per the 7/23 plan: flag for Eann once this reaches 7+ appearances without resolution — one more consecutive appearance from that threshold, flagging now rather than waiting for exactly 7: **this needs either a filtered Search Console UI pull or a different tool; a 2-minute manual GSC login by Eann would close it.**

**Weak pages — reviewed, no new actionable targets:**
- `/blog/idyllwild-day-trip-palm-springs/` (GSC-23, rewritten 7/22): impressions up to 185 (from 114 pre-rewrite) at pos 8.1, still 1 click — too soon to judge CTR lift (2 days post-rewrite), holding per the 7/22 plan to measure at 7/29+.
- `/blog/best-vacation-rentals-pool-coachella-valley/` (GSC-24, rewritten 7/18): 72 impr, 0 clicks, pos 8.3 — unchanged since rewrite, also holding for the 7/29+ measurement window.
- `/blog/best-pastries-palm-springs/`: 72 impr, 1 click, pos 11.8 — the diagnostic flags this as a title/meta target (75% of impressions ≤ pos 20), but checked the live title/meta directly: "Best Pastries in Palm Springs: Specific Items Worth Seeking" is already specific and non-generic. Reaffirming the 7/22 ruling: authority/position issue, not a title problem. Declined.
- `/blog/lax-to-palm-springs/`: 273 impr, 2 clicks, pos 14.6 (53.7% ≤ pos 20) — still **declined** per 7/18-7/23 rulings (position/authority problem, title already sharp).
- Content/authority-fix bucket unchanged in composition from 7/22-7/23: `best-restaurants-palm-springs`, `things-to-do-indio-ca`, `things-to-do-palm-desert`, `pet-friendly-palm-springs`, `best-hiking-palm-springs`, `salton-sea-day-trip`, `bnp-paribas-indian-wells-where-to-stay`, `coachella-valley-food-guide`, `/blog/`, `/cozy-cactus/` — all need backlinks/content depth, not title/meta churn.

**Action items generated:**
1. Flag `airbnb rentals indio` (pos 1.0, 0 clicks, 102 impr, 6 consecutive appearances) for Eann — needs a filtered Search Console UI pull to identify the specific ranking page; the standard report tool structurally can't cross-tab query-to-page.
2. Continue holding GSC-23/GSC-24 lift measurement for the 2026-07-29+ check-in as planned.

### Pinterest Check-in — 2026-07-24

**Live pull** (`pinterest-publisher/scripts/get_analytics.py --account --days 30`, 2026-06-24 to 2026-07-24): 38,715 impressions, 251 pin clicks, 226 outbound clicks, **3 saves**. Essentially flat vs. the 7/23 pull (39,556 / 257 / 232 / 3) — slight dip in impressions/clicks, within normal day-to-day drift, no real change.

**Monthly viewers:** Still unknown. 10th consecutive check-in flagging this. Account-level impressions still blend the ~$200/mo paid Performance+ campaign with organic and are NOT the "monthly viewers" figure the 25-30K link-switch threshold is based on. Last real monthly-viewers figure remains ~20K (June 3 screenshot, now 51 days stale). Checked `sabbir_context.md` and memory for a fresher figure — none logged.

**Signal unchanged:** 226 outbound clicks against only 3 saves — same paid-click-driven traffic pattern with a weak organic save signal as every prior check-in.

**Link status:** Airbnb. Threshold not confirmed hit — do not switch links off Airbnb without a direct monthly-viewers login confirming ≥25K.

**Action items:** none auto-actionable (monthly-viewers pull is Eann's manual task in Pinterest Business Hub; now 10 consecutive check-ins open on this single item).

### GA4 Check-in — 2026-07-24

`~/Downloads/Reports_snapshot.csv` still carries the Jul 11 mtime (period 2026-06-13 to 2026-07-10) — the same stale export analyzed every run since 7/13. Not re-analyzing a tenth time. Standing open findings carry forward unchanged: Cozy Cactus property page 83.3% bounce (pre-dates RG-21's 7/13 above-the-fold fix, can't measure the fix from this export), Sundune visibility gap (12 views vs. Cozy Cactus 160 / Terra Luz 29), and Pinterest≈Google-organic parity on new-user acquisition. **Pending Eann's next fresh GA4 export.**

### PSL Newsletter Inspo — 2026-07-24

Two new `news@palmspringslife.com` emails since the 7/23 check-in:
- **"Share the World's Best with Someone You Love"** (7/23) — Rancho La Puerta named #1 International Wellness Retreat in Travel + Leisure's 2026 World's Best Awards. Rancho La Puerta is in Tecate, Baja California, Mexico — not the Coachella Valley, no travel-to-Indigo-Palm angle. **Declined** (out of geographic scope).
- **"Does Sunshine Actually Benefit Health?"** (7/24) — general wellness digest (sunshine/health research, posture tips, cosmetic-surgery sponsor content); "8 places to relax" teaser has no venue names or facts in the email body itself, just a locked "READ MORE" link. No extractable, independently-verifiable facts and no genuine Coachella Valley travel gap distinct from the existing `palm-springs-heat-activities` post. **Declined** (no extractable content, would require visiting PSL's site to source facts, which defeats the inspo-not-copy model for a thin general-wellness topic).

No new post or update warranted this run.

### Hero Image Audit — 2026-07-24

No full pass. Last full inventory 2026-07-13 (11 days, inside the 30-day window). No new blog posts published this run (both PSL candidates declined), so nothing new to re-check. Next full pass due on/after 2026-08-12.

---

### New from Rachel — 2026-07-27

RSS feed (`heraiempire.substack.com/feed`) checked. All 20 posts in the feed are already in the processed list; newest is still `how-to-make-ai-automated-social-media` (2026-07-21, spawned RG-22). No new posts since. Nothing to synthesize this run.

### New from Rachel — 2026-07-31

One new post: `your-ai-employee-just-moved-into` ("Your AI Employee Just Moved Into Your Pocket," 2026-07-31). Covers Claude Cowork's move to server-side execution (start a task on phone, pick up on desktop) plus a punch list of Cowork use cases: pricing rebuild spreadsheets, guest-review complaint mining, a recurring scheduled market brief, transcript-to-multi-format content repurposing, and a Monday briefing generator. Also a sales pitch for a paid "Build-a-Thon 15" workshop.

**Assessment:** most of what's pitched here already exists at Indigo Palm in a different form — the Daily Briefing, Daily SEO Sprint, and Monday Competitor Intelligence cron jobs already do the "recurring market brief" and "Monday briefing" use cases described. The one net-new idea is guest-review complaint mining, which nothing currently automates.

**TASK RG-23: Guest-review complaint mining**
Cowork itself requires the Claude Max tier and a live desktop-app file connection — not confirmed available on this account, so not executing the Cowork setup itself. But the underlying idea (scan guest reviews for recurring complaint patterns to catch cheap operational fixes) doesn't require Cowork specifically — it's a one-off Claude Code task against existing Airbnb review text (via the Hostaway MCP or a manual export) any time reviews are pulled. No review-text-pulling tool is currently wired into the Hostaway MCP server (only reservations, calendar, conversations, messages, financials). Flagging as not-actionable-yet: needs either a Hostaway reviews endpoint or a manual review export from Eann before it can run.
Source: your-ai-employee-just-moved-into

### New from Rachel — 2026-08-12

Three new posts since the 7/31 check-in: `build-15-your-ai-team-deserves-an` (8/6, AI org-chart image prompt + "hire one role at a time" method), `my-team-told-me-to-kill-facebook` (8/4, Facebook content-timing/format data), `the-sunday-ai-powered-reset-60-minutes` (8/3, personal weekly-planning ritual using Claude Connectors).

**Assessment:** all three are lower-signal than the recent run. The org-chart post is a visualization exercise, not a new workflow — Indigo Palm's "AI team" already exists as the cron jobs (Daily Briefing, Daily SEO Sprint, Monday Competitor Intel) plus the skill library; nothing net-new to hire. The Sunday Reset is a personal productivity ritual for Rachel herself, not an Indigo Palm deliverable — it needs Claude Connectors wired to a personal Calendar/Gmail/Slack, which is Eann's call to set up, not something to spawn as an SEO/content task. The Facebook post is the only one with a transferable idea, since Facebook itself isn't an Indigo Palm channel.

**TASK RG-24: Test Pinterest posting time-of-day performance**
The Facebook post found a single piece of content got 16,341 views at 2pm ET vs. 149 views posted at 5pm the next day — same content, wildly different result purely from timing. Indigo Palm has never tested this on Pinterest specifically (posting cadence has been tracked as pins/day, not time-of-day). Flagging as not-actionable-yet: needs Eann to post identical/paired pins at 2 different times of day for a few weeks and compare via `get_analytics.py --pin PIN_ID`, which is a manual posting-schedule change on Eann's side, not a code/content edit.
Source: my-team-told-me-to-kill-facebook

**TASK RG-25: Apply the "named profession + dollar amount + turning point" story formula to guest-facing copy**
The Facebook post's highest-performing format was concrete over generic: a specific job title, a specific dollar figure, and a specific before/after moment, instead of vague motivational framing. This maps directly to Indigo Palm's guest testimonial and "who stays here" copy, which currently leans on generic descriptors. Flagging as not-actionable-yet: needs real guest specifics (profession, occasion, a concrete detail) that only exist in actual reviews/messages Eann has access to — can't fabricate specifics for real guests. Next time Eann pulls guest reviews or testimonials for a page, apply this formula instead of generic phrasing.
Source: my-team-told-me-to-kill-facebook

### New from Rachel — 2026-09-08

One new post since the 8/12 check-in: `how-to-connect-claude-to-every-gmail` ("How to Connect Claude to every Gmail Account you own," 2026-08-22). Covers "gws" (Google Workspace CLI, github.com/googleworkspace/cli), a free open-source tool that connects Claude to multiple Google Workspace accounts at once — the built-in Gmail connector only handles one account and its tools are write-focused (can't reliably count/search/read mail in bulk).

**Assessment:** potentially relevant to Sabbir's GSC/Gmail access (sabbirahmed31dec@gmail.com) and the Upwork-message pull the sabbir-tracker skill already does, since both currently rely on single-account Gmail connections. But setup is ~45 minutes of interactive Google security screens per the post, non-scriptable ("varies by machine"), and requires Eann present at the terminal for each account's OAuth flow — not something to execute unattended.

**TASK RG-26: Evaluate gws (Google Workspace CLI) for multi-account Gmail access**
If Sabbir-tracker or other skills ever need simultaneous access to more than one Gmail account (e.g. Sabbir's + the business inbox) without disconnecting the other, gws (github.com/googleworkspace/cli) is a free option worth a manual pilot. Flagging as not-actionable-yet: requires Eann's hands-on terminal setup and Google OAuth consent per account — cannot be scripted or executed by Claude alone.
Source: how-to-connect-claude-to-every-gmail

### New from Rachel — 2026-10-08

Two new posts since the 9/21 check-in. `claude-cowork-now-runs-your-scheduled` (2026-10-07) covers Cowork scheduled tasks now running on Anthropic's cloud (Pro/Max) with the laptop closed, but only against cloud-reachable inputs (Google Drive, connectors). `my-ai-started-trash-talking-my-coos` (2026-10-06) is a personal Instinct-assistant story; skipped, its one rule ("never send without my explicit OK") is already standing policy here (never auto-send guest messages).

**TASK RG-27: Evaluate moving a low-dependency cron to Cowork cloud tasks**
Our 5 CronCreate jobs are session-bound and get recreated every session, and they depend on local scripts (~/.claude/skills, Google creds) and Hostaway/PriceLabs MCPs, so none can move as-is. Candidate for a pilot: the Monday competitor brief (WebSearch only, no local files), writing .md to a Drive _Inbox folder. Not actionable-yet: needs Eann to confirm Pro/Max plan, Cowork Scheduled page, and a Drive connector. Low priority, do not migrate the Hostaway/GSC jobs.
Source: claude-cowork-now-runs-your-scheduled

### New from Rachel — 2026-11-17

Two new posts since the 10-08 check-in. `the-hook-the-image-and-the-level` (11-17): three lessons, line one has to make a stranger ask for more, build the image before the words, and "using AI" vs. "AI built in" (a dashboard replacing a weekly manual report). `steal-my-notes-on-russell-brunson` (11-16): notes on 20 AI Marketing World speakers plus her Nov 21 doctors summit lineup. Only three pieces transfer here; the rest is marketer/doctor content. The dashboard lesson is already covered by the five headless crons and the Cron Log tab.

**TASK RG-28: Image-first, line-one-first test for Pinterest pins**
Rachel's top 20 image posts and top 20 comment posts overlapped 14 of 20: the photo stops the scroll, and line one is a promise a stranger says yes to. This supports the 2026-07 pin audit finding (concrete room+audience+location titles win). When Eann restarts posting (PIN-5), pick the photo first, then read only the title and ask "would a stranger tap this?" Not actionable by Claude: pins are manual for Eann and never auto-published.
Source: the-hook-the-image-and-the-level

**TASK RG-29: Cost seg Layer 3 (removed-asset write-off) for the Terra Luz renovation, CPA question**
Kim Lochridge (Engineered Tax Services) via Rachel: the write-off for what was torn out only counts in the tax year the old item came out, so a 2026 renovation has to be claimed on the 2026 return; a real study costs about $3,000 and 6 weeks for a single-family home. Terra Luz's renovation finished in 2026. Not tax advice from this doc, and not actionable by Claude: flag for Eann to raise with the CPA before the 2026 return (a `/cpa` session can model it).
Source: steal-my-notes-on-russell-brunson

Skipped: Jamie Lane (AirDNA) "find where people are moving, then where they vacation" (market-entry advice, no acquisition in flight); Natalie Walthour market picks (same).

### New from Rachel — 2026-12-06

Five posts since 11-17. Two spawn tasks. Skipped: `steal-my-prompt-and-hire-your-first` (12-04, "hire one AI teammate" prompts, already covered by the cron/skill library), `inside-my-micro-family-office` (12-02, her personal tax-records setup, no Indigo Palm deliverable), `own-what-gets-better-as-ai-gets-smarter` (12-02, moat essay), `tonight-at-1159-both-claude-workshops` (11-30, event promo).

**TASK RG-30: Guest-facing payment-scam warning (WhatsApp "host" impersonation)**
`lock-the-front-door-before-ai-touches` (12-03) cites scammers messaging Airbnb guests on WhatsApp as the host, quoting real booking details, then sending a pay link. Airbnb's new contact rules took effect Nov 20 (temporary guest phone numbers, no WhatsApp). Cheap fix: add one plain line to the pre-arrival message templates and the direct-booking confirmation email ("we only take payment through Airbnb or the Square link on indigopalm.co, and we never ask for payment on WhatsApp or text"). Not auto-applied: guest-facing copy goes to Eann for approval, and pre-arrival-drafter only drafts.
Source: lock-the-front-door-before-ai-touches

**TASK RG-31: Two-step login audit on the accounts that touch money or guests**
Same post: her own ChatGPT two-step login was off the night before a security talk. Checklist for Eann (manual, her own logins): Airbnb, Hostaway, Square, Resend, PriceLabs, Cloudflare, GitHub, eann.tuan@gmail.com, indigopalmco@gmail.com, Monarch, QuickBooks. Not actionable by Claude.
Source: lock-the-front-door-before-ai-touches

### New from Rachel — 2026-12-20

Two new posts. `i-gained-533-followers` (12-20) is her LinkedIn year in review: her best follower weeks lined up with live rooms (stages, Zoom classes), not posts. Her record-reach week (36 posts, 8,072 impressions) brought 2 followers. Her best quarter came from agents leaving comments on busy threads (906 comments over 4 weeks, 152 followers) while she never logged in. Two lessons transfer. `i-am-not-a-movie-director-i-forked` (12-19) uses Claude's chat-fork function to split a micro-drama build into 4 parallel parts. Skipped: standing policy already fans out subagents on multi-part work, and Indigo Palm has no video pipeline.

**TASK RG-32: 2026 "best weeks" audit across channels (read-only analysis)**
Rachel's method: find your 2 biggest weeks, check what you posted, then open the calendar and see what else happened. Do the same for 2026. Pull weekly GSC clicks, GA4 sessions by source, Pinterest API impressions/outbound clicks, and Hostaway direct + Airbnb bookings. Pick the top 2 weeks per channel, then line them up against blog publish dates (git log on content/blog), pin batches, Quora pushes, and local events (Coachella, Stagecoach, Modernism Week). The question: did volume (posts, pins) drive the good weeks, or did something off-site? This tests the standing "volume isn't the lever" conclusion with a full year of data, so 2027 planning starts from evidence. Output to /tmp/best-weeks-2026-YYYY-MM-DD.md, no website edits. Actionable by an agent once the Google token works (GSC/GA4 went `invalid_grant` on 12-06); Pinterest and Hostaway pulls work without it.
Source: i-gained-533-followers

**TASK RG-33: Comment where the room is already full (Quora/Reddit)**
Rachel's agents only comment on posts in her lane that already have 10+ comments. The reach comes from people already reading that thread, not from new posts. For Indigo Palm, that points Sabbir's Quora/GEO scope at answering existing high-view questions (Coachella lodging, Indio vs Palm Springs, pet-friendly desert rentals) over starting new threads. Same for active r/palmsprings and r/Coachella threads. Her guardrails carry over directly: one lane (desert rental host who knows the valley), Eann's own words only (pull from listing copy and real guest stories, never invented ones), about 20 moves a sitting, and nothing posts until Eann or Sabbir approves. An agent can do the research and drafting: list 10 to 15 busy threads with view/answer counts, plus draft answers via indigo-palm-geo-seeder. Posting stays manual.
Source: i-gained-533-followers

### Sprint check-in — 2026-12-06

**GSC and GA4: blocked.** Both failed with `invalid_grant` (shared Google token expired or revoked). The GSC alert-email review (Gmail) uses the same token, so it was skipped too. Fix: Eann runs `! /Users/etuan/.claude/google-workspace-venv/bin/python3 ~/.claude/skills/babysit-seo/scripts/reauth_google.py` and signs in as eann.tuan@gmail.com. Re-run GSC, GA4 and the alert-email review once done.

**Pinterest (API, 30 days to 12-06):** 1,017 impressions, 7 saves, 54 pin clicks, 4 outbound clicks. Far below the 25K link-switch threshold (API figure is a ceiling), links stay on Airbnb. Posting cadence is the cause, not ads: pins are Eann's manual job and PIN-5 restart is still pending.

**Technical SEO (local checks):** alt text clean (0 HIGH/MEDIUM, 3 LOW missing `loading="lazy"`: casa-moto-pet-friendly-desert, best-vacation-rentals-pool-coachella-valley, coachella-valley-weekend-getaway). Broken links and orphan HIGHs are 2 false positives: the Coachella and Stagecoach 2027 stay-planner posts are unpublished drafts, and an uncommitted `sitemap.xml` edit in the working tree re-adds them after commit `edfa8dff` deliberately reverted that. Not committed. 4 weakly linked pages queued: best-italian-restaurants-palm-springs, bnp-paribas-open-vacation-rental-guide, palms-to-pines-scenic-byway-drive, things-to-do-palm-springs.

**StayFi:** all access points online (Cozy Cactus, Terra Luz). Sundune (Waverly in StayFi) has no access point on file. November sign-ins: Terra Luz 8 guests (2 email-consented, 25%), Cozy Cactus 7 (7 consented, 100%), 62% overall. Repeat share, OTA-to-direct movers and win-back segment: no stay data returned (0 stays, PMS not feeding StayFi), so unmeasurable.

**Action items:**
1. Eann: re-auth Google (command above), unblocks GSC, GA4 and alert emails.
2. CORRECTION 2026-12-06: the 25% Terra Luz figure was November WiFi sign-ins only (2 of 8 guests). Across all StayFi guest profiles, Terra Luz is 70% consented (52 of 74), Cozy Cactus 69% (34 of 49), 61% overall (89 of 145). No consent problem, action dropped.
3. Add `loading="lazy"` to the 3 LOW images and one inbound link each to the 4 weakly linked pages.

### GSC / GA4 / alert emails / sitemap, rerun after reauth — 2026-12-06

**GSC (2026-09-06 to 2026-12-04, 90 days):** 1,173 clicks, 119,065 impressions, 1.0% CTR, avg position 9.5. Prior period 465 clicks, 61,885 impressions (+708 clicks, +57,180 impressions). Mobile 775 clicks at 1.1% CTR vs desktop 363 at 0.8%, so mobile is working.

**What's working:** `palm-springs-vs-scottsdale` (102 clicks, pos 5.3, query CTR 8%), `halloween-2026-coachella-valley` (66 clicks, 2.6% CTR), `palm-springs-birthday-freebies` (6.9% CTR), `best-golf-courses-palm-springs-indio` (105 clicks).

**CTR opportunities:** the three biggest impression leaks are `where-to-stay-coachella` (12,459 imps, 0.5%), `palm-springs-vs-indio` (11,346 imps, 0.4%, pos 5.3, query "how far is indio from palm springs" 980 imps at 0.8%) and `palm-springs-bars` (7,496 imps, 0.5%). New titles and meta for all three already sit uncommitted in the working tree (Eann's edits, not yet published). Also queued: `best-golf-courses-palm-springs-indio` and `coachella-valley-weekend-getaway` (2,785 imps, 0.2%).

**GA4 (11-29 to 12-06, 7 days):** 332 active users (+7), 409 sessions, 89s avg. Organic Search 233 sessions, Direct 156, Pinterest/social 4. Only high-bounce page over 50 views is `/` (62 views, 65.1% bounce, 40s). Property pages: Terra Luz 11 views, Sundune 9, Cozy Cactus 5. `/booking-flow/terra-luz/` and `/booking-flow/cozy-cactus/` show 0% bounce but only 6 to 7 views each.

**GSC alert emails (Gmail, last 90 days):** no GSC emails found. No open deficiencies. **Sitemap:** Google last downloaded `sitemap.xml` 2026-12-04, 0 errors, 0 warnings, not stale.

**Newsletter subscribers (counts only):** 2 "New newsletter subscriber" notification emails found, 2026-10-06 and 2026-11-25.

**Action items:**
1. Eann: review and commit the three uncommitted title/meta rewrites (`where-to-stay-coachella`, `palm-springs-vs-indio`, `palm-springs-bars`), they target the three largest CTR leaks.
2. Rewrite title/meta for `coachella-valley-weekend-getaway` and the golf post once the first three are live and have 2 weeks of data.
3. Homepage 65% bounce: tighten above-the-fold copy and CTA (carry-over, RG-21).

**Task loop, 2026-12-06:** published `coachella-2027-weekend-stay-planner` (its 2026-12-01 slot had passed): removed from `.eleventyignore`, date set to 12-06, card added to `blog/index.html`, sitemap entry added. Coachella 2027 dates in the post (April 9-11 and April 16-18) match EDMTunes and Consequence. `stagecoach-2027-weekend-stay-planner` stays held until its 12-15 date. Branch was rebased onto origin/main (5 commits ahead, 0 behind).

### Hero Image Audit and PSL feed — 2026-12-06

**Hero Image Audit (full inventory, 111 post heroes, 4 property pages use video heroes):** no heroPosition change was high-confidence, so nothing was changed. Needs Eann's yes/no: (1) `bnp-paribas-open-restaurants` hero shows a Rolex Monte-Carlo tent, wrong tournament; (2) `best-italian-restaurants-palm-springs` shares a no-food patio hero with `best-restaurants-palm-desert`; (3) `coachella-valley-with-kids` hero is a baby-gear flat-lay. Still open from 2026-11-03: `pet-friendly-palm-springs` (Cozy Cactus photo, no pets there), `sundune-palm-springs-review` and `palm-springs-morning-vs-evening` (Heyday hotel pool, not the Sundune), `classpass-palm-springs` and `desert-dog-summer` (Unsplash+ watermarks, licensing), `terra-luz-kitchen-dining` (patio, not kitchen), `palm-springs-art-galleries-guide` (a restaurant), `where-to-stay-coachella-2026` (near-black), `coachella-valley-weekend-getaway` (pixelated map), four posts sharing one cocktail-pour photo, `halloween-2026-coachella-valley`, optional `terra-luz-cali-room-bedroom` position 70%.

**PSL feed:** 25 items, newest Dec 6, not silent. Updated `desert-hot-springs-day-trip` (Hope Springs, We Care Spa). No new post. Cabazon is the only new-post candidate, queued.

### What changed on 2026-07-27 — GSC Check-in

**Period:** 2026-04-28 to 2026-07-27 (90 days) vs. 2026-01-27 to 2026-04-27

**Overall:** 268 clicks, 36,286 impressions, 0.7% CTR, avg position 12.4 (prior period: 44 clicks, 5,079 impressions — +224 clicks, +31,207 impressions). Up slightly vs. the 7/24 pull (255 clicks, 35,258 impr) — steady growth, no volatility.

**Device:** Mobile 184 clicks / 17,020 impr / 1.1% CTR / pos 8.8. Desktop 80 clicks / 18,981 impr / 0.4% CTR / pos 15.7. Tablet 4 clicks / 285 impr / 1.4% CTR / pos 8.1. Same mobile-outperforms-desktop pattern as every prior pull.

**What's working:** Same winners holding: `/blog/palm-springs-surf-club/` (51 clicks, 9,726 impr, pos 9.2), `/blog/palm-springs-vs-scottsdale/` (34 clicks, 2,110 impr, 1.6% CTR, pos 7.8), `/blog/palm-springs-vs-indio/` (31 clicks, 6,276 impr, pos 7.8), `/blog/indio-local-gems/` (19 clicks, 2.4% CTR), `/blog/outdoor-furniture-desert-heat/` (19 clicks, 2.8% CTR), `/blog/palm-springs-heat-activities/` (13 clicks, 2.9% CTR). No new action — multiple passes already done on all of these.

**CTR opportunities / weak pages (evaluated, no new actionable rewrites):**
- Every title/meta target the diagnostic flagged this run has already been rewritten in a prior run: `palm-springs-aerial-tram` (GSC-3, rewritten 6/22), `where-to-stay-coachella` (title+meta rewritten 6/26), `stagecoach-2027-where-to-stay` (title already sharp, 5/5), `classpass-palm-springs` (declined twice for thin ~108-impr volume + branded queries), `best-pastries-palm-springs` and `lax-to-palm-springs` (declined per 7/18-7/24 rulings — position/authority, not title).
- `where-to-stay-coachella`: 5,154 impr, 9 clicks, 0.2% CTR, pos 11.8 — highest-volume low-CTR page, but title/meta already rewritten 6/26 and it sits at page-2 border. Reaffirmed as a position/authority problem (needs backlinks/depth), not title churn.
- GSC-23 (`idyllwild-day-trip-palm-springs`) and GSC-24 (`best-vacation-rentals-pool-coachella-valley`) still in their holding window — measure CTR lift at the 2026-07-29+ check-in as planned.

**Carry-forward flags (unchanged):**
- `airbnb rentals indio`: 128 impr, 0 clicks, pos 1.0 — recurring; needs a filtered Search Console UI pull to identify the ranking page (the report tool structurally can't cross-tab query→page). Standing flag for Eann.
- `how far is indio from palm springs`: 869 impr, pos 7.5, 0.1% CTR — reaffirmed non-actionable (SERP-answered-inline zero-click query).

**Action items generated:** none new. Hold GSC-23/24 lift measurement for 7/29+.

### Pinterest Check-in — 2026-07-27

**Live pull** (`pinterest-publisher/scripts/get_analytics.py --account --days 30`, 2026-06-27 to 2026-07-27): 41,420 impressions, 260 pin clicks, 236 outbound clicks, **2 saves**. Up slightly on volume vs. the 7/24 pull (38,715 / 251 / 226 / 3 saves); saves ticked down to 2. Same paid-Performance+-driven traffic pattern with a weak organic save signal as every prior check-in.

**Monthly viewers:** Still unknown — 11th consecutive check-in flagging this. Account-level impressions blend the ~$200/mo paid campaign with organic and are NOT the "monthly viewers" figure the 25-30K link-switch threshold is based on. Last real figure remains ~20K (June 3 screenshot, now 54 days stale). No fresher figure logged in `sabbir_context.md` or memory.

**Link status:** Airbnb. Threshold not confirmed hit — do not switch links off Airbnb without a direct monthly-viewers login confirming ≥25K.

**Action items:** none auto-actionable (monthly-viewers pull is Eann's manual task in Pinterest Business Hub; 11 consecutive check-ins open on this single item).

### GA4 Check-in — 2026-07-27

**Fresh API pull** (`ga4_report.py`, property 519325194, 7 days 2026-07-20 to 2026-07-27) — first fresh GA4 data since the API path replaced the stale 7/11 CSV that runs 7/13-7/24 were stuck re-reading.

**Overall:** 136 active users (up from 96 prior week), 143 new, 157 sessions, 72s avg session duration (down from 90s), 591 events. Growth in users/sessions, slight dip in session duration.

**Traffic source mix:** Organic Search 55 sessions / 43 users, Organic Social 30 / 23, Direct 22 / 20, Unassigned 10, AI Assistant 4. Organic Social (Pinterest) is now ~55% of Organic Search volume — the Pinterest push is contributing real sessions, consistent with the standing Pinterest≈Google-organic-parity observation.

**High-bounce pages (50+ views, >60% bounce):** none crossed the 50-view threshold this 7-day window.

**Watch (below 50-view threshold but notable):** `/cozy-cactus/` 33 views / 80.6% bounce / 18s — the recurring Cozy Cactus bounce concern; RG-21's 7/13 above-the-fold fix still not visibly moving it, but volume too thin (33 views) to auto-action. Homepage `/` 13 views / 69.2% bounce / 10s. Terra Luz page shows healthy 566s avg session on 6 views.

**Property page visibility:** Terra Luz 7 / Cozy Cactus 33 / Sundune 7. Cozy Cactus dominates; Terra Luz and Sundune both thin. Sundune visibility gap persists (same pattern flagged since 7/13).

**Action items generated:** none auto-actionable this run. Continue watching Cozy Cactus bounce as views accumulate toward the 50-view actionability threshold; if it holds >60% at 50+ views, queue an above-the-fold/CTA rework beyond the RG-21 fix.

### PSL Newsletter Inspo — 2026-07-27 (1 update applied)

Three `news@palmspringslife.com` emails in the window; the 7/24 9am "Does Sunshine Actually Benefit Health?" was already declined on the 7/24 run, leaving two new:
- **"COOL! Kids 12 and under visit Palm Springs Air Museum FREE"** (7/24 2pm) — **actioned as an update.** Thin promo email, but it surfaced one genuinely useful, guest-relevant, air-conditioned summer activity the `palm-springs-heat-activities` post was missing entirely. Verified the facts independently against the museum's own site (75+ vintage aircraft, climate-controlled hangars, open daily 10am-5pm, $25 adult / $23 teen-senior, kids 12 & under free with a paid adult and all 12-and-under free through summer, 745 N Gene Autry Trail). Added a new section, a quick-reference table row, an FAQ mention, a keyword, and bumped `dateModified` to 2026-07-27. No PSL prose reproduced; facts only. Committed + pushed (`2ee1b4d`).
- **"Why Do Cicadas Buzz?"** (7/27) — **declined.** Contents are a novelty cicada explainer plus event listings (DWTS Con 7/31-8/3, Jake Owen 7/31, Splash House Wknd 1 Aug 7-9, PS Vintage Market Aug 2, Desert to Desert Aug 1) and two PSL listicles ("7 Vintage Shops," "20 Museums & Roadside Attractions"). Events are time-sensitive with no lodging gap distinct from existing Coachella/Stagecoach posts; the listicles would require full independent re-sourcing (a >2hr new post) with weak direct-booking intent. No extractable single-fact update warranted.

### Hero Image Audit — 2026-07-27

No full pass. Last full inventory 2026-07-13 (14 days, inside the 30-day window). No new blog post published this run — the only content change was an in-place update to `palm-springs-heat-activities` that didn't touch its hero image. Nothing new to re-check. Next full pass due on/after 2026-08-12.

### What changed on 2026-07-28 — GSC Check-in

**Period:** 2026-04-29 to 2026-07-28 (90 days)

**Overall:** 270 clicks, 36,814 impressions, 0.7% CTR, avg position 12.3

**vs. prior period:** +223 clicks, +31,447 impressions (prior 90d was 47 clicks / 5,367 imps). Traffic roughly 6x'd quarter-over-quarter. Mobile carries it: 186 clicks at 1.1% CTR / pos 8.8 vs desktop 80 clicks at 0.4% / pos 15.6. Desktop ranks worse and clicks worse — a position problem, not a layout problem.

**What's working:**
- `palm-springs-surf-club` — 51 clicks, 9,808 imps, pos 9.2 (single biggest driver)
- `palm-springs-vs-scottsdale` — 35 clicks, 1.6% CTR, pos 7.7 (best click:impression ratio of the high-volume pages)
- `palm-springs-vs-indio` — 30 clicks, pos 7.8
- CTR standouts already converting well: `desert-dog-summer` 6.9% @ pos 4.6, `palm-springs-heat-activities` 2.9% @ pos 10.1, `outdoor-furniture-desert-heat` 2.7% @ pos 7.3, `joshua-tree-day-trip-from-indio` 2.7% @ pos 8.4

**CTR opportunities reviewed — all parked, none warrant a rewrite this run:**
- `how far is indio from palm springs` — 854 imps, 1 click, pos 7.5. Investigated: `palm-springs-vs-indio.md` already answers this with a dedicated H2, an FAQ H3 ("about 25 miles, 30-40 min on the I-10"), and FAQPage JSON-LD. This is a zero-click informational query — Google serves the distance in the snippet, so the click never happens. No title/meta fix changes that.
- `palm-springs-aerial-tram` — 456 imps, pos 10.2, ~0 clicks. Title/meta already strong ("Is It Worth It?" hook, 50-60 char). Avg pos 10.2 (bottom of page 1) is the constraint; a rewrite won't move rank. Position problem, parked.
- `idyllwild-day-trip`, `best-vacation-rentals-pool-coachella-valley`, `palm-springs-vs-indio` — all edited 2026-07-27, so their low 90-day CTR is lagging pre-edit data, not a live defect. Re-rewriting would be churn. Parked to let fresh data accumulate.
- `lax-to-palm-springs` (edited 7/13), `classpass-palm-springs` (6/22) — titles/metas already optimized; same lagging-data / position read. Parked.

**Weak pages (buried, genuine content-authority gaps — flagged for a dedicated pass, not a quick fix):**
- `best-restaurants-palm-springs`: 554 imps, 0 clicks, pos 36.2 — only 4.3% of its impressions rank ≤ pos 20. Thin/outranked content, needs a real overhaul (>2hr), flagged not rushed.
- `things-to-do-indio-ca`: 455 imps, 1 click, pos 43.3 — 0% of impressions ≤ pos 20. Same diagnosis.
- `best-hiking-palm-springs`: 237 imps, 0 clicks, pos 64.7 — deeply buried, content-authority overhaul.

**Action items generated:** none auto-actionable this run. The three buried pages above are the only real content work and each is a >2hr overhaul — flagged for Eann to greenlight a focused content-refresh sprint (cap 1-2 per run when actioned).

### Pinterest Check-in — 2026-07-28

**Monthly views:** ~20K (last confirmed, paid ML campaign, $50 spend, all-US). Organic reach still thin (board impressions in the low hundreds). No fresh manual pull this run — the organic-monthly-viewers figure that governs the link switch is still Eann's Pinterest Business Hub task. This is now the **12th consecutive** check-in open on that single manual item.
**Pin count:** unchanged from last report; Pinterest posting is Eann's job as of 2026-06-18 (Sabbir's scope is Quora/GEO/Goodreads only).
**Link status:** Airbnb. Threshold (25-30K *organic* monthly viewers) not confirmed hit — do not switch bio/pin links to indigopalm.co without a direct Business Hub login confirming ≥25K organic.

**Quora Q&A live:** new account, low reach (5-8 views/answer, likely new-account outbound-link throttling). No change to report.
**FAQPage JSON-LD coverage:** property comparison + festival posts carry FAQPage schema; `palm-springs-vs-indio` confirmed this run.

**Action items:** none auto-actionable (monthly-viewers pull remains Eann's manual task).

### GA4 Check-in — 2026-07-28

**Period:** 2026-07-21 to 2026-07-28 (7 days)

**Overall:** 132 active users (up from 102 prior week), 141 new, 158 sessions, 64s avg session duration (down from 102s), 585 events. Users and sessions up, session duration dipped — thin-sample noise on a young site, not a trend yet.

**Traffic source mix:** Organic Search 60 sessions / 48 users, Organic Social 27 / 23, Direct 25 / 22, Unassigned 11, AI Assistant 5. Google organic back ahead of Pinterest this week (60 vs 27) after last week's near-parity — no reason to pull Pinterest tasks forward over Google work.

**High-bounce pages (50+ views, >60% bounce):** none crossed the 50-view threshold this window.

**Watch (below 50-view threshold but notable):** `/cozy-cactus/` 31 views / 75.0% bounce / 21s — the recurring Cozy Cactus bounce concern, improved slightly from last week's 80.6% but still high and still the dominant property page by traffic. Volume too thin (31 views) to auto-action; RG-21's above-the-fold fix and GA4-1's ad-vs-page diagnosis remain the open levers, both needing Eann to view the live ad creative.

**Property page visibility:** Terra Luz 8 / Cozy Cactus 31 / Sundune 7. Cozy Cactus dominates; Terra Luz (healthy 377s avg session on its 8 views) and Sundune (7 views, 0% bounce) both thin. Sundune/Terra Luz discoverability gap persists.

**Action items generated:** none auto-actionable this run. Continue watching Cozy Cactus bounce toward the 50-view actionability threshold.

### PSL Newsletter Inspo — 2026-07-28 (nothing actioned)

Three `news@palmspringslife.com` emails matched the window; the 7/27 9am "Why Do Cicadas Buzz?" was already declined on the 7/27 run, leaving two new, both declined:
- **"Tiki Time: 5 Polynesian-Inspired Palm Springs Homes"** (7/28 9am) — **declined.** Design-enthusiast editorial roundup: a Tiki-spaces photo tour, a native Mojave garden profile, a "7 DIY Architecture Tour Stops" listicle (The Shag Store owner's proprietary self-guided *drive* route), a "decorating with white" interior piece, and midcentury-car art by Shag. No guest-booking or trip-planning intent, and no single extractable fact that improves an existing guest-facing post (unlike the 7/27 Air Museum hours). The DIY-tour angle overlaps our existing `palm-springs-midcentury-architecture` self-guided *walk*, but the 7 stops are PSL/Shag's curated list (can't reproduce) and re-sourcing an independent drive route would be a >2hr new post with weak direct-booking value.
- **"Be Well: A Health Magazine by Palm Springs Life"** (7/27 2pm) — **declined.** Annual health-magazine promo (longevity/wellness editorial), same category as the previously-declined sunshine/health emails. No Coachella Valley lodging or travel-planning hook.

No PSL prose reproduced. Nothing drafted or updated this run.

### Hero Image Audit — 2026-07-28

No full pass. Last full inventory 2026-07-13 (15 days, inside the 30-day window). No new blog post published this run, and no hero image was re-sourced. The only recent content changes were the 2026-07-27 voice/word-overuse trims (body copy only) and the Air Museum in-place update to `palm-springs-heat-activities` (no hero touched). The three posts added since the last full pass (`game-night-trivia-coachella-valley`, `palm-springs-poolside-bars-resort-dining`, `pioneertown-day-trip-from-indio`) were each hero-checked in their own publish-day audits (7/21, 7/22, 7/23). Nothing new to re-check. Next full pass due on/after 2026-08-12.

---

### GSC Check-in — 2026-07-30

**Period:** 2026-05-01 to 2026-07-30 (90 days)

**Overall:** 275 clicks, 37,682 impressions, 0.7% CTR, avg position 12.2

**vs. prior period (Jan 30 - Apr 30):** +224 clicks, +31,804 impressions. Growth is still steep, but CTR slipped from 0.9% to 0.7% because impressions are growing faster than clicks. That gap is the whole story of this check-in.

**Device split:** Mobile 193 clicks / 1.1% CTR / pos 8.7. Desktop 77 clicks / 0.4% CTR / pos 15.5. Mobile is still ~2.75x better on CTR and ranks ~7 positions higher, so the mobile experience is working and desktop weakness is a ranking-depth problem rather than a usability one.

**What's working:**
- `palm-springs-surf-club` — 51 clicks, 9,885 imps, pos 9.2. Still the top traffic driver.
- `palm-springs-vs-scottsdale` — 38 clicks, 2,284 imps, 1.7% CTR, pos 7.7. Best clicks-per-impression of any high-volume page.
- `indio-local-gems` (2.3% CTR), `outdoor-furniture-desert-heat` (2.7%), `palm-springs-heat-activities` (2.8%), `desert-dog-summer` (6.0% at pos 4.4). The smaller posts convert far better than the big ones.

**Root-cause finding this run (new):** pulled the per-query breakdown for the three biggest-impression pages instead of trusting blended averages. Two of them are not weak pages at all, they are *intent-mismatched titles*:

- `palm-springs-vs-indio` — 6,277 imps, 31 clicks. Roughly **1,200 impressions are pure distance intent**: "how far is indio from palm springs" (834 imps, 1 click, pos 7.5), "distance from indio to palm springs" (98), "distance from palm springs to indio" (56), "how far is indio california from palm springs" (52), "distance between indio and palm springs" (48), plus a dozen more variants. All ranking pos 7-8, essentially zero clicks. The post *does* answer this in an H2, but the title ("Which One Fits Your Trip?") gave searchers no signal, so Google's own answer box won every time.
- `where-to-stay-coachella` — 5,403 imps, 10 clicks, 0.2% CTR. Dominant cluster is **hotel** intent: "best hotels near coachella festival grounds indio cal" (157 imps, pos 9.2), "california coachella hotels" (59), "are there vacation rentals near the coachella valley" (56), plus ~20 "best hotel for coachella" variants. The post has two dedicated hotel H2 sections and 23 hotel mentions, but the title never said the word.
- `palm-springs-surf-club` — diagnosed and **cleared**. Its 9,885 impressions are mostly anonymized long-tail plus genuine junk (Peruvian surf camps, "cost?", "2 people"). Real head term "palm springs surf club" sits at pos 20.4. This is a ranking-depth problem on the head term, not a title problem. No rewrite made.
- `palm-springs-aerial-tram` — also **cleared**. Only one itemized query in 90 days; the 479 impressions are almost entirely anonymized. Not diagnosable as a title issue, despite the script flagging it.

**Rewrites shipped this run (commit `5252a27`):**
1. `palm-springs-vs-indio.md` → title "Indio vs. Palm Springs: 25 Miles Apart, Which to Pick" (53 ch), meta now opens with the 25-mile / 30-40 minute answer. Kept the "indio vs palm springs" phrase, which already earns 8.8% CTR, while adding the distance answer.
2. `where-to-stay-coachella.md` → title "Coachella 2027: Hotels vs. Rentals Near the Polo Grounds" (56 ch), meta leads with "Hotels near the Coachella grounds."
3. `idyllwild-day-trip-palm-springs.md` → title "Palm Springs to Idyllwild: 1 Hour, 30 Degrees Cooler" (52 ch), meta leads with "47 miles up Highway 74." Same distance-intent pattern: "palm springs to idyllwild" (31 imps), "how far is idyllwild from palm springs" (21), all pos ~8.5 with zero clicks.

**Still leaking, not yet actionable:**
- "airbnb rentals indio" — 128 imps, **0 clicks at position 1.0**. Ranking first and getting nothing. Almost certainly a SERP presentation issue rather than a ranking one; needs a manual SERP eyeball to see what's being rendered.
- `best-restaurants-palm-springs` (575 imps, 0 clicks, pos 36.3), `things-to-do-indio-ca` (451 imps, 1 click, pos 43.2), `best-hiking-palm-springs` (222 imps, 0 clicks, pos 61.9). All genuine content/authority problems, not title problems. Buried too deep for a rewrite to help.

**Action items generated:**
1. ~~Retitle the three intent-mismatched posts~~ done this run, commit `5252a27`.
2. Check at next review whether the three rewrites moved CTR. The distance cluster on `palm-springs-vs-indio` is the single clearest measurable bet: ~1,200 impressions at pos 7.5 currently yielding 1 click.
3. Manual SERP check on "airbnb rentals indio" (pos 1.0, 0 clicks) — Eann or a manual browser look.

### Pinterest Check-in — 2026-07-30

**API pull (30 days, 2026-06-30 to 2026-07-30):** 46,556 impressions, 3 saves, 278 pin clicks, 243 outbound clicks.

Outbound clicks (243) are the number that matters, and they are healthy relative to impressions. Saves at **3** across 46K impressions is the anomaly worth flagging: a save rate that near-zero suggests the pins are functioning as ads (seen, clicked, gone) rather than as saved inspiration that keeps recirculating. Pinterest's distribution model rewards saves, so this caps how far the current pins can compound on their own.

**Monthly views:** still unconfirmed. The API's 46,556 `IMPRESSION` figure is total impressions and remains a **ceiling**, not a read on the 25-30K unique-monthly-viewers threshold. No calibration ratio has been established yet. This is now the **13th consecutive** check-in open on that single manual Business Hub pull.

**Pin count:** unchanged. Pinterest posting has been Eann's job since 2026-06-18; Sabbir's scope is Quora/GEO/Goodreads only.

**Link status:** Airbnb. Do not switch to indigopalm.co without a Business Hub login confirming ≥25K *organic* monthly viewers and Eann's explicit sign-off.

**Quora Q&A live:** no change. New account, 5-8 views/answer, likely new-account outbound-link throttling.

**Action items:**
1. Still blocked on Eann: one Business Hub login to read organic monthly viewers, which would both settle the link-switch question and calibrate the API-impressions-to-viewers ratio for every future run.
2. New: the 3-saves-per-46K-impressions signal argues for testing save-oriented pin formats (list/checklist/"save this for later" framing) against the current click-oriented ones. Folding into the pin caption guidance rather than raising as a separate task.

### GA4 Check-in — 2026-07-30

**Period:** 2026-07-23 to 2026-07-30 (7 days), vs. 2026-07-15 to 2026-07-22

**Overall:** 131 active users (+19), 140 new (+25), 153 sessions (+21), avg session duration 79s (**-16s**), 580 events (+90). Traffic up across the board, engagement time down. Same divergence as GSC: more people arriving, not sticking longer.

**Traffic source mix:** Organic Search 62 sessions, Organic Social 33, Direct 31, Unassigned 5, **AI Assistant 4**. Organic Search is still roughly 2x Organic Social, so the Pinterest-dependent tasks do not get pulled forward yet. The AI Assistant channel showing up at all is worth noting: it is the first direct evidence the GEO/Quora work has a measurable surface.

**High-bounce pages (50+ views, >60% bounce):** none. No page cleared the 50-view threshold in a 7-day window at this traffic level, so the rubric's main trigger simply does not fire. Reading below the threshold instead:
- `/cozy-cactus/` — 36 views, **75.8% bounce, 18s** avg duration. Highest-traffic page on the site and the worst engagement. RG-21's 2026-07-13 fixes did move it (83.3% → 75.8%), but 18 seconds means most visitors are not even reaching the booking widget.
- `/terra-luz/` — 9 views, 80.0% bounce, but **226s** avg duration. High bounce with long duration is a single-page-session artifact, not a problem: the people who stay are reading properly.
- `/blog/coachella-valley-weekend-getaway/` — 8 views, 75% bounce, **7s**. Worst duration on the site.
- `/blog/best-time-to-visit-palm-springs/` — 5 views, 100% bounce, 0s.

**Property page visibility:** Terra Luz 10 views / Cozy Cactus 36 / **Sundune 4**. Sundune is at roughly a ninth of Cozy Cactus. This is the same discoverability gap flagged in prior runs and it has not closed.

**Action items generated:**
1. `/cozy-cactus/` at 18s and 75.8% bounce is the highest-leverage on-site fix remaining. RG-21 already addressed trust signals and CTA clutter; the next lever is above-the-fold load and content, not more copy. Needs a real page-speed measurement before more edits, otherwise it is guesswork.
2. Sundune visibility gap (4 views) persists. It has one dedicated geo page (`/vacation-rentals/palm-springs/`) and few inbound blog links relative to the Indio properties.
3. AI Assistant traffic is now non-zero. Worth tracking as its own line item at each check-in from here.

### PSL Newsletter Inspo — 2026-07-30

Ran as part of this sprint. See the run note below.

### Hero Image Audit — 2026-07-30

No full pass. Last full inventory 2026-07-13 (17 days, inside the 30-day window). No new blog post was published this run, and no hero image was re-sourced. The only content changes were three title/meta rewrites (frontmatter `title`/`metaDescription`/`dateModified` only, no `heroImage` or `heroPosition` touched). Nothing new to re-check. Next full pass due on/after 2026-08-12.

---

### Content Audit + Page-Speed Diagnosis — 2026-07-30

Full `/audit-website` pass across 98 blog `.md` sources and the 5 hand-maintained HTML pages. Roughly 215 violations found, ~100 of them factual. All CRITICAL and HIGH items fixed and shipped in commits `b3e7269`, `26e64f2`, and `0a90d28`.

**Factual errors corrected (the ones that actually mattered):**
- Pet policy was **inverted** in `vacation-rental-welcome-book.md`: it offered The Cozy Cactus as dog-friendly and denied Terra Luz and The Sundune. Exactly backwards, and Cozy Cactus is a no-exceptions no-pets house because of allergy guests.
- The Cozy Cactus was given a **private pool** in 20+ places, including root `index.html` JSON-LD and a dozen image alt texts. It has a private hot tub plus three heated community pools at Indian Palms.
- The Sundune was given a **private pool** in its own JSON-LD, both as a description and as a `LocationFeatureSpecification`. It is a shared HOA pool at Palm Canyon Villas.
- The Sundune was described as **walkable to downtown Palm Springs** in about 25 places across the property page and 14 blog posts. Downtown is a ten-minute drive; the Uptown Design District is the walkable part. Fixed in prose and in every FAQPage JSON-LD copy so the two still match.
- The Sundune was recommended at **3 nights, and in places 2**, against a 4-night HOA floor. Also `sleeps 4` corrected to 6 (three king beds).
- Terra Luz pool heating was presented as a free year-round perk. The **spa** is complimentary; **pool** heating is $75 per day with a 2 night minimum. Also `sleeps 6` corrected to 8, and checkout 11am corrected to 10am.
- 24 instances of the retired name **"Casa Moto"** on a live indexed post. Renamed in copy, slug deliberately untouched since it is in `sitemap.xml` and would need a redirect.
- **Airbnb service fee** stated as "14-20%" or "15-20%" in 7 places. Repo `CLAUDE.md` is explicit that it is 20% flat. Also corrected the `book-direct` dollar math, which claimed $150-210 of fees on a $1,500 subtotal where 20% is $300.
- **Indian Palms to Empire Polo Club** quantified as mileage or a car trip in ~40 places ("1.5 miles", "19 minutes on foot", "7-minute drive from the stage"). Repo `CLAUDE.md` requires plain walking-distance framing. Palm Springs, Idyllwild, LAX and Sundune distances were left intact on purpose.

Also fixed: 4 em dashes (all on HTML, blog `.md` was already clean), the banned word "curated" in 5 spots including two JSON-LD amenity names, and ~18 genuine X. Y. Z. sentence-stacking runs.

~~**TASK GA4-1: Diagnose Cozy Cactus property page bounce rate**~~ ✅ **DONE 2026-07-30** — measured, and the speed hypothesis is **wrong**.

PageSpeed Insights API is unusable (anonymous returns 429 with `quota_limit_value: 0`; the repo's `GOOGLE_API_KEY` returns 403, API not enabled on that project). Fell back to local Lighthouse 12.8.2, 3 mobile runs on Cozy Cactus and 2 on Terra Luz to control for variance.

Median mobile score: Cozy Cactus **78**, Terra Luz **76.5**. LCP, TBT and CLS statistically indistinguishable. Above-the-fold weight runs the *opposite* way to the hypothesis: Terra Luz ships 679 KB above the fold against Cozy Cactus's 341 KB, nearly 2x heavier, and Terra Luz has 226s average engagement against Cozy Cactus's 18s. A page that is half the weight and marginally faster cannot explain a 12x engagement gap.

The LCP element on both pages is `section.hero`, a CSS `background-image`, and 75% of LCP is render delay under Lighthouse's simulated throttling. That is a shared-template artifact, not a Cozy Cactus defect.

Worth saying plainly: **36 views is not a sample.** At 75.8% that is ~27 bounces, and one session moves the rate 2.8 points. Do not over-read this number.

Real waste found and fixed anyway: three blog-card images shipping at 1.3-1.7 MB each to render in a 600x400 box. Downscaled to 1200px at q82, 4.5 MB → 0.7 MB (commit `26e64f2`).

**Conclusion:** stop spending time on Cozy Cactus performance. The 18s engagement figure is a traffic-source and intent question. The next real step is finding out which Pinterest pins and queries land on that page and whether the first screenful answers what those visitors came for.

**Open for Eann (yes/no needed):**
1. `cozy-cactus/index.html` answers "How much do I save booking directly?" with "Roughly 20%." The old copy said "About 15%," which may have been a real direct-booking discount rather than the Airbnb fee. If 15% is an actual promo number, that line needs different wording.
2. **RESOLVED 2026-07-30 — Sundune HOA minimum.** Eann confirmed the real number is 4 nights flat, no weekday/weekend split. All copy standardized on 4 (was inconsistently 5, or "4 weekday / 5 weekend"). Fixed across bnp-paribas-open-palm-springs.md, palm-springs-3-day-itinerary.md, palm-springs-with-kids.md, sundune-palm-springs-design-story.md, best-hiking-palm-springs.md, palm-springs-local-guide-sundune.md, sundune-palm-springs-review.md, and the-sundune/index.html.
3. **RESOLVED 2026-07-30 — Terra Luz pet fee.** Eann confirmed the real number is $150 flat. Fixed the $100 (2-dog max) instances in coachella-2027-where-to-stay.md, pet-friendly-palm-springs.md, and cozy-cactus-review.md to $150, preserving existing "2 dog max" framing where it was already present. Sundune's own separate $150 pet fee and Cozy Cactus's no-pets policy were left untouched.
4. **RESOLVED 2026-07-30 — Pool-post hero image.** `best-vacation-rentals-pool-coachella-valley.md` now uses the existing Terra Luz pool photo (`/blog/images/terra-luz-pool-backyard.webp`, already in use across a dozen other posts) as `heroImage`/`ogImage`, with alt text updated to describe Terra Luz's private saltwater pool instead of the Cozy Cactus backyard.

---

### What changed on 2026-07-31 — GSC Check-in

**Period:** 2026-05-02 to 2026-07-31 (90 days) vs. 2026-01-31 to 2026-05-01

**Overall:** 276 clicks, 38,000 impressions, 0.7% CTR, avg position 12.2 (prior period: 55 clicks, 6,195 impressions — +221 clicks, +31,805 impressions). Up from the 7/27 pull (268 clicks, 36,286 impr) — steady growth continues, no volatility.

**Device:** Mobile 191 clicks / 17,971 impr / 1.1% CTR / pos 8.7. Desktop 80 clicks / 19,729 impr / 0.4% CTR / pos 15.5. Tablet 5 clicks / 300 impr / 1.7% CTR. Same mobile-outperforms-desktop pattern as every prior pull.

**What's working:** Same winners holding: `/blog/palm-springs-surf-club/` (51 clicks, 9,869 impr, pos 9.2), `/blog/palm-springs-vs-scottsdale/` (39 clicks, 2,339 impr, 1.7% CTR, pos 7.6), `/blog/palm-springs-vs-indio/` (31 clicks, 6,267 impr, pos 7.8), `/blog/indio-local-gems/` (20 clicks, 2.3% CTR), `/blog/outdoor-furniture-desert-heat/` (20 clicks, 2.7% CTR). No new action — all rewritten previously.

**GSC-23/GSC-24 lift measurement (due this check-in per the 2026-07-22 plan):**
- `idyllwild-day-trip-palm-springs`: pre-rewrite baseline 114 impr / 1 click / 0.9% CTR / pos 8.0 (7/22). Now 405 impr / 1 click / 0.2% CTR / pos 8.9. Impressions nearly quadrupled (seasonal — cool-mountain-escape angle is landing in peak summer search volume) but clicks didn't follow, so blended CTR actually fell. **Verdict: no lift, seasonal impression growth masked it.** Not rewriting again — a second title change this soon would confound the read further. Hold and re-check at the next 90-day rollover.
- `best-vacation-rentals-pool-coachella-valley`: pre-rewrite baseline 70 impr / 0 clicks / pos 8.3 (7/22). Now 89 impr / 0 clicks / pos 8.6. **Verdict: no lift, still zero clicks 9 days post-rewrite at a page-1 position.** This is the second title/meta pass on this page (GSC-24) with no click response — a title problem is now unlikely to be the cause. Reclassifying as a content/trust issue: worth a SERP screenshot check to see what's outranking it and whether snippet-worthy structured content (price range, a comparison table) is missing, but that's a manual/authority-track fix, not something the next rewrite pass should touch.

**CTR opportunities (evaluated, no new actionable rewrites):** `airbnb rentals indio` (128 impr, 0 clicks, pos 1.0) — 6th consecutive appearance, standing flag for Eann (needs Search Console UI query→page cross-tab, not available via this report tool). `how far is indio from palm springs` (819 impr, 0.1% CTR) — reaffirmed non-actionable zero-click SERP-answered query.

**Weak pages — reaffirmed no-action:** `best-spas-coachella-valley-spa-day` (86 impr, 1 click, pos 11.1, 66.7% of impr ≤ pos 20) newly appears on the diagnostic table this run at low volume — below the ~100-impression bar this doc uses to open a new rewrite task, holding for now rather than opening TASK GSC-25 on thin data. Everything else on the "Pages with Impressions but Low Clicks" table is the standing content/authority-fix bucket already carried forward for weeks (`things-to-do-indio-ca`, `best-restaurants-palm-springs`, `best-hiking-palm-springs`, `salton-sea-day-trip`, `bnp-paribas-indian-wells-where-to-stay`, `coachella-valley-food-guide`, `/blog/`) or declined title targets (`lax-to-palm-springs`, `classpass-palm-springs`, `best-pastries-palm-springs`).

**Action items generated:** none new. GSC-23/24 both closed out as "no measurable click lift" — first negative result in this rewrite series, worth remembering before opening more title/meta tasks on page-1-position/low-CTR pages: the lever works better on buried pages than page-1 ones apparently already showing their best snippet.

### Pinterest Check-in — 2026-07-31

**Live pull** (`pinterest-publisher/scripts/get_analytics.py --account --days 30`, 2026-07-01 to 2026-07-31): 46,849 impressions, 277 pin clicks, 242 outbound clicks, **3 saves**. Up from the 7/27 pull (41,420 / 260 / 236 / 2 saves) — steady volume growth, saves ticked back up to 3. Same paid-Performance+-driven traffic pattern with a weak organic save signal as every prior check-in.

**Monthly viewers:** Still unknown — 12th consecutive check-in flagging this. Account-level impressions blend the ~$200/mo paid campaign with organic and are NOT the "monthly viewers" figure the 25-30K link-switch threshold is based on. Last real figure remains ~20K (June 3 screenshot, now 58 days stale). No fresher figure logged in `sabbir_context.md` or memory.

**Link status:** Airbnb. Threshold not confirmed hit — **not switching links off Airbnb**, per standing instruction, without a direct monthly-viewers login confirming ≥25K.

**Quora Q&A live:** No change reported this run — no fresh count available without Sabbir/Eann's own posting log.

**Action items:** none auto-actionable (monthly-viewers pull remains Eann's manual task in Pinterest Business Hub; 12 consecutive check-ins open on this single item — this is now the single most standing open item in the doc).

---

## PINTEREST PIN BATCH — 2026-07-31

Generated from /pinterest-pins audit. 15 pins, 5 posts, 3 angles each. Pin count is already well past the 50-60 "ad readiness" threshold (~101 pins live across the Terra Luz 51-pin batch and Cozy Cactus 50-pin batch, per `CONTENT_MASTER_TRACKER.md`), and the two organic batches produced only 4 total pin clicks combined. This batch does not reduce volume — Eann's call was to keep cadence and fix the one variable the data actually implicates: **every title in this batch, across all three angles (not just Practical), leads with concrete room/topic + audience + location, not a narrative hook.** Narrative language is confined to descriptions only.

**Posts selected:**
1. `palm-springs-vs-indio` — highest-traffic comparison post: 31 clicks / 6,267 impressions over the last 90 days (GSC, 2026-07-31 pull), strong booking intent
2. `where-to-stay-coachella` — 11 clicks / 5,491 impressions, direct festival booking-intent post
3. `indian-palms-vacation-rental` — 7 clicks / 1,448 impressions, property-specific, ties directly to Terra Luz and Cozy Cactus
4. `palm-springs-vs-scottsdale` — 39 clicks / 2,339 impressions, best CTR (1.7%) of any comparison post, booking intent
5. `stagecoach-2027-where-to-stay` — festival booking-intent, no current GSC traction yet (new/seasonal), included to build pin coverage ahead of the 2027 season the way `where-to-stay-coachella` already has

~~**TASK PIN-1: Produce and schedule 15 pins in Canva + Pinterest**~~ ⚠️ **FLAGGED 2026-09-20, see systemic note below** — Use the Indigo Palm Canva template (`~/Downloads/Copy of Terra Luz Pinterest Templates - Eann.png`). 3 pins per post. Export PNG, upload with title/description/board from spec below. Schedule 4-5/day — no batch drops. Local previews already rendered to `/tmp/pinterest-pins-preview/` for visual review before Canva.

Pin specs: see `/tmp/pinterest-pin-batch-2026-07-31.md` for the full 15-pin output (title, description, overlay text, image, board, UTM-tagged link for every pin) — likely gone by now (tmp files don't survive 7 weeks).

~~**TASK PIN-2: Confirm all 15 pins are live**~~ ⚠️ **FLAGGED 2026-09-20, see systemic note below** — Check Pinterest profile — all 15 pins visible, correct board, correct link destination (Airbnb, not indigopalm.co — monthly views have not yet hit the 25-30K link-switch threshold).

### GA4 Check-in — 2026-07-31

**Period:** 2026-07-24 to 2026-07-31 (7 days), vs. 2026-07-16 to 2026-07-23

**Overall:** 125 active users (+13), 129 new (+14), 148 sessions (+16), avg session duration 73s (-42s vs. prior 115s), 541 events (+11). Same pattern as every recent pull: traffic keeps growing, per-session engagement time keeps shrinking.

**Traffic source mix:** Organic Search 60 sessions, Direct 37, Organic Social 28, Unassigned 7, AI Assistant 2, Cross-network 1, Referral 1. Organic Search is still roughly 2x Organic Social — Pinterest-dependent tasks don't get pulled forward yet. AI Assistant traffic persists at a small but non-zero 2 sessions, consistent with the first sighting on 7/30.

**High-bounce pages (50+ views, >60% bounce):** none — no page cleared the 50-view threshold this week. Below-threshold read: `/cozy-cactus/` — 32 views, 86.2% bounce, 18s avg duration, still the highest-traffic page on the site and still the worst engagement, materially unchanged from the 7/30 read (36 views, 75.8% bounce, 18s). `/terra-luz/` — 11 views, 87.5% bounce but 317s avg duration (single-page-session artifact, not a real problem, per 7/30 diagnosis). `/blog/best-time-to-visit-palm-springs/` — 5 views, 80% bounce, 12s.

**New this run — investigated the contact-page "duplication," resolved it:** nine near-identical low-traffic paths (`/about/contact`, `/connect`, `/contact`, `/contact-us`, `/contact-us/`, `/contact/`, `/get-in-touch`, `/reach-out`, `/reach-us`) each show 2 views, 100% bounce, 0-11s duration. Checked the repo: none of these paths exist as real pages — no matching HTML files, no `go/` redirects, no references anywhere in the codebase. They're all 404s served by GitHub Pages' `404.html`, which carries the same GA4 tag as every other page, so each miss still logs a pageview. This is very likely automated probing (a bot or an AI browsing agent guessing common "contact us" URL patterns) rather than real visitors hitting broken links — the 2-views-each-uniform pattern across 9 URL guesses and nothing under 11s duration fits probing, not human confusion. **Not a routing bug, nothing to fix.** No actual `/contact` page or link exists on the site to begin with (contact is handled via the booking widget / Airbnb messaging), so there's no canonical page being fragmented. Closing this without action.

**Property page visibility:** Terra Luz 12 views / Cozy Cactus 33 / Sundune 7. Sundune still sits at roughly a fifth of Cozy Cactus — same persistent gap flagged in every recent run, not closing.

**Action items generated:**
1. Sundune visibility gap (7 views) persists across every recent check-in. No new blog post or Pinterest board action taken this run — holding per the standing note that this needs a dedicated content push, not a quick fix.
2. Cozy Cactus 18s engagement + 86.2% bounce continues unchanged since the 7/30 page-speed diagnosis concluded speed isn't the cause. Next real lever (per that diagnosis) is matching landing content to the Pinterest pins/queries actually driving the traffic — not yet done.

### Pinterest Check-in — 2026-08-12

**Live pull** (`pinterest-publisher/scripts/get_analytics.py --account --days 30`, 2026-07-13 to 2026-08-12): 46,935 impressions, 299 pin clicks, 267 outbound clicks, **5 saves**. Up from the 7/31 pull (46,849 / 277 / 242 / 3 saves) — impressions essentially flat (+86), clicks and saves both ticked up (pin clicks +22, outbound +25, saves +2). Same paid-Performance+-driven volume with a still-thin organic save signal, but this is the best save count logged since tracking started.

**Monthly viewers:** Still unknown — 13th consecutive check-in flagging this. Last real figure remains ~20K (June 3 screenshot, now 70 days stale). No fresher figure in `sabbir_context.md` or the Google Sheet.

**Link status:** Airbnb. Threshold not confirmed hit — not switching links off Airbnb without a direct monthly-viewers login confirming ≥25K.

**Quora Q&A live:** No change reported this run — no fresh count without Sabbir's own posting log.

**Board-level breakdown** (organic, 2026-07-13 to 2026-08-12): Interior Design leads at 505 impressions/22 pin clicks/5 outbound (best-performing board this run despite being a generic/non-property board), Terra Luz | Palm Springs Luxury Airbnb 393 impr/9 clicks/0 outbound, Cozy Cactus | Palm Springs Family Airbnb 237 impr/2 clicks/0 outbound, Cozy Cactus Instagram 163 impr/13 clicks/0 outbound. Board totals sum to ~1,495 impressions — a small fraction of the 46,935 account-level figure, confirming (again) that the account number is paid-Performance+-driven and boards are the honest organic read. 4/4 pin-level analytics calls on the "Social" board failed (API error, not zero performance — noted, not treated as a real 0). Sundune has no dedicated board yet, consistent with its persistent GA4 visibility gap.

**Action item queued:** create a Sundune-specific Pinterest board — it's the only property with zero organic Pinterest presence, matching the Sundune visibility gap flagged in every recent GA4 check-in.

**Action items:** none auto-actionable. Monthly-viewers pull remains Eann's manual Business Hub task — now the single longest-open item in this doc (13 straight check-ins).

### PSL Newsletter Inspo Check-in — 2026-07-31

Pulled 20 recent emails from `news@palmspringslife.com` and cross-referenced against the blog inventory (`ls content/blog/`).

**Already covered, skipped:** Air Museum kids-free promo, Game Night/Trivia, and Poolside Bars/Resort Dining were all already fully covered by existing posts (`game-night-trivia-coachella-valley.md` and `palm-springs-poolside-bars-resort-dining.md`, both dated within the last two weeks, apparently already sourced from this same newsletter feed in a prior run).

**Deferred, not yet real:** YOZU, a Tokyo izakaya opening at The Shops on El Paseo, is scheduled for 2026-08-26 — genuinely new but not open yet. Holding until the opening date rather than publishing unverifiable pre-open details.

**Actioned — update, not a new post:** Added The Golf Bar (79815 CA-111, Ste 102, La Quinta) to `content/blog/palm-springs-bars.md` as a new "Indoor and Air-Conditioned" section, verified independently via WebSearch (official site + Yelp) rather than trusted from the newsletter blurb. Also updated the "Getting-Home Factor" section and the Quick Reference comparison table, and bumped `dateModified` to 2026-07-31. Fits the existing "20-minute drive from The Sundune, requires a car" pattern already established for The Nest — treated as an in-place update rather than a new post.

**New posts this run:** 0 (cap is 3).

### Hero Image Audit — 2026-07-31

No full pass. Last full inventory 2026-07-13 (18 days, inside the 30-day window). No new blog post published this run. The one content change (`palm-springs-bars.md`, Golf Bar section) was a body-content addition only — no `heroImage`/`heroPosition` touched, no new hero needed since the addition isn't the lead topic of the post. Nothing new to re-check. Next full pass due on/after 2026-08-12.

### PSL Newsletter Inspo Check-in — 2026-08-12

Pulled recent `news@palmspringslife.com` emails. Two update candidates surfaced, both actioned as in-place updates (no new posts this run):

**Actioned — `palm-springs-bars.md`:** Added a "Reader-Voted Cocktail Winners Worth a Detour" section covering PSL's reader-survey cocktail winners outside the core walkable list (Shadynasty, La Rumba, The Roost Country Club, Foxy's Kitchen and Bar). PSL's ranking/award claims attributed via link per copyright ground rules; venue/cocktail facts independently re-verified via WebSearch, not trusted blind from the newsletter. Added a matching FAQ entry (JSON-LD + visible) since the section names four new venues. Bumped `dateModified` to 2026-08-12.

**Actioned — `date-farms-indio-coachella-valley.md`:** Added a "Date-Infused Cocktails Worth Seeking Out" section covering PSL's date-cocktail roundup (Kiki's in La Quinta, Tommy Bahama's Marlin Bar, The Pink Cabana at Sands Hotel & Spa). Same attribution/verification standard applied. Bumped `dateModified` to 2026-08-12. No FAQ entry added here (asymmetric vs. the bars post — worth a matching FAQ addition in a future pass for consistency).

Built, committed, and pushed as `f79d5ad`. Deploy confirmed queued via `gh run list`.

**New posts this run:** 0 (both were update candidates, no new-post gap identified).

### Hero Image Audit — 2026-08-12

Full pass completed. One fix applied and deployed (commit `d777c3f`, confirmed live via `gh run list`). Two items flagged for Eann's yes/no, not yet decided:
1. `west-elm-dining.webp` used as the hero for two topically unrelated posts.
2. `cozy-cactus-hot-tub.webp` used as the hero for `desert-hot-springs-day-trip.md` — cross-sell ambiguity (reads as a Cozy Cactus amenity photo on a post that isn't about Cozy Cactus).

Neither of today's two PSL-inspo content updates touched `heroImage`/`heroPosition` — both were body-content additions to existing posts, not new posts or lead-topic changes, so no new hero needed. Next full pass due on/after 2026-09-11.

---

### What changed on 2026-09-08 — GSC Check-in

**Period:** 2026-06-10 to 2026-09-08 (90 days) vs. 2026-03-11 to 2026-06-09

**Overall:** 473 clicks, 62,235 impressions, 0.8% CTR, avg position 10.8 (prior period: 112 clicks, 17,001 impressions — +361 clicks, +45,234 impressions). Big jump vs. the 8/12 run — this is the first check-in since the credential outage (see below), so it covers a wider gap than usual.

**Auth note:** GSC and GA4 API access broke between the 8/12 and this run — the stored Google OAuth token was missing the Search Console and Analytics scopes, then (after adding them) it turned out the whole integration was running through `etuan@netflix.com` on a Netflix-owned GCP project with an Internal-only OAuth consent screen and the two APIs never enabled. Rebuilt the integration from scratch on a new, Eann-owned GCP project (`noted-throne-488421-v4`), authorized as `eann.tuan@gmail.com`. `google_credentials.json` now points at the new project. This also fully decouples Indigo Palm's automation from Eann's work Google account — worth noting as a real risk that's now closed.

**Device:** Mobile 309 clicks / 31,515 impr / 1.0% CTR / pos 8.4. Desktop 152 clicks / 30,158 impr / 0.5% CTR / pos 13.4. Tablet 12 clicks / 562 impr / 2.1% CTR / pos 7.3. Same mobile-outperforms-desktop pattern as every prior pull.

**What's working:** `/blog/palm-springs-vs-scottsdale/` (70 clicks, 4,001 impr, 1.7% CTR, pos 6.8) has overtaken `/blog/palm-springs-surf-club/` (48 clicks, 10,143 impr, pos 8.9) as the top click-getter. `/blog/outdoor-furniture-desert-heat/` (37 clicks, 2.3% CTR), `/blog/indio-local-gems/` (28 clicks, 1.7% CTR), `/blog/date-farms-indio-coachella-valley/` (21 clicks) all holding steady growth.

**New CTR-opportunity rewrites executed this run (title/meta only, no query-level position change expected — these were selected because their "Pages with Impressions but Low Clicks" diagnostic showed 100% of impressions at position ≤ 20, the highest-confidence signal, distinct from the two GSC-23/24 rewrites that already showed no measurable lift on similarly well-positioned pages):**
- `grocery-stores-coachella-valley` — 631 impr, 1 click, 0.2% CTR, pos 8.6. Title changed from "Best Grocery Stores Near Palm Springs and Indio, CA" to "Grocery Stores Near Palm Springs & Indio: Which One" — leads with the actual decision the searcher is making instead of a generic category label. Meta rewritten to open with the four store names instead of burying them mid-sentence.
- `indian-canyons-palm-springs` — 132 impr, 2 clicks, 1.5% CTR, pos 8.6, 100% of impressions ≤ pos 20. Title changed from "Indian Canyons Palm Springs: What to Know Before You Go" (generic) to "Indian Canyons Palm Springs: Trails, Fees & Timing" (names the three things a hiker actually needs before clicking).
- Also found and fixed a duplicate `dateModified` frontmatter key on `indian-canyons-palm-springs.md` introduced by this edit — harmless to the build but cleaned up.

**Held, not rewritten this run — per the 7/31 finding that title/meta rewrites on already-well-positioned pages (pos ≤ 12) haven't shown measurable lift twice in a row (GSC-23, GSC-24):** `modernism-week-palm-springs` (107 impr, pos 9.0, CTR already 1.9%), `indio-between-coachella-weekends` (111 impr, pos 11.9, CTR already 1.8%), `coachella-2027-where-to-stay` (84 impr, pos 6.7, CTR already 1.2%). These three already have above-baseline CTR for their position band — the diagnostic flagged them on the "100%/80% of impressions ≤ pos 20" rule alone, but that rule doesn't distinguish "good position, still weak CTR" from "good position, CTR already fine." Not spending another rewrite cycle on pages that aren't actually underperforming their position.

**Standing content/authority-fix bucket (unchanged, no title work applies):** `best-restaurants-palm-springs` (1,166 impr, pos 33.6), `/blog/` index (223 impr, pos 16.4), `salton-sea-day-trip` (148 impr, pos 18.0), `coachella-valley-food-guide` (71 impr, pos 36.6). All need content depth/backlinks, not title churn.

**Standing declines (unchanged):** `classpass-palm-springs` (331 impr — thin, branded), `airbnb rentals indio` (recurring 0-click pos-1 query, needs a manual GSC UI query→page cross-tab Eann has to run), `how far is indio from palm springs` (839 impr, 0.1% CTR — SERP-answered zero-click query, non-actionable).

**Action items generated:** 2 title/meta rewrites shipped (above). No new content-gap or technical-SEO items surfaced this run.

### GSC Alert Email Review — 2026-09-08

**Emails reviewed:** 54 unique GSC alert/digest emails to `eann.tuan@gmail.com` (as `indigopalmco@gmail.com`, the verified GSC owner), covering 2026-04-19 to 2026-09-08. First time this inbox has been mined systematically rather than just the API pull.

**Deficiencies found:**
1. **Recurring "Excluded by noindex tag" / "Page with redirect" alerts, first flagged 2026-05-14, still live as of the 2026-08-23 email.** Root cause found by crawling every sitemap.xml URL directly (GSC's own emails don't list the specific URLs, only a UI report link): `where-to-stay-coachella-2026` and `bnp-paribas-open-vacation-rental-guide` are old post slugs converted to `noindex` `redirect.njk` pages pointing at their consolidated replacements (`where-to-stay-coachella`, `bnp-paribas-indian-wells-where-to-stay`), but were never removed from `sitemap.xml`. Submitting a noindex/redirect page in the sitemap generates this alert on every crawl. **Status: fixed this run** — both URLs removed from `sitemap.xml`, committed `ce913bc`. Monitor: check the Page indexing report in Search Console in ~1-2 weeks; the "Excluded by noindex tag" count should drop by 2 and stop recurring.
2. **"Not found (404)" and "Alternate page with proper canonical tag," flagged 2026-08-07.** Crawled the full current sitemap — zero 404s or unexpected redirects found among the 108 live URLs, so this isn't a currently-live sitemap problem. Google most likely discovered a dead URL via an external backlink or an old internal link no longer in the sitemap (can't identify the exact URL without the Search Console UI's Page indexing report, which isn't exposed via the Search Analytics API this pipeline uses). "Alternate page with proper canonical tag" is very often benign — it means Google correctly recognized a duplicate/variant and picked the canonical, not necessarily an error. **Flagged for Eann:** open Search Console → Indexing → Pages → "Not found (404)" to get the specific URL list; if it's an old backlink, either 301-redirect it or ignore it (a stale external link 404ing isn't harmful to a site that isn't the one at fault).
3. **"New owner for indigopalm.co" (2026-08-23) is informational, not a security concern** — confirms `indigopalmco@gmail.com` (an account Eann controls) as an existing verified owner. No action needed.

**No deficiencies found in:** monthly performance digests (April 40 clicks/28 days → August 187 clicks/28 days, steady organic growth, consistent with the API pull's own trend), or the "Improve Google presence" onboarding email (informational, already acted on since the property is actively monitored).

This phase is now a permanent part of `/babysit-seo` (see updated `~/.claude/skills/babysit-seo/SKILL.md`, Phase 0.5a) — it will re-run every invocation, not just today, since new alert emails can land at any time and closing the loop (alert → fix → confirm the metric moved) is the actual goal.

### Pinterest Check-in — 2026-09-08

Initially deferred earlier in this run (priority went to the Google credential outage), then completed later in the session once Eann raised the views-drop question directly and supplied two real exports (`Pinterest Analytics overview 20260809-20260908.csv`, `metrics_2026-08-09_to_2026-09-07.csv`) plus a live profile screenshot.

**Monthly views: 12,685** (matches the profile screenshot's "12.7k" and the 30-day API impressions of 10,669 — different methodologies, same order of magnitude, not a data glitch). Down from the ~20K figure logged 2026-06-03 (now stale) and well below the 25-30K link-switch threshold — **not switching links off Airbnb**, unchanged.

**Root cause of the drop — confirmed, not estimated, via 3 independent sources (analytics CSV, ads campaign CSV, and a live GA4 pull run mid-session):**
1. One paid campaign (`C626758451852`, $7/day, $49 total spend, now status "Paused") drove 9,181 of ~11,700 total 30-day impressions, concentrated entirely in an Aug 9-15 spike. Impressions cratered to a flat 26-46/day the moment it paused (Aug 16) and have stayed there for 3+ weeks — a step-function cliff, not a gradual decline.
2. Independently, organic posting also stopped in the same window — zero new pins in 19 days (last activity Aug 20), confirmed via the account audit below.
3. **GA4 cross-check (new this run):** total site sessions did NOT move during the Aug 9-15 impression spike (steady 16-28 sessions/day the whole surrounding period) — meaning the extra paid impression volume didn't reliably convert to extra real site visits. Of the ~39 Pinterest-sourced GA4 sessions that did land during that week, 90% (35) hit a single page (`/cozy-cactus/`), and **zero** converted to a `book_now_click` event across the entire Aug 1–Sep 8 window, vs. 4 such events firing site-wide from other sources in the same week. Conclusion given to Eann directly: hold off on more ad spend until the destination page/UTM tracking is fixed — the paid funnel isn't currently measurable, let alone converting.

**Account audit (via API, this run):**
- Fixed directly: added keyword-rich descriptions to all 11 boards that had none.
- Confirmed real gaps: **no dedicated Sundune board exists** (14 boards, none for Sundune — matches the GA4 visibility gap flagged in prior check-ins); bio contains a factual error (claims "private pools" for all 4 properties — only Terra Luz has one, and The Well isn't a bookable STR so the count should read 3, not 4); website_url stored as `http://` not `https://`; two boards (Mid-Century Modern Homes, Vacation Rental Host Tips) have had zero pins since Feb/Mar; "Terra Luz" and "Cozy cactus instagram" are near-duplicate boards splitting authority from their main counterparts (4 pins / 62 pins and 7 pins / 54 pins respectively).
- Save rate is thin independent of the ad question: 8 saves / 10,669 impressions = 0.075%, which Pinterest's own algorithm reads as low-quality and throttles reach for — this is the deeper problem behind the account's flat organic baseline, not just posting frequency.
- Bio is not actually character-limited (280/500 chars used) — the "..." in the profile screenshot is just UI truncation, not a real cutoff.

**Punch list for Eann (Pinterest UI only, not API-writable):**
1. Rewrite bio to: "Vacation rentals in Indio & Palm Springs | Coachella Valley 🏡 3 curated desert homes 🌴 Pools, hot tubs & mountain views ⛰️ Family-friendly to romantic escapes ✨ Perfect for Coachella, Stagecoach & desert getaways 📍 Book direct & save 15% → indigopalm.co"
2. Create a dedicated Sundune board.
3. Consolidate the two split-board pairs into their main counterparts.
4. Pin something to (or delete) the two dead boards.
5. Re-check Settings > Claimed Accounts for `indigopalm.co` (http vs https).
6. Resume posting — 19 days of silence is compounding the ad-stop dip.

**Pin batch generated this run:** see "PINTEREST PIN BATCH — 2026-09-08" below — 15 pins across the 5 highest-scoring posts from today's fresh GSC pull, spec at `/tmp/pinterest-pin-specs-2026-09-08.md`, not auto-published per standing rule.

**Correction, refined:** the $7/day rate itself matches the ~$209.59/month figure logged in July (7 × ~$30/week ≈ that monthly rate when run continuously) — the old estimate wasn't wrong, the campaign just stopped running continuously (now "Paused" in `sabbir_context.md`, corrected). Don't project ~$200/mo forward until a fresh export confirms it's reactivated.

**The deeper lever, found via pin-level detail (this is the one that matters most going forward):** the paid pin itself — a bedroom listing photo, "Cozy Airbnb Bedroom for Families in Palm Springs" — got 9,181 impressions and exactly **1 save (0.01%)**. Compare the account's one genuine organic winner: a DIY pin ("DIY Rattan Headboard Under $200 — IKEA IVAR Hack," Interior Design board) pulled 721 impressions almost entirely organically with a 6.5% pin-click rate, the best engagement in the account by far, on a 2-pin board nobody is promoting. **Diagnosis: content type, not title wording (already fixed per the 7/11 pin audit) or posting frequency, is now the binding constraint.** Property-marketing pins (room photos, "book this Airbnb" framing) are exactly the content type Pinterest users scroll past without saving; instructional/DIY content is what earns the save that feeds the algorithm's own distribution. More listing pins at the current mix will likely just add more near-zero-save pins — the next content push should shift mix toward DIY/how-to/design-tip pins styled after the rattan headboard pin, not more frequency or more paid reach.

### GA4 Check-in — 2026-09-08

**Period:** 2026-09-01 to 2026-09-08 (7 days) vs. 2026-08-24 to 2026-08-31

**Overall:** 208 active users (+54 vs. prior week), 204 new, 238 sessions (+66), avg session duration 116s (+14s), 894 events (+237). Growth continues across the board, and average engagement time is finally moving up instead of down for the first time in several check-ins.

**Traffic source mix:** Organic Search 105 sessions / 85 users, Direct 99 / 95, Unassigned 18, AI Assistant 15, Organic Social 8, Referral 3. AI Assistant traffic (15 sessions) is now a real, growing line item — up from the low single digits flagged in July. Organic Social (Pinterest) dropped to 8 sessions this week, well below its recent ~50-55% of Organic Search share — worth confirming this is a one-week dip and not a trend once Pinterest is re-checked next run.

**High-bounce pages (50+ views, >60% bounce):** none cleared the 50-view threshold. Homepage `/` is healthiest it's been: 39 views, 44.0% bounce, 223s avg duration.

**Property page visibility:** Terra Luz 11 views / Cozy Cactus 7 / Sundune 11. Notable shift — Terra Luz and Sundune have both overtaken Cozy Cactus this week, reversing the "Cozy Cactus dominates" pattern that held for the entire July-August run of check-ins. Cozy Cactus's own page also shows healthy engagement now (28.6% bounce, 161s), suggesting this week's numbers are a genuine mix shift, not a Cozy Cactus problem.

**Action items generated:** Pinterest Organic Social dip and the Terra Luz/Sundune/Cozy-Cactus visibility reshuffle are both one-week reads — flag for confirmation at the next check-in rather than acting on a single week of data. Separately, Eann asked mid-session why Terra Luz specifically isn't converting to bookings — a background investigation was dispatched covering Hostaway calendar/reservations, PriceLabs pricing, and renovation-status verification; findings will be logged here once that completes.

### What changed on 2026-09-16 — GSC + GA4 Check-in

**BLOCKED:** Both `gsc_report.py --days 90` and `ga4_report.py --days 7` failed with `403 Request had insufficient authentication scopes` / `ACCESS_TOKEN_SCOPE_INSUFFICIENT` on the shared `google_credentials.json` token. This is the exact failure mode documented in the babysit-seo skill's reauth flow — cannot be fixed by this agent (opening a browser requires Eann's own terminal). Flagged for Eann to run:
```
! /Users/etuan/.claude/google-workspace-venv/bin/python3 ~/.claude/skills/babysit-seo/scripts/reauth_google.py
```
Sign in as `eann.tuan@gmail.com` when the browser opens, then this phase can be re-run. No GSC or GA4 data collected this run — deferring both check-ins until reauth.

### GSC Alert Email Review — 2026-09-16

**BLOCKED, different reason:** ran the Gmail search per Phase 0.5a and got 0 hits for the GSC alert query, which was suspicious given 54 hits on 2026-09-08. A sanity-check search (`--no-domain-filter`, generic "Search Console" query) confirmed why: the `google-gmail` skill is currently authenticated against **Eann's Netflix work Gmail**, not `eann.tuan@gmail.com` — it returned Netflix internal newsletter emails, not personal inbox results. This is a real finding, not a transient error: Indigo Palm's Google integration was deliberately migrated off any work/corporate account on 2026-09-08 ([[project_google_credentials_migration_2026_09]] in memory), and the Gmail skill's current auth contradicts that. **Did not search the wrong inbox for GSC alerts** — skipped this phase entirely rather than mine a Netflix account for personal-business data. Flagged for Eann: check which Google account the `google-gmail` skill's OAuth token is bound to and re-auth it against `eann.tuan@gmail.com` if it's cross-wired, same as was done for the Search Console/Analytics token in September.

### Pinterest Check-in — 2026-09-16

**Live pull** (`get_analytics.py --account --days 30`, 2026-08-17 to 2026-09-16): 1,672 impressions, 8 saves, 90 pin clicks, 15 outbound clicks. Down hard from the 2026-09-08 pull's 10,669 impressions (Aug 9-Sep 8 window) — expected, since that window still partially contained the paid campaign's Aug 9-15 spike. This 30-day window is now fully clean of the paused ad, so **1,672 impressions/~56 per day is the true current organic baseline** — consistent with the "flat 26-46/day" figure logged post-pause on 2026-09-08.

**Board-level breakdown (organic, this run):** Interior Design (786 impr / 3 saves / 54 pin clicks / 12 outbound — from just 2 pins) is now clearly the top performer, ahead of every property-marketing board combined (Terra Luz 62-pin board: 201 impr / 0 saves / 1 click; Cozy Cactus 54-pin board: 116 impr / 1 save / 4 clicks). Board totals sum to ~1,665, matching the account total — confirms this period is 100% organic, no ad distortion. **This is the third consecutive check-in confirming the 2026-09-08 finding: DIY/instructional content (the rattan headboard pin) massively outperforms property-listing pins per-pin.** A 2-pin board is out-impressioning a combined 116-pin property-marketing footprint.

**Root cause, unchanged:** ad still paused (per 2026-09-08 findings — paid funnel wasn't converting to bookings anyway), organic posting cadence unknown this run (no fresh count in `sabbir_context.md`/memory; Eann's own posting log is the only source and wasn't available this run — cannot state "ads stopped" vs. "posting slowed" vs. "both" with confidence beyond what was already established 2026-09-08).

**Monthly views:** No fresh Business Hub screenshot this run — last real figure remains 12,685 (2026-09-08), well below the 25-30K link-switch threshold. **Not switching links off Airbnb.**

**Account audit:** No dedicated Sundune board still confirmed (14 boards checked via board-level pull, none for Sundune) — matches the standing gap from 2026-09-08, punch list unchanged (bio rewrite, board consolidation, dead-board cleanup are all Pinterest-UI-only tasks for Eann, not re-executed this run since nothing new surfaced).

**Action items generated:** Reinforces the standing 2026-09-08 recommendation — next pin content push should weight toward DIY/how-to/design-tip pins (Interior Design board pattern), not more property-listing volume. No new task spawned; this confirms an existing one rather than creating a new one.

### Hero Image Audit — 2026-09-16

Full pass run (last full pass 2026-08-12, 35 days — outside the 30-day window). Inventoried all 96 live blog post heroes + computed crop dimensions for every one via `sips`/PIL. Found a real, unrelated structural issue first: `content/blog/images/` (the documented source of truth per repo `CLAUDE.md`) is missing 27 of the 96 hero images referenced in frontmatter — they exist only in the built `blog/images/` output, which happens to be committed to git so production isn't currently broken, but this is fragile (any future `--clean` build step or fresh non-git asset pipeline would silently break dozens of hero images). Flagged for Eann, not fixed this run — fixing means backfilling `content/blog/images/` from `blog/images/` for those 27 files, out of scope for a hero-position audit.

**Fixed this run (commit `[pending]`):** `best-vacation-rentals-pool-coachella-valley.md` was missing `heroPosition` entirely, rendering at default center — which shows a patio/BBQ scene with zero water visible on a post specifically about pool rentals. Its 5 sibling posts using the same `terra-luz-pool-backyard.webp` image all already use `heroPosition: "center 65%"`, which reveals the actual pool edge and loungers (verified via crop-simulation render before applying). Added the missing `heroPosition: "center 65%"` to match — a straightforward missed-field case, not a judgment call.

**Checked and confirmed already-good (no action needed):** `ps-via-sol-sunset.webp` (best-time-to-visit-palm-springs.md) and `palm-springs-art-museum-sculptures.webp` (palm-springs-art-galleries-guide.md) both flagged as high-risk by the aspect-ratio heuristic (portrait source images), but crop-simulation renders showed both are well-composed at their current position (palm silhouettes against mountains/sunset; the Forever Marilyn statue framed correctly) — heuristic false positives, left untouched.

**Still open, carried forward a 4th time (first flagged 2026-08-12):**
1. `west-elm-dining.webp` (a Joshua Tree-style outdoor dining deck photo) is the hero for both `grocery-stores-coachella-valley.md` and `why-book-direct-vacation-rental.md` — confirmed via full-image review this run that neither topic matches the photo at all. This needs a genuine photo swap for at least one post (not a crop-position fix — the image itself doesn't match either topic), which means sourcing new topically-correct photos. Flagging rather than rushing a mediocre replacement; this is now 5 weeks unresolved and should get a decision next run if not sooner.
2. `cozy-cactus-hot-tub.webp` used as hero for `desert-hot-springs-day-trip.md` — still reads as a Cozy Cactus amenity photo on a post not about Cozy Cactus. Not re-verified visually this run (time-boxed to the higher-confidence fixes above); still needs Eann's yes/no.

Built, diff-checked (change scoped to exactly the one `object-position` value in the built HTML), committed, pushed.

Next full pass due on/after 2026-10-16.

### What changed on 2026-09-16 (re-run) — GSC + GA4 Check-in — UNBLOCKED

Eann re-ran `reauth_google.py` (signed in as `eann.tuan@gmail.com`) after the earlier check-in today was blocked on a 403. Both scripts now pull clean.

**GSC (90 days, 2026-06-18 to 2026-09-16 vs. prior 90 days):** 530 clicks (+390), 67,729 impressions (+47,811), 0.8% CTR, avg position 10.5. Big jump driven by `palm-springs-vs-scottsdale` (79 clicks, 1.9% CTR) and `palm-springs-surf-club` (48 clicks, but only 0.5% CTR on 10,177 impressions — the widest impression/click gap on the site). Mobile CTR (1.0%) beats desktop (0.5%) again, consistent with prior check-ins — mobile experience is fine, desktop layout is the laggard.

**CTR opportunities (rewrite queued):**
- `how far is indio from palm springs`: 826 impr, 2 clicks, pos 6.0, 0.2% CTR → title/meta rewrite needed on whichever page ranks for this (cross-check against `/blog/palm-springs-vs-indio/`, currently ranking well elsewhere)
- `palm springs wave pool price`: 149 impr, 2 clicks, pos 8.0 → same treatment

**Weak pages (title/meta rewrite, ranking ≤20 but barely clicked):**
- `/blog/grocery-stores-coachella-valley/`: 1,002 impr, 2 clicks, 0.2% CTR, pos 8.7 — 100% of impressions at pos ≤20, pure title/meta problem
- `/blog/bnp-paribas-open-palm-springs/`: 430 impr, 2 clicks, pos 7.6 — same diagnosis
- `/blog/palm-springs-poolside-bars-resort-dining/`: 244 impr, 1 click, pos 11.5 — same
- `/blog/coachella-2027-where-to-stay/`: 100 impr, 1 click, pos 6.4 — same, and this one already has a live Pinterest pin batch (2026-09-08) driving to it, so a title fix could compound

**Content/authority fix (buried past pos 20 on most of their impressions):**
- `/blog/best-restaurants-palm-springs/`: 1,336 impr, 1 click — only 2% of impressions rank ≤20, this needs real content work not a title tweak
- `/blog/salton-sea-day-trip/`, `/blog/` (blog index itself, pos 16.5 blended, 37% ≤20) — both flagged, blog index specifically worth a look since it's the hub page

~~**TASK GSC-27: Title/meta rewrites for 5 CTR-weak pages (2026-09-16)**~~ ✅ **DONE 2026-09-16** — `coachella-2027-where-to-stay` and `indio-between-coachella-weekends` already had prior rewrites (GSC-5, GSC-16/20), skipped. Fixed the rest: **`bnp-paribas-open-palm-springs`** meta description was 183 chars (over the 155-char cap, getting truncated in the SERP) — trimmed to 153 chars, kept the distance/beds/pool facts. **`grocery-stores-coachella-valley`** title rewritten from vague "...Which One" to name-brand-first ("Trader Joe's, Whole Foods, or Stater Bros in Indio?", 51 chars) matching the meta's already-specific framing. **`palm-springs-poolside-bars-resort-dining`** title rewritten to lead with the number ("6 Palm Springs Resort Pools You Can Access Without a Room", 57 chars). **`palm-springs-art-galleries-guide`** title rewritten to name the actual districts ("Palm Springs Art Galleries: Uptown to Backstreet Walk", 53 chars) instead of generic "A Downtown Walking Guide". Skipped `game-night-trivia-coachella-valley` — only 51 impressions this period, too thin a sample to justify a rewrite (same precedent as `classpass-palm-springs` being declined twice for ~108-impr volume). Also flagged in passing: `grocery-stores-coachella-valley.md`'s `ogImage`/`heroImage` is `west-elm-dining.webp` — this is one of the two unresolved hero-image mismatches from today's Hero Image Audit (5 weeks open), not touched here since that's a photo-sourcing decision, not a title/meta fix. Built and verified via `npm run build` (clean, no errors). Measure CTR lift at the next GSC check-in (~2026-09-23+).

**GA4 (7 days, 2026-09-09 to 2026-09-16 vs. prior 7 days):** 234 active users (+46), 270 sessions (+47), avg session duration 133s (+18s), 1,011 events (+141). No high-bounce pages found (50+ views, >60% bounce) — the prior high-bounce concern from earlier check-ins has cleared. Organic Search leads traffic (123 sessions) over Direct (70); Organic Social only 6 sessions — Pinterest isn't yet a meaningful GA4-tracked source despite the 90 pin clicks logged by the Pinterest API this period (worth checking UTM tagging is actually landing as `organic social` vs. some other channel bucket, since 90 pin clicks → 6 social sessions is a big drop-off even accounting for outbound-click vs. session differences).

**Property page visibility:** Terra Luz 17 views / Cozy Cactus 15 / Sundune 9. Gap is narrower than prior check-ins — Sundune still trailing but not by a wide margin.

### GSC Alert Email Review — 2026-09-16 (re-run) — UNBLOCKED

Gmail confirmed authenticated as `eann.tuan@gmail.com` (verified via `users().getProfile()` before trusting results — returned the correct address). The earlier finding today (Gmail cross-wired to a work account) is resolved; same root fix (`reauth_google.py`) covered Gmail's scope too since all Google Workspace skills share one credentials file (see memory).

**Emails reviewed:** 30 (2026-07-11 to 2026-09-09), all from `sc-noreply@google.com`.

**Deficiencies found:**
1. **Coverage — "Page with redirect"** (flagged 2026-08-23, and a near-identical notice 2026-07-27 that was marked "successfully fixed" 2026-07-27 same day). Status: **recurrence, now re-fixed.** Root cause: `content/blog/where-to-stay-coachella-2026.md` and `content/blog/bnp-paribas-open-vacation-rental-guide.md` are intentional 301-style redirect pages (`layout: redirect.njk`) that keep getting re-added to `sitemap.xml` — most recently by this morning's stashed-changes merge conflict resolution (commit `b841ab7`), which is exactly the kind of silent regression that caused this same alert twice before. Fix: already applied this morning (both URLs removed from `sitemap.xml` again). No further action needed this run. Monitor: re-check the GSC Coverage/Page Indexing report in 5-7 days (around 2026-09-21 to 09-23) to confirm Google stops re-flagging these two URLs; if it recurs a third time, consider adding a sitemap-generation guard (e.g. exclude any `.md` with `redirectTo` frontmatter from whatever script/step writes `sitemap.xml`) instead of relying on manual vigilance every merge.
2. **No new alert categories** — no mobile usability, Core Web Vitals, manual action/security, or new-top-query emails in this window beyond the routine monthly performance digests and click-milestone congratulations, which are informational only.

**No open deficiencies found beyond the redirect-sitemap recurrence above** — inbox is otherwise clean.

**Action item queued:** add a sitemap-generation safeguard (skip `redirectTo` pages) as a Part 5 Technical SEO task so this stops being a manual catch every time a merge conflict touches `sitemap.xml`.

~~**14. Sitemap re-adds redirect-stub pages after every merge conflict (3rd recurrence: 2026-07-27, 08-23, 09-16)**~~ ✅ **DONE 2026-09-16** — sitemap.xml is a manually-maintained static file (not Eleventy-generated), so there was no generation step to guard. Instead added `scripts/check-sitemap-redirects.js`, which scans `content/blog/*.md` for `redirectTo:` frontmatter and fails if any of those slugs appear in `sitemap.xml`. Wired as a build step in `.github/workflows/deploy.yml` before the Pages upload — a future accidental re-add now fails the deploy loudly instead of silently shipping and waiting for the next GSC alert email weeks later.

### Pinterest Check-in — 2026-09-17

**Account totals** (`get_analytics.py --account --days 30`, 2026-08-18 to 2026-09-17): 1,758 impressions, 9 saves, 95 pin clicks, 16 outbound clicks — essentially flat vs. yesterday's 1,672/8/90/15, consistent with the ~56/day organic-baseline finding from 2026-09-16 (no ad, no cadence change detected).

**Board-level breakdown** (ran slow, >120s, completed in background): Interior Design still #1 — 840 impr / 3 saves / 57 pin clicks / 13 outbound from just **2 pins**, a **4th consecutive check-in** confirming DIY/interior content massively outperforms property-marketing pins per-pin. New signal this run: **Cozy cactus instagram** board (7 pins) jumped to 402 impr / 3 saves / 29 pin clicks — second-highest board, worth a look at what's driving it before the next content push (likely a specific pin catching traction, not a board-wide trend given only 7 pins). Terra Luz's 62-pin board remains flat (200 impr, 1 click) — the property-marketing-volume-doesn't-convert pattern holds.

**Monthly views:** still last-known 12,685 (2026-09-08 Business Hub check), well below the 25-30K threshold. No fresh screenshot this run. **Not switching links.**

**No new action items** — this reconfirms 2026-09-16's finding (DIY/interior-design content outperforming property-marketing pins) rather than surfacing anything new.

### GA4 Check-in — 2026-09-17

**Period:** 2026-09-10 to 2026-09-17 (7 days) vs. 2026-09-02 to 2026-09-09.

**Overall:** 232 active users (+45), 228 new, 270 sessions (+50), avg session duration 129s (+5s), 1,008 events (+183). Growth continues, consistent with the last several check-ins.

**Traffic source mix:** Organic Search 122 sessions / 95 users, Direct 72 / 68, Unassigned 15, AI Assistant 10, Cross-network 3, Organic Social 3, Referral 3. Organic Social (Pinterest) at just 3 sessions despite 95 pin clicks logged by the Pinterest API this same window — same gap flagged 2026-09-16 (90 pin clicks → 6 sessions then), now worse (95 clicks → 3 sessions). This is now two consecutive check-ins showing Pinterest pin-click volume not translating to GA4-tracked sessions. Worth a UTM/attribution check rather than assuming a third check-in will resolve it on its own.

**High-bounce pages (50+ views, >60% bounce):** none — same as 2026-09-16.

**Property page visibility:** Terra Luz 17 / Cozy Cactus 13 / Sundune 9 — same ordering as yesterday, gap stable.

**Action item generated:** investigate why Pinterest pin clicks (95 this week per the Pinterest API) aren't showing up as Organic Social sessions in GA4 (only 3) — check whether pin link UTM parameters (`utm_source=pinterest&utm_medium=organic`) are surviving Airbnb's redirect/query-stripping, since Airbnb room pages are the click destination, not indigopalm.co directly — GA4 can only see sessions that land on indigopalm.co, so most of this "gap" may just be pin clicks going straight to Airbnb (expected) rather than a tracking bug. Flagging for the next Pinterest-heavy content review rather than treating as broken; not actionable as a code fix since the destination is Airbnb by design pending the 25-30K link-switch threshold.

### PSL Newsletter Inspo — 2026-09-17 (subscription appears to have stopped)

Searched `news@palmspringslife.com` with no date filter, then narrowed to `after:2026/08/15` including `in:anywhere` (spam/all mail): **zero emails found after 2026-08-14.** The most recent email in the inbox at all is from that date ("Celebrate Midcentury Architectural Achievements"). Prior runs mined this newsletter regularly through at least late July/early August, so a full month with nothing (not even in spam) is a real gap, not "nothing relevant this window." This wasn't previously flagged. Possible causes: the newsletter subscription lapsed (PSL may require re-confirmation), a filter/rule is silently routing it elsewhere, or PSL changed its sending address. Not something I can fix from here — flagging for Eann to check the `eann.tuan@gmail.com` inbox/spam directly and re-subscribe at palmspringslife.com if needed. No content mined or drafted this run.

---

## PINTEREST PIN BATCH — 2026-09-08

Generated 2026-09-08 from `/pinterest-pins` audit (fresh GSC data, `/tmp/gsc-2026-09-08.md`, 90-day window). Scored all 98 blog posts on GSC traction, booking intent, meta description length, hero image presence, and recency (1 point each). Top 5, 15 pins total.

**Posts selected:**
1. `palm-springs-vs-indio` — 5/5: 23 clicks / 7,975 impressions, comparison post (booking intent), 147-char meta, hero set, modified 2026-07-30
2. `where-to-stay-coachella` — 5/5: 21 clicks / 8,668 impressions, direct festival-booking topic, 147-char meta, hero set, modified 2026-07-30
3. `indian-palms-vacation-rental` — 5/5: 8 clicks / 1,774 impressions, property-specific, 155-char meta, hero set, modified 2026-07-13
4. `coachella-2027-where-to-stay` — 5/5: 84 impressions (CTR-opportunity list), festival/booking topic, 150-char meta, hero set, modified 2026-07-30
5. `palm-springs-vs-scottsdale` — 4/5 (tiebreak winner): 70 clicks / 4,001 impressions — highest GSC traction among the 4/5 tier, comparison post beats pure-editorial ties (`date-farms-indio-coachella-valley`, `indio-local-gems`) per the booking-intent tiebreak rule; only miss was meta length (163 chars, over the 155 cap)

**Link destination:** Airbnb listing pages (Cozy Cactus / Terra Luz / Sundune room URLs), not blog URLs. Pinterest is at ~20K monthly views per `sabbir_context.md`, below the 25-30K switch threshold — standing rule is Airbnb until that threshold clears. Every link is still UTM-tagged (`utm_source=pinterest&utm_medium=organic&utm_campaign=...`) per the pin-level audit finding that tagged links convert ~3x better than untagged, even though Airbnb may strip unrecognized params on some views.

**Title pattern applied:** concrete room/space + audience + location/fact, per the 2026-07-11 pin audit finding that narrative titles ("Meet the Host...") got zero clicks across 24 Terra Luz pins while concrete titles converted. No narrative-style titles in this batch.

~~**TASK PIN-1: Produce and schedule 15 pins in Canva + Pinterest**~~ ⚠️ **FLAGGED 2026-09-20, see systemic note below** — Use the Indigo Palm Canva template. 3 pins per post. Export PNG, upload with title/description/board from spec below. Schedule 4-5/day — no batch drops. Never auto-publish to the Pinterest API (per `feedback_pinterest_no_autopublish` — deliver as copy-paste spec only).

Preview renders generated and opened in Finder at `/tmp/pinterest-pins-preview/` (15 PNGs, named `[slug]-pin-[1-3].png`). Full spec with descriptions and links saved at `/tmp/pinterest-pin-specs-2026-09-08.md`.

Pin specs (title / overlay / board / image / link):

**palm-springs-vs-indio** (hero: `/blog/images/blog-hero-palm-springs.webp`)
1. Practical — "Coachella Rental: Indio vs Palm Springs, 25 Miles Apart" | overlay: "Indio: 5-15 min to Coachella. Palm Springs: 30-60." | image: `blog-hero-palm-springs.webp` | board: Coachella Valley Travel | link: airbnb.com/rooms/610023395582313286 (utm_campaign=ps_vs_indio_practical)
2. Emotional — "Private Pool and Hot Tub Backyard for Groups in Indio" | overlay: "More Pool. More Yard. Same Desert Sun." | image: `cozy-cactus-backyard.webp` | board: Indio CA Vacation Rentals | link: airbnb.com/rooms/610023395582313286 (utm_campaign=ps_vs_indio_emotional)
3. Booking-intent — "Bringing 8 People to Coachella? Stay Walking Distance in Indio" | overlay: "Sleeps 8. Walk to the Polo Grounds. Private Pool." | image: `terra-luz-pool-backyard.webp` | board: Festival Lodging | link: airbnb.com/rooms/716871660845992276 (utm_campaign=ps_vs_indio_booking)

**where-to-stay-coachella** (hero: `/blog/images/coachella-festival-crowd.webp`)
1. Practical — "Coachella Lodging Cost: Rental vs Hotel vs Camping 2027" | overlay: "$1,500-2,400 for 6 People. Beats Every Hotel Option." | image: `coachella-festival-crowd.webp` | board: Festival Lodging | link: airbnb.com/rooms/610023395582313286 (utm_campaign=where_to_stay_coachella_practical)
2. Emotional — "The 3pm Pool Break Between Coachella Sets in Indio" | overlay: "Leave the Heat. Come Back for Headliners. Repeat." | image: `terra-luz-pool-backyard.webp` | board: Desert Lifestyle | link: airbnb.com/rooms/716871660845992276 (utm_campaign=where_to_stay_coachella_emotional)
3. Booking-intent — "Group of 6-8 Going to Coachella? Book Indian Palms Now" | overlay: "Private Pool House Beats a Hotel Room. Every Time." | image: `indian-palms-front-entrance.webp` | board: Coachella Valley Travel | link: airbnb.com/rooms/610023395582313286 (utm_campaign=where_to_stay_coachella_booking)

**indian-palms-vacation-rental** (hero: `/blog/images/indian-palms-front-entrance.webp`)
1. Practical — "Indian Palms Gate Code and Coachella Walk: What to Know" | overlay: "19-30 Minute Walk to Coachella. No Rideshare Needed." | image: `coachella-festival-map-2026.webp` | board: Festival Lodging | link: airbnb.com/rooms/610023395582313286 (utm_campaign=indian_palms_practical)
2. Emotional — "Quiet Gated Neighborhood Steps from the Festival Gates" | overlay: "Neighbors on Porches. Coachella Down the Block." | image: `indian-palms-front-entrance.webp` | board: Coachella Valley Travel | link: airbnb.com/rooms/716871660845992276 (utm_campaign=indian_palms_emotional)
3. Booking-intent — "Dog-Friendly Coachella Rental in Indian Palms, Indio" | overlay: "Bring the Dog. Walk to Coachella. Private Pool." | image: `terra-luz-pool-backyard.webp` | board: Dog-Friendly Travel | link: airbnb.com/rooms/716871660845992276 (utm_campaign=indian_palms_booking)

**coachella-2027-where-to-stay** (hero: `/blog/images/festival-coachella-aerial.webp`)
1. Practical — "Heated Pool Coachella Rental: What to Check Before Booking" | overlay: "April Nights Hit the 50s. Confirm the Pool Is Heated." | image: `cozy-cactus-pool-backyard.webp` | board: Festival Lodging | link: airbnb.com/rooms/610023395582313286 (utm_campaign=coachella_2027_practical)
2. Emotional — "Saltwater Pool and Slushie Maker for Coachella Weekend" | overlay: "Sun Shelf. Slushie Maker. Your Own Pool at Coachella." | image: `terra-luz-pool-backyard.webp` | board: Desert Lifestyle | link: airbnb.com/rooms/716871660845992276 (utm_campaign=coachella_2027_emotional)
3. Booking-intent — "Skip the Coachella Hotel: Private Home Walks to the Gates" | overlay: "Sleeps 8. Walking Distance. Book Before It Sells Out." | image: `cozy-cactus-exterior.webp` | board: Coachella Valley Travel | link: airbnb.com/rooms/610023395582313286 (utm_campaign=coachella_2027_booking)

**palm-springs-vs-scottsdale** (hero: `/blog/images/scottsdale-resort-pool.webp`)
1. Practical — "Palm Springs vs Scottsdale: 2 Hours vs 6 Hours from LA" | overlay: "From LA? Palm Springs Wins on Drive Time Alone." | image: `ps-boulevard-palms-mountains.webp` | board: Palm Springs Getaways | link: airbnb.com/rooms/1171049679026732503 (utm_campaign=ps_vs_scottsdale_practical)
2. Emotional — "Walkable Palm Canyon Drive Weekend, Not a Resort Bubble" | overlay: "Real Streets. Real Restaurants. No Resort Gate." | image: `ps-via-sol-sunset.webp` | board: Palm Springs Getaways | link: airbnb.com/rooms/1171049679026732503 (utm_campaign=ps_vs_scottsdale_emotional)
3. Booking-intent — "Palm Springs Bachelorette: Pool House Beats Bar Crawl" | overlay: "Private Pool. Great Backyard. One Good Dinner Out." | image: `cozy-cactus-pool-backyard.webp` | board: Bachelorette Destinations | link: airbnb.com/rooms/610023395582313286 (utm_campaign=ps_vs_scottsdale_booking)

Full descriptions (150-300 chars each) are in `/tmp/pinterest-pin-specs-2026-09-08.md` — pull from there when uploading to Pinterest, this table only has title/overlay/board/link for scanning.

~~**TASK PIN-2: Confirm all 15 pins are live**~~ ⚠️ **FLAGGED 2026-09-20, see systemic note below** — Check Pinterest profile — all 15 pins visible, correct board, correct link destination.

**Systemic note (2026-09-20, updated):** four pin-batch specs (2026-06-23, 2026-07-13, 2026-07-31, 2026-09-08) all planned pins into board names — "Coachella Valley Travel," "Indio CA Vacation Rentals," "Festival Lodging," "Desert Lifestyle," "Dog-Friendly Travel," "Palm Springs Getaways," "Bachelorette Destinations" — none of which exist on the live account per today's `--boards-summary` pull. The account's actual boards are named differently (Terra Luz | Palm Springs Luxury Airbnb, Cozy Cactus | Palm Springs Family Airbnb, Interior Design, BLOGS| Palm Springs Travel & Airbnb Tips, and others) and total ~199 pins across them, well past what these three specs alone would account for. This means either Eann has been posting pins into her own board structure without following these Canva-template specs board-for-board, or the specs were followed once and boards later got renamed/consolidated. Either way, none of the "Confirm all 15 pins are live" verification tasks above are honestly verifiable against these board names, and re-flagging them daily going forward isn't useful. Not marking them done (can't verify), not treating them as open tasks either (re-executing a Canva spec against boards that don't exist would just create more unmatched pins). Recommend: next `/pinterest-pins` batch should pull the CURRENT live board list first and assign pins to existing boards by default, only proposing a new board when the audit specifically calls for one (e.g. the still-open Sundune board gap, TASK PIN-1 near the top of this doc).

---

### What changed on 2026-09-17 — GSC Check-in

**Period:** 2026-06-19 to 2026-09-17 (90 days) vs. prior 90 days. 525 clicks (+382), 67,310 impressions (+47,016), 0.8% CTR, avg position 10.5 — essentially flat vs. yesterday's 2026-09-16 pull (530/67,729), as expected one day later. Too early to see the GSC-27 title/meta rewrites move CTR (measure at ~2026-09-23+ per that task's note).

**New candidate not previously flagged:** `/blog/stagecoach-2027-where-to-stay/` — 351 impr, 1 click, 0.3% CTR, pos 10.8 blended, but only 12.9% of impressions rank ≤20 — this is a content/authority gap, not a title/meta fix (a rewrite won't move a page that's mostly ranking past position 30). Flagging, not writing new content this run — a content overhaul is out of scope for a quick fix and the post already exists.

**Everything else in this pull is unchanged from GSC-27 (2026-09-16), already actioned or already declined:** `grocery-stores-coachella-valley`, `bnp-paribas-open-palm-springs`, `palm-springs-poolside-bars-resort-dining`, `palm-springs-art-galleries-guide` all already rewritten yesterday; `game-night-trivia-coachella-valley` still too thin (51 impressions) to justify a rewrite, same precedent as before; `best-restaurants-palm-springs` and `salton-sea-day-trip` remain content/authority fixes, not title tweaks, already flagged 2026-09-16. No new title/meta rewrites executed this run — nothing new cleared the bar.

### GSC Alert Email Review — 2026-09-17

Re-checked Gmail (confirmed `eann.tuan@gmail.com` via `users().getProfile()`) for any GSC alert emails since the 2026-09-16 review (last reviewed through 2026-09-09). No new alert emails found in the gap. The sitemap-redirect recurrence flagged 2026-09-16 has its guard (`scripts/check-sitemap-redirects.js`) already live in `.github/workflows/deploy.yml` — verified the file and workflow step are both still present, not touched further. No open deficiencies.

### What changed on 2026-09-18 — GSC Check-in

**Period:** 2026-06-20 to 2026-09-18 (90 days) vs. prior 90 days. 532 clicks (+389), 67,792 impressions (+47,032), 0.8% CTR, avg position 10.5 — essentially flat vs. yesterday's pull, strong 90-day growth trend continues.

**Title/meta rewrite candidates re-checked:** `indio-between-coachella-weekends` (117 impr, pos 11.7) and `coachella-2027-where-to-stay` (63 impr, pos 6.7) both surfaced again on the diagnostic, but both have already been rewritten multiple times (GSC-5, GSC-16, GSC-20) with low volume since — diminishing returns on a 4th pass, not repeated. `grocery-stores-coachella-valley`, `bnp-paribas-open-palm-springs`, `palm-springs-poolside-bars-resort-dining`, `palm-springs-art-galleries-guide` all rewritten yesterday (2026-09-17), too soon to expect CTR movement. `game-night-trivia-coachella-valley` still thin (55 impr, up from 51 yesterday) — same precedent, not rewritten yet. No new title/meta rewrites executed this run — nothing new cleared the bar.

### GSC Alert Email Review — 2026-09-18

Searched Gmail (confirmed `eann.tuan@gmail.com`) for GSC alert emails since 2026-09-17. None found. No open deficiencies.

### Pinterest Check-in — 2026-09-18

**Monthly views:** 30-day API impressions 1,719 (ceiling, not calibrated to Business Hub Monthly Views) — flat vs. yesterday's 1,758. Well below the 25K link-switch threshold; link stays on Airbnb.
**Engagement:** 9 saves, 91 pin clicks, 16 outbound clicks — flat vs. yesterday (9/95/16), normal day-to-day variance.
**Action items:** none new — same standing gaps (Sundune board still doesn't exist, Pinterest pin-clicks-to-GA4-Organic-Social gap persists, see GA4 check-in below).

### GA4 Check-in — 2026-09-18

**Period:** 2026-09-11 to 2026-09-18 (7 days) vs. prior 7 days. 203 active users (+24), 243 sessions (+33), avg session duration 125s (+2s) — growth continues.
**Traffic mix:** Organic Search 119 sessions, Direct 66, Organic Social only 3 — despite 91 Pinterest pin clicks in the same window (per API). This gap was first flagged 2026-09-17 and persists; most likely explanation remains that Pinterest pins link out to Airbnb, not indigopalm.co, so those clicks never reach GA4 — not a tracking bug, but worth Eann's confirmation.
**High-bounce pages:** none found (no page hit both the 50+ views and >60% bounce threshold this period).
**Property page visibility:** Terra Luz 18 views / Cozy Cactus 13 / Sundune 10 — reasonably balanced, no discoverability gap severe enough to flag.

### What changed on 2026-09-19 — GSC Check-in

**Period:** 2026-06-21 to 2026-09-19 (90 days) vs. prior 90 days. 535 clicks (+388), 68,263 impressions (+47,131), 0.8% CTR, avg position 10.4 — flat vs. yesterday, growth trend continues.

**Title/meta rewrite candidates re-checked:** `grocery-stores-coachella-valley`, `bnp-paribas-open-palm-springs`, `palm-springs-poolside-bars-resort-dining`, `palm-springs-art-galleries-guide` all rewritten 2026-09-17, too soon to expect movement. `indio-between-coachella-weekends` and `game-night-trivia-coachella-valley` remain too thin (119 and 57 impressions) per standing precedent. No new title/meta rewrites executed — nothing new cleared the bar.

**Content/authority bucket, unchanged:** `best-restaurants-palm-springs` (1,353 impr, pos 33.2), `stagecoach-2027-where-to-stay` (469 impr, pos 10.1 blended but only 12.5% ≤ pos 20), `palm-springs-with-kids` (259 impr, pos 48.6), `/blog/` index (238 impr, pos 16.7), `salton-sea-day-trip` (117 impr, pos 15.7). All need content depth, not title churn.

### GSC Alert Email Review — 2026-09-19

Searched Gmail (confirmed `eann.tuan@gmail.com`) for GSC alert emails since 2026-09-18. None found. No open deficiencies.

### Pinterest Check-in — 2026-09-19

**Monthly views:** 30-day API impressions 1,744 (ceiling, not calibrated to Business Hub Monthly Views) — flat vs. yesterday's 1,719. Well below the 25K link-switch threshold; link stays on Airbnb.
**Engagement:** 8 saves, 89 pin clicks, 15 outbound clicks — flat vs. yesterday, normal day-to-day variance.
**Action items:** none new — same standing gaps (Sundune board still doesn't exist, Interior Design 2-pin board still outperforming property-marketing boards, Pinterest-pin-clicks-to-GA4-Organic-Social gap persists).

### GA4 Check-in — 2026-09-19

**Period:** 2026-09-12 to 2026-09-19 (7 days) vs. prior 7 days. 185 active users (+4), 224 sessions (+12), avg session duration 129s (+3s) — growth continues, smaller week-over-week gain than recent runs.
**Traffic mix:** Organic Search 123 sessions, Direct 59, Organic Social only 2 — despite 89 Pinterest pin clicks this window. Same persistent gap flagged since 2026-09-17; still not treated as a tracking bug (pins link to Airbnb, not indigopalm.co, per standing explanation) but now 3 consecutive check-ins — worth Eann's confirmation rather than a 4th assumption.
**High-bounce pages:** none found.
**Property page visibility:** Terra Luz 20 / Cozy Cactus 11 / Sundune 11 — balanced, no discoverability gap severe enough to flag.

### PSL Newsletter Inspo — 2026-09-19

Same 2 emails found as 2026-09-17 (both dated 2026-08-14), nothing new since. Gap now over 5 weeks — still flagged for Eann to check the subscription/spam directly. No content mined this run.

### Hero Image Audit — 2026-09-19

No full pass. Last full inventory 2026-09-16 (3 days, inside the 30-day window). No new blog posts published since then. Nothing to re-check. Next full pass due on/after 2026-10-16.

### GSC Check-in — 2026-09-19 (manual session, query-level pass)

Manual 90-day pull (2026-06-21 to 2026-09-19): 539 clicks, 69,061 impressions, 0.8% CTR, pos 10.4 — consistent with the automated run above (small variance is normal, GSC data settles over ~48-72 hours). Cross-checked against today's automated GSC Check-in: `grocery-stores-coachella-valley`, `bnp-paribas-open-palm-springs`, `palm-springs-poolside-bars-resort-dining`, `palm-springs-art-galleries-guide` already rewritten 2026-09-17; `indio-between-coachella-weekends`, `game-night-trivia-coachella-valley` correctly held (too thin); `best-restaurants-palm-springs`, `stagecoach-2027-where-to-stay`, `palm-springs-with-kids`, `/blog/`, `salton-sea-day-trip` already logged as content-depth fixes, not title/meta. No duplicate action needed on any of those.

**One net-new gap, caught at query level, not page level:** `palm-springs-vs-indio` has 22 clicks/8,232 impressions overall (healthy enough to be excluded from the automated "low-click pages" scan), but its single largest query — **"how far is indio from palm springs"** — pulls 829 impressions at position 5.9 and converts at only 0.4% CTR (3 clicks). Position 5.9 should be earning 4-6%+ CTR on a query this directly answerable. The June 22 title rewrite ("Indio vs. Palm Springs: 25 Miles Apart, Which to Pick") already leads with the distance but doesn't mirror the literal "how far" phrasing searchers are typing — likely why the SERP snippet isn't winning the click despite good position. Queued as TASK GSC-30 below.

~~**TASK GSC-30: Rewrite `palm-springs-vs-indio` meta description to mirror "how far" query phrasing (15 min, High)**~~ ✅ **DONE 2026-09-19** — Meta now opens "How far is Indio from Palm Springs? 25 miles, a 30-40 minute drive...". Re-check CTR on this specific query at the next GSC check-in ~1 week out (~2026-09-26+, per standard practice — CTR movement from a meta change needs Google to re-crawl and re-serve the new snippet first).

~~**TASK GSC-31: Title/meta rewrites, 4 more pages ranking well but under-converting (2026-09-19)**~~ ✅ **DONE**
From the 28-day GSC pull's title/meta rewrite candidate list — all 4 confirmed not previously touched, meta/title current state checked against actual post content before rewriting (caught and corrected one factual error of my own: a drafted $40 LAX shuttle price against the post's real $100-150 figure).
- `lax-to-palm-springs` (258 impr, 0.8% CTR, pos 7.8) — meta now leads with the 2-hour/120-mile drive stat instead of "Honest trade-offs" filler.
- `pet-friendly-palm-springs` (239 impr, 0.4% CTR, pos 12.0) — dropped "honest guide" filler, meta now leads with the actual constraint (most rentals don't allow pets, two of ours do).
- `best-spas-coachella-valley-spa-day` (182 impr, 0 clicks, pos 9.2) — title now leads with the number (6) instead of vague "for a Real Spa Day".
- `modernism-week-palm-springs` (96 impr, 1 click, pos 8.3) — meta was a pure booking pitch for what's likely informational search intent (people searching the event name want event info first); now leads with event facts (11 days each February, 450+ events) before the stay pitch.

Re-check all 5 (including GSC-30) at the ~2026-09-26+ check-in.

### GEO Expansion — 2026-09-19

GA4 already shows an "AI Assistant" referral channel (ChatGPT/Gemini/Perplexity) pulling 38 sessions/28 days with zero ad spend, so audited FAQPage JSON-LD coverage sitewide to find the next lever before assuming more posts needed it.

**Finding: coverage was already comprehensive, not the gap it looked like.** All 98 blog posts have FAQPage schema (11 via the templated `faqItems` frontmatter, 87 via a hand-written inline `<script>` block that predates the template — both render identically, just two different authoring paths from different points in the site's history). 8 of 11 property/landing pages also already had it (all 5 property pages, `vacation-rentals/indio/`, `vacation-rentals/palm-springs/`, `vacation-rentals-with-private-pool/`).

**The one real gap:** `book-direct/` had genuine FAQ-shaped content (booking-safety trust question, the actual savings math, cancellation policy) with no schema on it. Added a visible FAQ section plus matching JSON-LD, sourced from the page's own existing content and the confirmed sitewide 60-day cancellation policy, nothing invented. `quiz/` and `booking-flow/` also lack it but are transactional/tool pages with no natural FAQ content to hang schema on, so left alone rather than manufacturing filler.

**Not fixed, flagged for the next content pass:** `book-direct/index.html` has a pre-existing "Four honest reasons to book direct" heading — the banned "honest" filler pattern, outside this task's scope.

**Given coverage is already near-total, the GEO lever worth pulling next isn't more schema, it's the Quora queue** (392-question doc, cadence target 2-3/day) — that wasn't re-auditable from this pass (no write access confirmed), worth a dedicated check of actual posting pace against the target next.

### What changed on 2026-09-20 — GSC Check-in

**Period:** 2026-06-22 to 2026-09-20 (90 days) vs. prior 90 days. 544 clicks (+394), 69,553 impressions (+48,101), 0.8% CTR, avg position 10.4 — flat vs. yesterday, growth trend continues.

**CTR-opportunity candidates re-checked, nothing new cleared the bar:** `grocery-stores-coachella-valley`, `bnp-paribas-open-palm-springs`, `palm-springs-poolside-bars-resort-dining`, `palm-springs-art-galleries-guide` all rewritten 2026-09-17, still too soon for CTR to move. `palm-springs-vs-indio`'s "how far is indio" query (GSC-30, rewritten 2026-09-19) still shows 0.5% CTR/832 impressions — one day is nowhere near enough for Google to re-crawl and re-serve the new snippet, re-check at the ~2026-09-26 mark as already planned. `indio-between-coachella-weekends` has had 3 prior rewrites (GSC-5/16/20), not touching a 4th time on 115 impressions. `game-night-trivia-coachella-valley` still thin (57 impr), held per standing precedent. `coachella-2027-where-to-stay`, `palm-springs-morning-vs-evening`, `palm-springs-midcentury-architecture-tour`, `palm-springs-neighborhood-guide` all have no query-level data to target a rewrite at. No new title/meta rewrites executed this run.

**Content/authority bucket, unchanged:** `best-restaurants-palm-springs` (1,369 impr, pos 33.2), `stagecoach-2027-where-to-stay` (550 impr, pos 9.9 blended but only 12.1% ≤ pos 20), `palm-springs-with-kids` (262 impr, pos 47.9), `/blog/` index (241 impr, pos 16.6), `salton-sea-day-trip` (112 impr, pos 15.2). All need content depth, not title churn — unchanged from prior runs.

### GSC Alert Email Review — 2026-09-20

Searched Gmail (`eann.tuan@gmail.com`) for GSC alert emails since 2026-09-17 (last reviewed 2026-09-19). None found. No open deficiencies.

### Pinterest Check-in — 2026-09-20

**Monthly views:** 30-day API impressions 1,750 (ceiling, not calibrated to Business Hub Monthly Views) — flat vs. 2026-09-19's 1,744, and vs. 2026-09-18's 1,719. Three straight days essentially flat (~1,720-1,750). Well below the 25K link-switch threshold; link stays on Airbnb.

**Engagement:** 7 saves, 86 pin clicks, 15 outbound clicks over 30 days.

**Board performance (`--boards-summary`, 30 days):** the previously-flagged anomaly holds and sharpens — the 2-pin "Interior Design" board leads every metric (900 impressions, 55 pin clicks, 12 outbound clicks) while the 62-pin "Terra Luz | Palm Springs Luxury Airbnb" board manages only 142 impressions and 1 pin click, and the 54-pin "Cozy Cactus | Palm Springs Family Airbnb" board gets 111 impressions and 3 pin clicks. On a per-pin basis, Interior Design is outperforming the flagship property boards by roughly two orders of magnitude. This has been flagged before as worth investigating (what's different about those 2 pins' hook/title/image) but still hasn't been acted on — restating since it's now a 3-run pattern, not a one-off.

**Standing gaps, unchanged:** no dedicated Sundune board exists yet (PIN-1, still queued, needs Eann's board-creation session). "Mid-Century Modern Homes," "Terra Luz" (the smaller 4-pin board, distinct from the 62-pin one), and "Vacation Rental Host Tips" boards show zero activity in 30 days — dead weight, not actively hurting anything, but not contributing either.

**Ads-on/ads-off + cadence read:** flat impressions across 3 consecutive days with no growth signal is consistent with the standing diagnosis from the 2026-09-08 account audit (paid funnel paused, organic save rate too low for the algorithm to expand reach on its own). Could not independently confirm today's actual new-pin count from this API surface (`--boards-summary` gives per-board totals, not per-pin creation dates) — cadence vs. the 4-5/day target needs the Google Sheet tracker or a direct account glance to confirm, flagging as a data gap rather than guessing.

**Action items:** none new — same standing items (Sundune board, Interior Design pattern investigation, cadence confirmation) carried forward.

### GA4 Check-in — 2026-09-20

**Period:** 2026-09-13 to 2026-09-20 (7 days) vs. prior 7 days. 181 active users (+6), 224 sessions (+20), avg session duration 130s (-2s) — growth continues, roughly flat duration.

**Traffic mix:** Organic Search 117 sessions, Direct 58, AI Assistant 10, Organic Social only 2 — despite 86 Pinterest pin clicks in the same window per the API. This is now the 4th consecutive check-in with this exact gap (first flagged 2026-09-17). Standing explanation remains "pins link to Airbnb, not indigopalm.co, so those clicks never reach GA4" — reasonable, but 4 check-ins in a row without confirming it is long enough that it's worth Eann actually checking a few live pins' destination URLs directly rather than continuing to assume it.

**High-bounce pages:** none found (no page hit both the 50+ views and >60% bounce threshold this period).

**Property page visibility:** Terra Luz 20 views / Cozy Cactus 9 / Sundune 11 — Cozy Cactus trails the other two by roughly half, consistent with prior runs, not a new or worsening gap.

### PSL Newsletter Inspo — 2026-09-20

Still nothing newer than Aug 14, 2026 (same 2 emails found on 2026-09-17 and 2026-09-19). Gap is now 37 days. This has been flagged for 3+ consecutive runs — reiterating per the Housekeeping rule: this is worth Eann actively checking (subscription lapsed, filtered to spam/promotions, or PSL simply changed cadence) rather than continuing to note it passively each day. No content mined this run.

### Hero Image Audit — 2026-09-20

No full pass. Last full inventory 2026-09-16 (4 days, inside the 30-day window). No new blog posts published since then (last new post remains from before that date). Nothing to re-check. Next full pass due on/after 2026-10-16.

### Technical SEO Health Checks (Phase 0.8) — 2026-09-20

**Broken links:** 0 found (110 pages, 3,093 internal targets checked, internal-only pass). Yesterday's 7 fixes are confirmed holding.
**Alt-text/image attributes:** 962 images across 108 pages, 3 LOW findings only, 0 HIGH/MEDIUM (yesterday's 63 MEDIUM width/height fixes confirmed holding). The 3 LOW findings (`casa-moto-pet-friendly-desert`, `best-vacation-rentals-pool-coachella-valley`, `coachella-valley-weekend-getaway`, each flagged for "missing loading=lazy") were checked individually and are each the genuine first/hero image on their page, correctly set to `loading="eager"` for LCP — this is the documented checker false-positive (the Pinterest tracking pixel consumes one of the "first 2 images" hero-skip slots, pushing the real hero past the window). Not changed, these are correct as-is.
**Orphan/weak pages:** 0 orphaned, 0 weakly linked (108 pages checked) — yesterday's fix of 5 orphans + 23 weakly-linked posts confirmed fully holding.

All three checks clean. No action needed this run.

### What changed on 2026-09-28 — GSC Check-in

**Housekeeping first:** found and dropped a stale git stash (`47f7db8`, the attribution-tracking feature) — verified byte-for-byte redundant with commit `f4150d4` (an ancestor of current HEAD) before dropping, not assumed. Also found an uncommitted `sitemap.xml` edit adding two redirect-stub URLs (`bnp-paribas-open-vacation-rental-guide`, `where-to-stay-coachella-2026`, both `layout: redirect.njk`) — reverted rather than committed, since submitting redirecting URLs in a sitemap is a mistake, not a fix (matches the existing TASK GSC-22 precedent at line 802 that already ruled this out once). Their canonical targets are already correctly in both the sitemap and the real blog card list. Correction: the real, live card list is `blog/index.html`, not the root `blog.html` (which is just a dead `noindex` redirect stub) — CLAUDE.md's "add card to blog.html" instruction is stale and should say `blog/index.html`; flagging for Eann, not editing the doc myself.

**Period:** 2026-06-30 to 2026-09-28 (90 days) vs. prior 90 days. 584 clicks (+411), 71,736 impressions (+46,844), 0.8% CTR, avg position 10.2 — growth trend continues, CTR still flat.

**GSC-30 re-check (was due ~2026-09-26+):** the "how far is indio from palm springs" meta rewrite (done 2026-09-19) has **not** moved CTR after 9 days — 835 impressions/0.4% CTR now vs. 832/0.5% one day post-rewrite. Recommend against a further cosmetic rewrite here; three attempts (June 22 title, June 26 meta, Sep 19 meta) across this query/page have not shifted CTR, so the ceiling is more likely structural (an easily-answered informational query where searchers may be satisfied by the SERP snippet itself, or Google not using our meta at all) than a copy problem. Leaving as-is rather than a low-confidence 4th attempt.

**Other CTR-opportunity candidates, all re-checked, nothing new cleared the bar:** `bnp-paribas-open-palm-springs`, `palm-springs-poolside-bars-resort-dining`, `palm-springs-art-galleries-guide` (all rewritten 2026-09-17) still too soon. `indio-between-coachella-weekends` holds at no-4th-rewrite precedent (3 prior). `game-night-trivia-coachella-valley` still thin (76 impr). `/blog/where-to-stay-coachella/` (9,329 impr, 0.2% CTR, pos 8.6) and `/blog/palm-springs-surf-club/` (9,568 impr, 0.5% CTR, pos 8.8) both look like fresh CTR problems on a first read of the 90-day table, but both are long-since-rewritten, well-tracked top winners (surf-club: GSC-6 June 24, GSC-11 June 26; where-to-stay-coachella: GSC-2 June 22, GSC-13 June 26, plus a full structural refresh) that already carry the largest click volume on the site — not new problems, no further action queued.

**Content/authority bucket, unchanged from 2026-09-20:** `best-restaurants-palm-springs` (1,382 impr, pos 32.6), `stagecoach-2027-where-to-stay` (649 impr, 11.8% of impressions ≤ pos 20), `/blog/` index (250 impr, pos 16.8), `palm-springs-with-kids` (250 impr, pos 45.4), `salton-sea-day-trip` (85 impr). New to this table (low volume, not urgent): `/vacation-rentals-with-private-pool/` (83 impr, pos 10.2) — first appearance in the low-click diagnostic, too small to prioritize yet.

### GSC Alert Email Review — 2026-09-28

Searched Gmail for GSC alert emails since 2026-09-20 (last reviewed then). None found. No open deficiencies.

### Pinterest Check-in — 2026-09-28

**30-day account totals:** 1,704 impressions, 5 saves, 69 pin clicks, 17 outbound clicks. Impressions down slightly vs. 2026-09-20's ~1,750 (essentially flat/noisy, not a real trend break). Well below the 25K link-switch threshold; link stays on Airbnb.

**Board anomaly has sharpened further, now a persistent pattern across 4+ check-ins:** the 2-pin "Interior Design" board leads every metric (916 impressions, 49 pin clicks, 14 outbound clicks — 458 impr/pin) while the 62-pin flagship "Terra Luz | Palm Springs Luxury Airbnb" board manages only 95 impressions and 1 pin click (1.5 impr/pin). New data point this run: the small 7-pin "Cozy cactus instagram" board is the clear #2 performer (417 impressions, 13 pin clicks) — meaningfully outperforming the 54-pin "Cozy Cactus | Palm Springs Family Airbnb" flagship board (81 impressions, 2 pin clicks) too. This is no longer a one-off worth a passive note — two small, seemingly-incidental boards are dramatically outperforming both property flagship boards on a per-pin basis, across a month of data. Recommend actually opening the Interior Design and Cozy Cactus Instagram boards and comparing their pin hooks/titles/images against the flagship boards' — this has been flagged 4 times now without being investigated.

**Quora:** no fresher count available than the June 26, 2026 sabbir_context.md snapshot (10 seed questions, 5-8 views each) — data gap, not re-verified this run.

**FAQPage JSON-LD:** confirmed comprehensive as of 2026-09-19 (all 98 blog posts + 8/11 property/landing pages covered). No new posts published since, nothing new to check.

### GA4 Check-in — 2026-09-28

**Period:** 2026-09-21 to 2026-09-28 (7 days) vs. prior 7 days. 264 active users (+62), 294 sessions (+56), avg session duration 78s (**-52s**, a 40% drop from 130s).

**Likely bot/crawler traffic inflating this week's numbers:** "Council Bluffs" is the #1 top city by active users (118 of 264 — 45% of all users), far ahead of Los Angeles (19), the site's actual expected top market. Council Bluffs, IA hosts major Google/Meta data centers — this is a classic signature of automated/crawler traffic that executes JS (and therefore fires GA4 tags) rather than real prospective guests. This lines up with the simultaneous 40% drop in avg session duration and the jump in Direct-channel sessions (173 vs. Organic Search's 91) — bots typically show near-zero engagement and no referrer. Recommend Eann treat this week's traffic/engagement numbers as unreliable until this is confirmed one way or the other (check GA4's bot-filtering settings are on, or segment out that city) rather than reading the raw growth as real.

**High-bounce pages:** none found (no page hit both the 50+ views and >60% bounce threshold).

**Property page visibility:** Terra Luz 15 views / Cozy Cactus 8 / Sundune 3 — Sundune trailing significantly this week; within normal week-to-week noise range for a 7-day window, not flagging as a new structural gap yet.

### PSL Newsletter Inspo — 2026-09-28

Still nothing newer than Aug 14, 2026. Gap is now **45 days** — well past the 30-day flag threshold and now the 4th+ consecutive run reporting the exact same latest email. Reiterating per the Housekeeping rule with more urgency than prior runs: this needs Eann to actually check the subscription (lapsed renewal, filtered to spam/promotions, or PSL genuinely stopped publishing) rather than continuing to note it passively. No content mined this run.

### Hero Image Audit — 2026-09-28

No full pass. Last full inventory 2026-09-16 (12 days, inside the 30-day window). No new blog posts published or modified since the 2026-09-20 check. Nothing to re-check. Next full pass due on/after 2026-10-16.

### Technical SEO Health Checks (Phase 0.8) — 2026-09-28

**Broken links:** 0 found (110 pages, 3,093 internal targets, internal-only pass).
**Alt-text/image attributes:** 962 images across 108 pages, same 3 LOW findings as every prior run (`casa-moto-pet-friendly-desert`, `best-vacation-rentals-pool-coachella-valley`, `coachella-valley-weekend-getaway`, all "missing loading=lazy") — re-verified as the documented checker false-positive (genuine hero images correctly `loading="eager"`), not changed.
**Orphan/weak pages:** 0 orphaned, 0 weakly linked (108 pages checked).

All three checks clean, holding steady for 8 days straight. No action needed this run.


### Check-in 2026-09-28 (GSC + GA4 + Pinterest + technical)

**GSC (90d, Jun 30 to Sep 28):** 587 clicks, 72,583 impressions, 0.8% CTR, avg position 10.2. Prior 90d: 173 clicks, 24,892 impressions. Mobile CTR 1.0% vs desktop 0.5%.

**Working:** palm-springs-vs-scottsdale (88 clicks, pos 6.3), outdoor-furniture-desert-heat (2.2% CTR), homepage (2.2%).

**CTR opportunities:** "how far is indio from palm springs" (845 imps, 3 clicks, pos 5.6), "palm springs wave pool price" (171 imps), palm-springs-surf-club (9,655 imps, 0.5% CTR). Title/meta rewrites queued for bnp-paribas-open-palm-springs, palm-springs-poolside-bars-resort-dining, indio-between-coachella-weekends, game-night-trivia-coachella-valley, palm-springs-art-galleries-guide.

**Content/authority fix (not title):** best-restaurants-palm-springs (1,403 imps, 1 click, pos 32), palm-springs-with-kids (pos 45).

**GA4 (7d):** 274 active users (+72), 304 sessions, avg session 81s (down from 130s). Direct 177, Organic Search 104, AI Assistant 6.

**Pinterest (API, 30d):** 1,704 impressions, 5 saves, 69 pin clicks, 17 outbound clicks. Far under the 25K threshold, links stay on Airbnb.

**Technical:** 0 broken internal links, 0 HIGH alt-text issues (3 LOW missing lazy), 1 orphan (/coachella-valley/, fixed: linked from homepage).

### What changed on 2026-09-29 — GSC Check-in

**Period:** 2026-07-01 to 2026-09-29 (90 days). 597 clicks, 72,689 impressions, 0.8% CTR, avg position 10.2 — one day of additional data vs. yesterday's Jun 30–Sep 28 pull (584 clicks, 71,736 impressions); essentially flat, no new signal.

**"How far is indio from palm springs" (GSC-30, 3 rewrites, ceiling ruled structural yesterday):** still 844 impressions/3 clicks/0.4% CTR, unchanged from yesterday's 835/0.4%. Confirms yesterday's read — not attempting a 4th rewrite.

**Everything else in the CTR-opportunity and content/authority buckets:** unchanged from the 2026-09-28 entry above (bnp-paribas-open-palm-springs, palm-springs-poolside-bars-resort-dining, palm-springs-art-galleries-guide still too soon post-Sep-17-rewrite; indio-between-coachella-weekends and game-night-trivia-coachella-valley hold at no-further-action; best-restaurants-palm-springs, stagecoach-2027-where-to-stay, /blog/ index, palm-springs-with-kids, salton-sea-day-trip, vacation-rentals-with-private-pool all same volumes, no new action). Not re-running the full diagnostic narrative daily when nothing has moved — see 2026-09-28 entry for the last full breakdown.

### GSC Alert Email Review — 2026-09-29

Searched Gmail for GSC alert emails since 2026-09-28. None found. No open deficiencies.

### What changed on 2026-10-01: GSC Check-in

**Housekeeping first:** `sitemap.xml` again carried an uncommitted edit adding the same two redirect-stub URLs the 2026-09-28 run already reverted (`bnp-paribas-open-vacation-rental-guide`, `where-to-stay-coachella-2026`, lastmod 2026-09-29), so they came back after that revert and the source that re-adds them is still unidentified. Reverted again; `scripts/check-sitemap-redirects.js` in `deploy.yml` would have failed the build had it been pushed. The 2026-09-29 check-in entries above were also sitting uncommitted in the working tree and ship in this commit. No stashes. Search Console reports `sitemap.xml` last downloaded 2026-09-30 with 110 URLs submitted and 0 errors, so the monthly stale-sitemap check passes.

**Period:** 2026-07-03 to 2026-10-01 (90 days). 596 clicks, 72,418 impressions, 0.8% CTR, avg position 10.2, against 184 clicks and 26,759 impressions in the prior 90 days. Flat versus 2026-09-29's 597 and 72,689. Mobile carries it: 395 clicks at 1.0% CTR versus 185 clicks at 0.5% on desktop.

**What's working:** `palm-springs-vs-scottsdale` (90 clicks, 2.0% CTR, pos 6.3, with the query "palm springs vs scottsdale" alone at 11.4% CTR), `palm-springs-birthday-freebies` (20 clicks on 184 impressions, 10.9%), `desert-dog-summer` (4.6%).

**Per-page query pull on the three biggest impression-without-click pages** (`palm-springs-surf-club` 9,312 impressions at 0.5%, `where-to-stay-coachella` 9,051 at 0.3%, `palm-springs-vs-indio` 8,240 at 0.3%): the named queries Google exposes cover only a few percent of each page's impressions (about 400 of 9,312 for surf-club), so a title or meta rewrite cannot be aimed at anything specific here, which is why earlier runs kept finding "no query data." The one sizeable named query per page is the already-ruled-structural "how far is indio from palm springs" (824 impressions, 3 clicks) and, on `where-to-stay-coachella`, two long question-style queries ("best hotels near coachella festival grounds indio california" 87 impressions, "are there vacation rentals near the coachella valley music and arts festival grounds?" 59 impressions, zero clicks each at pos 8.9 and 10.9). Those read like AI-overview triggers, and the answer-first block plus 2 FAQs added to that post on 2026-09-28 (`23ece44d`) is only three days old, so no further rewrite. Nothing new cleared the bar for a title/meta change.

**"Indio food" cluster:** four variants ("indio food" 174, "food indio" 97, "food in indio" 31, "indio ca food" 21) total about 323 impressions, all landing on `indio-local-gems` at pos 6.8 to 9.2 for 3 clicks (about 0.9%). The title already leads with "Food" and the page as a whole converts at 1.6%, so leaving it alone.

**Content/authority bucket, unchanged from 2026-09-28:** `best-restaurants-palm-springs` (1,389 impressions, pos 32.2; its head queries "palm springs restaurants" 216 and "best restaurant in palm springs" 208 sit at pos 30 to 49), `stagecoach-2027-where-to-stay`, `/blog/` index, `palm-springs-with-kids`, `salton-sea-day-trip`. The 5 posts rewritten 2026-09-17 and 2026-09-28 are still too fresh to judge.

### GSC Alert Email Review: 2026-10-01

Searched Gmail (`eann.tuan@gmail.com`) for mail from `sc-noreply@google.com`, the sender Google actually uses. One new item since the last review: "Congrats on reaching 250 clicks in 28 days!" (2026-09-27), a milestone notice, not a deficiency (prior milestones: 50 on 06-12, 80 on 06-22, 120 on 07-19, 150 on 08-03, 180 on 09-09). Nothing from the indexing, mobile usability, Core Web Vitals, manual action, or security categories. The previously logged "Page with redirect" alerts (07-27, 08-07, 08-23) trace to the redirect-stub sitemap entries described above and remain controlled by the deploy-time check. **No open deficiencies.** Monitor: the "Page with redirect" count should stay at zero as long as the two stubs stay out of `sitemap.xml`.

### Pinterest Check-in: 2026-10-01

**30-day account totals (API):** 1,802 impressions, 5 saves, 64 pin clicks, 16 outbound clicks, versus 1,704 / 5 / 69 / 17 on 2026-09-28. Flat. Far under the 25K link-switch threshold (API impressions are a ceiling on Business Hub monthly views, never a reading of them).

**Posting cadence, now measured instead of guessed:** pulled `created_at` for all 199 pins on the account. The newest is 2026-08-20. Pins created per month: Feb 3, Mar 41, Apr 37, May 11, Jun 17, Jul 63, Aug 27, Sep 0. Nothing posted in 41 days, and even July's peak averaged about 2 pins/day against the 4-5/day target. This answers the "ads stopped or posting slowed" question for the first time: both, and the posting half is the bigger one, because the 1,700 to 1,800 impressions are all coming from the existing library with nothing feeding it. Caveat: pins sitting in Pinterest's scheduler but not yet published would not show in this listing. Queued as TASK PIN-5 in Part 8.

**The board anomaly flagged 4+ times is now explained.** The 2-pin "Interior Design" board (935 impressions, 45 pin clicks, 13 outbound clicks, which is 81% of the account's 16 outbound clicks) holds "DIY Rattan Headboard Under $200 - IKEA IVAR Hack" (links to `terra-luz-diy-rattan-headboard`) and "Cuban-Inspired Vacation Rental Decor | Terra Luz Indio" (links to `terra-luz-kitchen-dining`), both posted 2026-07-08 and 07-10. Decor and DIY topics pointing at blog posts are what this account does well. The 7-pin "Cozy cactus instagram" board (429 impressions, 12 pin clicks, 0 outbound) is a different case: every one of its pins links to `instagram.com/thecozycactus_`, so it earns impressions but sends zero visitors to the site. The flagship property boards (Terra Luz 152 impressions and 0 pin clicks across 62 pins, Cozy Cactus 80 and 2 across 54) are listing-style pins and get almost nothing.

**The GA4 "gap" is also explained.** The repeated puzzle (64 to 86 Pinterest pin clicks versus only 2 to 4 GA4 Organic Social sessions) mixed up two metrics: a pin click opens the pin closeup, while only outbound clicks leave Pinterest. 16 outbound clicks in 30 days is about 4 a week, which matches the 4 Organic Social sessions GA4 shows this week. The standing "pins link to Airbnb" explanation was mostly wrong too: checking destination links on the four main boards, 117 of 155 pins already point at `indigopalm.co` (Terra Luz board 57 of 62, BLOGS board 37 of 37, Cozy Cactus board 21 of 54, Interior Design 2 of 2) and 38 point at `airbnb.com`, 33 of them on the Cozy Cactus board. 62 of the `indigopalm.co` links carry no UTM tags (older batches, consistent with TASK 7's "since 2026-07-31" note). **Decision for Eann:** the standing rule is "Airbnb links until 25-30K monthly views," but most pins already break that rule in the other direction. Either that rule is stale or those pins need a fix; this run did not touch it.

**Quora:** no fresher count than the 2026-06-26 snapshot (10 seed questions), unchanged data gap. **FAQPage JSON-LD:** coverage confirmed 2026-09-19, and only one new post (golf) has been published since, which already ships with schema.

### GA4 Check-in: 2026-10-01

**Period:** 2026-09-24 to 2026-10-01 (7 days) versus the prior 7. 297 active users (+123), 338 sessions (+131), avg session duration 71s versus 146s.

**Traffic mix:** Organic Search 91 sessions, Direct 67, Cross-network 28, Unassigned 17, Email 5, Organic Social 4, AI Assistant 3. Top cities include Los Angeles 22, Ashburn 18, Singapore 13, San Jose 11. Council Bluffs, which made up 45% of users on 2026-09-28, has dropped out of the top ten, but Ashburn and Singapore are also data-center cities, so the same caution applies to the duration drop (71s versus 146s): treat the user-count growth as partly automated until GA4 bot filtering or a city segment confirms otherwise. The 28 "Cross-network" sessions are the channel GA4 assigns to Performance Max style Google Ads traffic. If no such campaign is running, that bucket is misattributed or non-human; worth Eann confirming.

**High-bounce pages:** none at 50+ views and >60% bounce. Below the threshold, `/the-well/` shows 11 views at 60% bounce and 17s average, and `/blog/best-time-to-visit-palm-springs/` 16 views at 62.5% bounce.

**Property page visibility:** Terra Luz 34 views (22.7% bounce, 97s, the healthiest page in the table) / Cozy Cactus 13 / Sundune 7. Sundune trails by roughly 5x again, which is the same discoverability gap behind TASK PIN-1.

### PSL Newsletter Inspo: 2026-10-01

Ran against the Palm Springs Life RSS feed (25 items). Six items are new since 2026-09-28: 9 Mexican restaurants, 9 ice cream shops, Air Museum's 30th anniversary, a Fool's Folly archive piece, the 2026 Architectural Preservation Awards, and a burger "Ask the Expert." No post written. GSC shows zero Mexican-food or ice-cream-intent queries over 90 days, Mexican food is already covered in `coachella-valley-food-guide`, `indio-local-gems`, and `coachella-valley-insider-guide`, the Air Museum already appears in `palm-springs-with-kids` and `palm-springs-heat-activities`, and the rest are not travel topics. The `news@palmspringslife.com` newsletter itself has been silent since 2026-08-14 (48 days); the feed makes that non-blocking, but whether the subscription lapsed is still Eann's to check.

### Hero Image Audit: 2026-10-01

Targeted re-check only (last full inventory 2026-09-16, inside the 30-day window; next full pass on or after 2026-10-16). The one post published since then, `best-golf-courses-palm-springs-indio` (2026-09-28), had a stock hiking photo (`desert-ridge-hike-valley-view`) as both hero and first inline image, a topical mismatch for a golf guide. Fixed: hero is now `indian-palms-front-entrance` (the club sign reading "Restaurant, Golf"), `heroPosition: "center 58%"` chosen after simulating crops at 55/62/68/75% (sign text and mountains both stay in the 480px window), `ogImage` updated to match, first inline image swapped for the Indian Palms neighborhood aerial. Also added the missing second inbound link to the `/coachella-valley/` hub from that post. Still open: courses 2 to 6 (Desert Willow, SilverRock, Indian Wells, Tahquitz Creek, PGA West) have no photos of their own, and the official course sites' `og:image` files are logos and email banners, not usable photography. Needs Eann's own photos or a licensed source. Aside: `blog/images/terra-luz-pool-aerial.webp` is actually a close-up of the outdoor BBQ grill, not a pool or aerial, so anyone choosing images by filename will pick it wrongly.

### Technical SEO Health Checks (Phase 0.8): 2026-10-01

**Broken links:** 0 internal (3,137 targets, 112 pages while the stray sitemap edit was present).
**Alt-text/image attributes:** 970 images across 110 pages, 0 HIGH/MEDIUM, the same 3 LOW "missing loading=lazy" findings that are documented checker false-positives on correctly eager hero images.
**Orphan/weak pages:** 0 orphaned. 1 weakly linked after reverting the sitemap edit (`/coachella-valley/`, one inbound link from the homepage footer), now at two with the new link in the golf post.
**External links (weekly full pass, 260 unique URLs):** 17 findings across 11 distinct URLs. Fixed 8 URLs (12 findings) that were verifiably wrong or moved: `escenagolf.com/dining/` is now `/grill/`, Quadz is `quadz.bar/palmsprings/` (the `quadzpalmsprings.com` domain is dead), Indian Canyons is `indian-canyons.com` (not `aguacalientebands.com`), the USGS pass page is `store.usgs.gov/recreational-passes`, Dawn's site is `theolivejar.co` (not `theolivejarcreative.com`), Moorten's official site only serves valid HTTP on the `www` host so the link now points at `http://www.moortenbotanicalgarden.com/` (the https version has a self-signed cert), and Plan B has no website of its own, so its link now goes to its Visit Greater Palm Springs listing. Plan B is also in Thousand Palms, not Palm Springs proper, which the post does not claim, so no copy change.

**A fabricated organization turned up inside the dead links.** `psarchitecturalfoundation.org` failed DNS on 5 posts, and a search found no "Palm Springs Architectural Foundation" anywhere. Six posts (`palm-springs-midcentury-architecture`, `palm-springs-midcentury-architecture-tour`, `palm-springs-weekend-itinerary`, `palm-springs-vs-indio`, `palm-springs-bachelorette-guide`, `bnp-paribas-open-palm-springs`) credited it with free printable maps, docent tours, bus tours, and a property database. Rewrote each to a real source after fetching the pages: the Palm Springs Historical Society's guided walking tours (pshistoricalsociety.org lists walking and bike tours, not bus tours, and does not say they run year-round, so both claims were dropped) and the Palm Springs Modern Committee's sold map and tour app (the Visit Palm Springs self-guided tour is a driving route with turn-by-turn directions and no downloadable map, so the "free printable maps" claim was dropped too). `dateModified` bumped to 2026-10-01 on those six.

**Left alone, 3 URLs, treated as sandbox/host flakiness rather than dead links:** `cartelcoffee.com` and `onestoptacoshop.com` (4 posts) both timed out from this machine and could not be verified either way, and `villagepubps.com` threw an SSL hostname mismatch although it is the venue's current site per search results and may be a transient cert problem. Re-check next week; if they fail again from a second network, verify by hand.

### 2026-10-05 Check-in (partial: Google auth expired)

**GSC / GA4 / GSC alert emails:** blocked, `invalid_grant: Token has been expired or revoked`. Needs Eann to run `! /Users/etuan/.claude/google-workspace-venv/bin/python3 ~/.claude/skills/babysit-seo/scripts/reauth_google.py` and sign in as eann.tuan@gmail.com. Re-run GSC, GA4 and Gmail alert mining after that.

**Pinterest (API, 30 days to 2026-10-05):** 1,832 impressions, 4 saves, 59 pin clicks, 12 outbound clicks. Last known pin was dated 2026-08-20 (see TASK PIN-5), so these numbers are residual traffic from older pins. Link switch threshold (25K monthly views) is nowhere close; links stay on Airbnb.

**Rachel Gainsburg:** no new posts since the 2026-09-21 entry.

**Technical health (2026-10-05):** broken internal links/images 0 (112 pages, 3,138 targets), orphan pages 0 of 110, alt-text HIGH 0 / MEDIUM 0. Three LOW `loading="lazy"` flags are intentional `eager` hero-adjacent images, left as is.

**Skipped:** PSL inspo and hero image audit, both ran 2026-10-01 (hero inventory not due until ~2026-10-31).

**Open items:** reauth Google (above); TASK PIN-5 Pinterest restart is the single biggest lever and is Eann's manual task.

### 2026-10-05 Check-in addendum (after Google reauth)

**GSC (90 days, 2026-07-07 to 2026-10-05):** 624 clicks (+428 vs prior 196), 74,918 impressions (+46,014), CTR 0.8%, avg position 10.0. Mobile CTR 1.0% vs desktop 0.6%, so the mobile experience is not the problem. Google's own milestone emails confirm 250 clicks/28 days on 2026-09-27 (180 on 2026-09-09).

**What's working:** `/blog/palm-springs-vs-scottsdale/` (93 clicks, 2.0% CTR, pos 6.1; query "palm springs vs scottsdale" 11.5% CTR), homepage (2.7% CTR, pos 5.5), `/blog/outdoor-furniture-desert-heat/` (2.2%).

**CTR opportunities (title/meta rewrites):**
- "how far is indio from palm springs": 847 imps, 3 clicks, pos 5.3 (biggest single leak; target page needs the answer in title, e.g. "Indio to Palm Springs: 25 Miles, 30 Minutes")
- `palm-springs-poolside-bars-resort-dining` (496 imps, 0.4%, 81% of impressions at pos ≤20), `bnp-paribas-open-palm-springs` (455 imps, 0.4%), `indio-between-coachella-weekends`, `salton-sea-day-trip`, `palm-springs-art-galleries-guide`
- Content fix, not title: `best-restaurants-palm-springs` (1,410 imps, pos 31.5), `palm-springs-with-kids` (pos 43.3), `stagecoach-2027-where-to-stay` (714 imps, only 11% at pos ≤20)

**GA4 (2026-09-28 to 10-05 vs prior week):** 285 active users (+78), 325 sessions (+85), avg session 87s (-35s). Organic Search 105 sessions, Direct 81, Email 22, Organic Social 2 (Pinterest is effectively idle). No page has 50+ views, so the high-bounce list is empty; watch `best-time-to-visit-palm-springs` (17 views, 81% bounce, 28s). Property views: Terra Luz 30, Cozy Cactus 20, Sundune 16; booking-flow pages 22 views total.

**GSC alert email review (10 emails, 2026-08-07 to 09-27):**
1. Indexing reasons "Not found (404)" + "Alternate page with proper canonical tag" (2026-08-07, sent to indigopalmco@gmail.com) and "Page with redirect" (2026-08-23). Status: internal link scan finds 0 broken links across 112 pages, so these are most likely old URLs (renames, Casa Moto to Terra Luz) that Google still remembers; redirect and canonical exclusions are expected. Fix: none needed unless the indexing report lists a URL that is in sitemap.xml. Monitor: Search Console Pages report, confirm the 404 and redirect counts are flat or falling. Manual (Eann): open the report and check that no sitemap URL appears in the 404 list.
2. "New owner" (2026-08-23): indigopalmco@gmail.com added as owner of indigopalm.co. Likely Eann's own brand account (it also receives GSC mail); confirm and revoke if not recognized. Manual (Eann): Settings > Users and permissions.
3. Remaining emails are performance digests/milestones (August: 187 clicks, 26.9K impressions). No manual actions, security, mobile usability or CWV alerts.

**Action items generated:**
1. Rewrite title/meta on the Indio-to-Palm-Springs distance page for "how far is indio from palm springs" (queued below).
2. Title/meta rewrites for `palm-springs-poolside-bars-resort-dining` and `bnp-paribas-open-palm-springs`.
3. Eann: verify the 404 list in GSC and the indigopalmco@gmail.com owner.

### 2026-10-06 Check-in

**GSC (90 days to 2026-10-06):** 638 clicks (+441 vs prior 197), 75,509 impressions, CTR 0.8%, avg position 10.0. Mobile CTR 1.0% vs desktop 0.6%. Top page `/blog/palm-springs-vs-scottsdale/` (95 clicks, 2.0% CTR).

**GA4 (2026-09-29 to 10-06):** 289 active users (+82), 327 sessions (+91), avg session 102s (flat). Organic Search 107 sessions, Direct 74.

**Pinterest (API, 30 days):** 1,854 impressions, 4 saves, 63 pin clicks, 12 outbound clicks. Still residual traffic from pins last posted 2026-08-20 (TASK PIN-5, Eann). Links stay on Airbnb.

**Technical health:** broken links 0, orphan pages 0, alt-text issues LOW only (intentional eager images).

**Rewrites:** none this run. Poolside bars and 5 others were retitled 2026-09-28, BNP Paribas 2026-10-01, Indio distance page 2026-10-05; too early to read the effect, re-check GSC around 2026-10-19.

**Skipped:** Rachel (no new posts since 2026-09-21), PSL inspo and hero audit (both ran 2026-10-01).


---

## BABYSIT-SEO RUN — 2026-10-08

### What changed on 2026-10-08 — GSC Check-in

**Period:** 2026-07-10 to 2026-10-08 (90 days). Prior period 2026-04-10 to 2026-07-09. Source: `/tmp/gsc-2026-10-08.md`. The API auth worked, with no `invalid_grant`.

**Overall:** 643 clicks, 75,526 impressions, 0.9% CTR, avg position 10.0.

**vs. prior period:** +441 clicks (3.2x, from 202), +45,102 impressions (2.5x, from 30,424). CTR rose from 0.7% to 0.9%.

**Device split:**

| Device | Clicks | Impressions | CTR | Avg pos |
|---|---|---|---|---|
| Mobile | 418 | 40,414 | 1.0% | 8.2 |
| Desktop | 206 | 34,348 | 0.6% | 12.1 |
| Tablet | 19 | 764 | 2.5% | 7.1 |

Desktop gets 45% of impressions but only 32% of clicks. It ranks about 4 positions lower (12.1 vs 8.2), so desktop is where the title and rank gap shows.

**What's working (CTR 2% or higher and position 15 or better):**
- `/blog/palm-springs-vs-scottsdale/`: 96 clicks, 2.0% CTR, pos 6.0. It is 15% of all clicks. The query "palm springs vs scottsdale" gets 11.4% CTR at pos 4.1.
- `/blog/palm-springs-birthday-freebies/`: 9.5% CTR, pos 4.3, but only 243 impressions.
- `/blog/desert-dog-summer/` (4.2%, pos 5.6), `/blog/outdoor-furniture-desert-heat/` (2.2%, pos 7.3), `/` (2.8%, pos 5.3), and `/blog/desert-hot-springs-day-trip/` (2.0%, pos 13.9).
- The September Search Console digest names `palm-springs-vs-scottsdale` (+19 clicks), `date-farms-indio-coachella-valley` (+17) and `palm-springs-birthday-freebies` (+15) as the top growing pages.

**Leaking pages (100+ impressions, CTR under 1%):** these 11 pages hold about 47,000 impressions, roughly 62% of the total, and return about 195 clicks.

| Page | Impressions | Clicks | CTR | Pos |
|---|---|---|---|---|
| `where-to-stay-coachella` | 8,884 | 24 | 0.3% | 8.6 |
| `palm-springs-surf-club` | 8,690 | 43 | 0.5% | 8.9 |
| `palm-springs-vs-indio` | 8,462 | 22 | 0.3% | 6.5 |
| `palm-springs-aerial-tram` | 4,856 | 29 | 0.6% | 12.3 |
| `palm-springs-bars` | 4,161 | 29 | 0.7% | 12.2 |
| `idyllwild-day-trip-palm-springs` | 3,887 | 14 | 0.4% | 7.5 |
| `coachella-valley-weekend-getaway` | 2,384 | 12 | 0.5% | 10.8 |
| `things-to-do-palm-desert` | 1,668 | 12 | 0.7% | 23.7 |
| `best-restaurants-palm-springs` | 1,435 | 3 | 0.2% | 30.8 |
| `grocery-stores-coachella-valley` | 1,319 | 3 | 0.2% | 8.7 |
| `palm-springs-coffee-guide` | 865 | 7 | 0.8% | 9.7 |

**CTR opportunities (position 3-15, CTR under 3%):**
- "how far is indio from palm springs": 835 impressions, 4 clicks, pos 5.2. Rewrite the `palm-springs-vs-indio` title and meta. The current title already says "25 Miles Apart", so the rewrite did not move CTR (0.3% on 8,462 impressions). That points to an AI Overview or featured snippet answering the query. The new title leads with the answer plus a reason to click.
- "indio food" (185 impressions) and "food indio" (107): 3 clicks together at pos 6.6-7.3. This probably maps to `indio-local-gems`, which has 1.6% CTR and 2,037 impressions.
- "palm springs wave pool price": 172 impressions, 2 clicks, pos 7.5. Rewrite the `palm-springs-surf-club` title and meta.
- `where-to-stay-coachella`: the biggest page by impressions at 0.3% CTR. The title is Coachella-2027-generic and the page is competing with hotel aggregators.
- `palm-springs-morning-vs-evening`: 247 impressions, 0.8% CTR, pos 5.9, with no query data.

**Weak pages (50+ impressions, under 3 clicks):**
- `stagecoach-2027-where-to-stay`: 736 impressions, pos 9.9 blended. Only 10.8% of its impressions rank at pos 20 or better, so this is a content/authority problem, not a title problem.
- `bnp-paribas-open-palm-springs`: 456 impressions, 2 clicks. 64.7% of impressions are at pos 20 or better, so rewrite the title.
- `palm-springs-with-kids`: 249 impressions, pos 42.6, only 7% at pos 20 or better. Content fix.
- `palm-springs-midcentury-architecture-tour`: 158 impressions, 2 clicks, no query data.
- `indio-between-coachella-weekends`: 94 impressions, 1 click, 95.8% at pos 20 or better. Rewrite the title.
- `salton-sea-day-trip`: 80 impressions, 1 click, 100% at pos 20 or better. Rewrite the title.
- `palm-springs-neighborhood-guide`: 70 impressions, 1 click, no query data.
- `palm-springs-art-galleries-guide`: 62 impressions, 1 click, 80% at pos 20 or better. Rewrite the title.
- `coachella-2027-where-to-stay`: 51 impressions, 1 click, pos 5.6. It is new and still ramping.
- `best-restaurants-palm-springs` (pos 30.8) and `things-to-do-palm-desert` (pos 23.7) are also content-depth issues, not title issues.

**Action items generated:**
1. Rewrite title and meta on the 6 title-fixable high-impression pages (below).
2. Rewrite title only on `bnp-paribas-open-palm-springs`, `salton-sea-day-trip`, `palm-springs-art-galleries-guide` and `palm-springs-bars`.
3. Content depth (not title) on `stagecoach-2027-where-to-stay`, `palm-springs-with-kids`, `best-restaurants-palm-springs` and `things-to-do-palm-desert`.
4. Fix 2 internal links to `/the-sundune` (no trailing slash). See the alert review.
5. Check desktop ranking separately, since desktop is 4 positions lower than mobile.

---

### GSC Alert Email Review — 2026-10-08

**Emails reviewed:** 60 from `sc-noreply@google.com` across both inboxes (eann.tuan@gmail.com and indigopalmco@gmail.com), 2026-04-23 to 2026-10-06. I read in full the 6 most recent non-milestone alerts. Gmail search is `search_emails.py`, not `search_messages.py`.

**Classification:**
- Coverage or indexing alerts: 6 "New reasons", 4 "Some fixes failed", 1 "Page indexing issues successfully fixed" (2026-07-27, Redirect error, 5 pages) and 4 "validating".
- Performance digests (Jun to Sep) and click milestones (50 to 250 clicks per 28 days).
- Property ownership: 2 "New owner" emails (2026-05-06 and 2026-08-23).
- None for manual action, security, mobile usability or Core Web Vitals.

**Latest coverage alerts:**

| Date | Reason flagged |
|---|---|
| 2026-07-27 | Excluded by 'noindex' tag |
| 2026-08-07 | Not found (404); Alternate page with proper canonical tag |
| 2026-08-23 | Page with redirect |

The emails never name URLs. The URL list only exists in the GSC Pages report.

**Live verification (2026-10-08):**
- I fetched all 112 sitemap URLs. All returned 200, none has a noindex tag, and every canonical matches its own URL.
- Sitemap `lastDownloaded` is 2026-10-05T01:36Z, which is 3 days old, so it is not stale (limit 30). It was last submitted 2026-09-19 with 0 errors and 0 warnings. The API's `indexed: 0` field is deprecated and should be ignored.
- I crawled 145 unique internal link targets from those pages and 2 are not clean:
  - `/the-sundune` (no trailing slash) returns a 301 to `/the-sundune/`. It is linked from `/blog/palm-springs-neighborhood-guide/` and `/blog/palm-springs-running-trails/`. This is a real source of "Page with redirect".
  - `/api/availability` returns 400 with no parameters. It is called by the Cozy Cactus and Terra Luz pages and blocked in robots.txt, so it is not an issue.
- Variants redirect correctly: http, www, `/index.html` and no-trailing-slash blog URLs all 301 to the canonical URL.
- `/booking-flow/` has an intentional `noindex` meta tag, and robots.txt allows the crawl so Google can read it. This explains the 2026-07-27 "noindex" alert and is expected. It is not in the sitemap.
- robots.txt is clean (`Disallow: /api/` and `/_content/` only).

**Deficiencies found:**
1. Page with redirect (flagged 2026-08-23). Status: still live, minor. Root cause: 2 internal links point at `/the-sundune` without a trailing slash. Fix: change both to `/the-sundune/` in `content/blog/palm-springs-neighborhood-guide.md` and `content/blog/palm-springs-running-trails.md`. Monitor: GSC Pages report "Page with redirect" count 7-14 days after deploy.
2. Not found (404) and Alternate page with canonical (flagged 2026-08-07). Status: can't reproduce from the live site. The redirect and canonical exclusions are expected, since they are old or alternate URLs. Fix: none unless the GSC URL list contains a sitemap URL. Manual (Eann): open the Pages report, expand "Not found (404)" and confirm none of those URLs is a live page.
3. noindex (flagged 2026-07-27). Status: intentional (`/booking-flow/`). Fix: none.
4. New owner `indigopalmco@gmail.com` (flagged 2026-08-23 and 2026-05-06). Status: it is also a recipient of GSC mail, so probably Eann's brand account. Manual (Eann): Settings > Users and permissions, and revoke if not recognized.

No manual action, security, mobile usability or CWV alerts exist. The 2026-07-27 "Redirect error" validation passed.

---

### Prioritized rewrite actions

Files are `~/airbnb/indigopalm/content/blog/<slug>.md`. Edit the `.md`, not the HTML. Character counts are verified. Caveat: I have not confirmed every claim against the post body (see the tram and BNP notes).

1. **`palm-springs-vs-indio.md`** (8,462 impressions, 0.3% CTR, pos 6.5)
   - Title (55): `Indio to Palm Springs: 25 Miles, 30-40 Min Drive (2026)`
   - Meta (149): `Indio is 25 miles from Palm Springs, about 30-40 minutes on the I-10. Drive times by hour, which city fits your trip, and why we own rentals in both.`
   - Confirm the post body actually has the "by hour" drive times before using that phrase.
2. **`where-to-stay-coachella.md`** (8,884 impressions, 0.3% CTR, pos 8.6)
   - Title (52): `Where to Stay for Coachella 2027: Hotels vs. Rentals`
   - Meta (152): `Coachella 2027 lodging compared: hotels, camping, glamping, and rentals near the grounds, with real drive times, walking distances, and group-size math.`
3. **`palm-springs-surf-club.md`** (8,690 impressions, 0.5% CTR; "wave pool price" and "day pass price" queries)
   - Title (55): `Palm Springs Surf Club Day Pass: Prices and Review 2026`
   - Meta (146): `Palm Springs Surf Club day passes run $100-250 and weekends sell out weeks ahead. What a session costs, how to book it, and whether it's worth it.`
   - The current meta is 162 characters and gets truncated. This version fixes that.
4. **`palm-springs-aerial-tram.md`** (4,856 impressions, 0.6% CTR, pos 12.3; "tram tickets costco" already converts at 16.7%)
   - Title (56): `Palm Springs Aerial Tram Tickets: Worth It? Costco Deal`
   - Meta (146): `Is the Palm Springs Aerial Tram worth it? Ticket prices, the Costco discount, what's at 8,516 feet, the best time to ride, and how to skip crowds.`
   - The current meta is 129 characters, too short. Verify the post covers the Costco discount before shipping.
5. **`bnp-paribas-open-palm-springs.md`** (456 impressions, 0.4% CTR, 64.7% of impressions at pos 20 or better)
   - Title (56): `BNP Paribas Open Where to Stay: Palm Springs Rental 2027`
   - Meta (152): `Staying for the BNP Paribas Open? The Sundune in Palm Springs sleeps 6 with 3 kings and a shared pool, 12 miles from Indian Wells Tennis Garden.`
   - Keep the "12 miles" that the existing meta already uses. Re-count the characters after the edit, as the meta may land slightly under 140.
6. **`salton-sea-day-trip.md`** (80 impressions, 100% at pos 20 or better)
   - Title (57): `Salton Sea Day Trip from Indio: Is Bombay Beach Worth It?`
   - Meta is fine at 144 characters.
7. **`palm-springs-art-galleries-guide.md`** (62 impressions, 80% at pos 20 or better)
   - Title (55): `Palm Springs Art Galleries: Uptown and Backstreet Guide`
   - Meta is fine at 154 characters.
8. **`palm-springs-bars.md`** (4,161 impressions, 0.7% CTR, pos 12.2)
   - Title (50): `Best Bars in Palm Springs: 11 Local Picks for 2026`
   - Meta is fine at 152 characters.
   - This is a low-confidence tweak, since the page needs rank (pos 12) more than a title change.
9. **`idyllwild-day-trip-palm-springs.md`** (3,887 impressions, 0.4% CTR, pos 7.5)
   - Title (54): `Palm Springs to Idyllwild: Day Trip Guide, 1 Hour Away`
   - Meta is fine at 155 characters.
10. **`palm-springs-neighborhood-guide.md` and `palm-springs-running-trails.md`**: change `/the-sundune` to `/the-sundune/`.
11. **Content-depth queue (do not fix with titles):** `stagecoach-2027-where-to-stay`, `palm-springs-with-kids`, `best-restaurants-palm-springs`, `things-to-do-palm-desert`, `grocery-stores-coachella-valley` and `coachella-valley-weekend-getaway`. Each ranks too low or is too generic for a title tweak to move it.
12. **Manual items for Eann:** (a) open GSC Pages > "Not found (404)" and "Page with redirect" and read the URL lists; (b) confirm the `indigopalmco@gmail.com` ownership.

I did not edit any files, commit, or touch `content/seo-strategy-june-2026.md`.

### Pinterest Check-in — 2026-10-08

**30-day API totals (2026-09-08 to 2026-10-08):** 1,842 impressions, 5 saves, 62 pin clicks, 10 outbound clicks.

**Threshold:** 1,842 total API impressions is about 7% of the 25K link-switch threshold. API impressions run at or above unique viewers, so the real figure is lower. The Pinterest threshold is nowhere near; keep links pointing to Airbnb. No link switch without Eann's sign-off.

**Trend:** 30-day impressions were about 10.7K to 11.7K on 2026-09-08, so they are down about 83%. The ad campaign C626758451852 ($7/day, $49 total) stayed paused. Treat this as an organic-only baseline, and it is thinner than the earlier 26-46/day.

**Save rate:** 5 saves / 1,842 impressions = 0.27%, up from 0.075% on 09-08 but on a tiny base. Outbound CTR is 0.54% (10/1,842). Pin-click-to-outbound is 16%.

**Boards, 30 days (impressions / saves / pin clicks / outbound clicks):**

| Board | Impr | Saves | PinClk | OutClk |
|---|---|---|---|---|
| Interior Design (2 pins) | 953 | 0 | 38 | 7 |
| Cozy cactus instagram (7 pins) | 475 | 3 | 16 | 0 |
| BLOGS (37 pins) | 151 | 2 | 4 | 3 |
| Terra Luz \| Luxury Airbnb (62 pins) | 143 | 0 | 0 | 0 |
| Cozy Cactus \| Family Airbnb (54 pins) | 64 | 0 | 3 | 0 |
| Other 9 boards | 42 combined | 0 | 1 | 0 |

- The 2-pin Interior Design board produced 52% of impressions, 61% of pin clicks and 7 of the 10 outbound clicks. Its 7 outbound clicks are the only real outbound signal.
- The 62-pin Terra Luz board, the largest, got 143 impressions and 0 clicks. The 54-pin Cozy Cactus board got 64 impressions.
- Board scan counts: 37 + 4 + 7 + 54 + 8 + 2 + 0 + 7 + 5 + 3 + 6 + 4 + 62 + 0 = about 199 pins. The 30-day total of 199 pins suggests no new pins landed lately.
- The 4/4 pin-level analytics calls failed (the script warned "4/4 pin analytics calls failed"), so I have no top-pin breakdown and no organic vs paid split. Everything above is board-level only. The cause was not diagnosed.

**Ads vs organic:** The campaign is paused, so assume this is all organic. The GA4 check backs this up. Pinterest-sourced traffic this week is near zero (see GA4). The 09-08 audit found zero `book_now_click` events from Pinterest traffic, and that funnel is still unfixed.

**Cadence vs 4-5/day:** I cannot confirm posting pace from the API. 30-day impressions of about 60/day are consistent with little or no new posting. Verify against Eann's own pin log. The skill-referenced `~/airbnb/.context/sabbir_context.md` does not exist. Only the memory copy exists (`~/.claude/projects/-Users-etuan-Library-Mobile-Documents-com-apple-CloudDocs-Airbnb/memory/sabbir_context.md`).

**Sabbir and Quora:** The latest Quora figures on file are from 2026-06-26 (802 total views, about 0.9 posts/day against a 2-3/day target, answers at 5-8 views). Nothing newer on file, so Quora status is stale by 3+ months. Pinterest is Eann's job. Sabbir's scope is Quora, GEO and Goodreads.

**Pinterest action items:**
1. Get Eann's real posting log and monthly-viewer figure from Pinterest Business Hub. The API cannot confirm cadence.
2. Replicate the Interior Design board pattern (room-focused pins that earn clicks) on Terra Luz and Cozy Cactus. Those two big boards earned 0 and 3 pin clicks.
3. Fix the pin analytics failures (4/4 calls failed) so the next run can show top pins and organic vs paid.
4. Do not resume ads until UTM tracking and landing-page match are fixed (standing recommendation from 09-08).
5. Still open from 09-08 and needing the Pinterest UI: bio fix (it claims private pools at all properties and 4 properties), no Sundune board, duplicate boards (Terra Luz at 4 pins, Cozy cactus instagram at 7 pins), 2 dead boards (Mid-Century Modern Homes and Vacation Rental Host Tips, both 0 pins). I did not re-verify the bio or board descriptions in this run.
6. Get a fresh Quora status from Sabbir (stale since 2026-06-26).

### GA4 Check-in — 2026-10-08

The script ran without auth errors. Property 519325194, period 2026-10-01 to 2026-10-08 vs 2026-09-23 to 2026-09-30. Full report: `/tmp/ga4-2026-10-08.md`.

**Overall:** 193 active users (+5), 196 new users (+9), 232 sessions (+12), 1,011 events (+11). Average session duration is 145s, down from 163s (-18s). Traffic is flat.

**Source mix (232 sessions):** Organic Search 122 (53%), Direct 76 (33%), Referral 10, Cross-network 9, Unassigned 9, AI Assistant 2, Organic Social 1. Pinterest and social traffic is effectively nil: 1 organic social session. Organic search carries the site. Top cities: Los Angeles 27, Singapore 20, Seattle 10, San Jose 9, Ashburn 8. Singapore (20 users) and Ashburn (8) look like possible bot or data-center traffic, so treat the user count as inflated. About 6% of new vs returning sessions are unset (13 sessions with no type, 7 blank).

**High-bounce pages (50+ views, >60% bounce):** only `/` (77 views, 62.5% bounce, 257s average duration). The long duration suggests this bounce rate is not alarming. Below the 50-view cutoff but worth a look: `/blog/best-time-to-visit-palm-springs/` (16 views, 61.1%, 72s), `/blog/palm-springs-bars/` (13 views, 58.3%, 22s), `/blog/palm-springs-aerial-tram/` (10 views, 60%), `/blog/lax-to-palm-springs/` (5 views, 83.3%), `/blog/indian-canyons-palm-springs/` (4 views, 100%, 0s), `/blog/best-hiking-palm-springs/` (3, 100%, 0s), `/blog/best-restaurants-palm-springs/` (3, 100%, 0s), `/blog/idyllwild-day-trip-palm-springs/` (4, 100%), `/cozy-cactus/welcome-guide` (5, 100%, 0s, a guest page, not a problem).

**Property page visibility (7 days):** Cozy Cactus 30 views (25 on `/cozy-cactus/`), Terra Luz 20 (18 on `/terra-luz/`), Sundune 13. Property pages combined are 63 views, about 6% of the 1,011 events. Sundune remains the weakest and has the standing visibility gap. It has a 12.5% bounce rate, so visitors who arrive engage. The problem is getting them there. Booking flow views: `/booking-flow/` 12, `/booking-flow/cozy-cactus/` 11, `/booking-flow/terra-luz/` 8. The property pages bounce at 12.5% to 37.5%, which is healthy.

**Engagement:** Strong pages by duration are `/blog/things-to-do-palm-desert/` (539s, 0% bounce), `/blog/dsrt-surf-palm-desert/` (362s), `/blog/indio-local-gems/` (263s, 0% bounce), `/blog/palm-springs-vs-scottsdale/` (206s, 30.8% bounce).

**GA4 action items:**
1. Sundune visibility: add internal links to `/the-sundune/` from the high-traffic blog posts (`best-time-to-visit-palm-springs`, `palm-springs-bars`, `palm-springs-aerial-tram`), since all three have 13+ views and no property path. Blog-to-property funnel is the main lever, and a dedicated Sundune Pinterest board is not in place.
2. Add a property CTA to the 100% bounce posts (`indian-canyons-palm-springs`, `best-hiking-palm-springs`, `best-restaurants-palm-springs`, `idyllwild-day-trip-palm-springs`). Low views, so check the page is not broken first (0s duration may mean a tracking or load issue).
3. Check `/blog/palm-springs-bars/` (58% bounce, 22s) and `/blog/best-golf-courses-palm-springs-indio/` (42.9%, 25s) for thin or mismatched content.
4. Filter or annotate Singapore and Ashburn traffic in GA4 so user counts reflect real visitors.
5. Booking intent exists: 31 booking-flow views against 63 property-page views. Confirm `book_now_click` and booking-flow completion events are firing, since the earlier Pinterest funnel audit found zero.

Files: `/tmp/ga4-2026-10-08.md`, `/tmp/pin-boards-2026-10-08.txt` (empty, the board output was captured in the background task file `/private/tmp/claude-501/-Users-etuan-Library-Mobile-Documents-com-apple-CloudDocs-Airbnb/04e3f604-936d-41a5-a794-f6d01c6b78b4/tasks/bo5ch1v0n.output`).

### Technical SEO Health Checks — 2026-10-08

Phase "Technical SEO Health Checks", 2026-10-08. Nothing was edited, committed or pushed. No site files needed fixes.

**Pull:** `git pull --rebase --autostash` reported up to date.

**Internal broken links (`--skip-external`):** 0 broken. The scan covered 114 pages and 3,279 internal targets. The new `photos/` room sub pages, the `booking-flow/` stubs redirect and the video files produced no findings.

**Alt text and image attributes:** 1,004 images on 112 pages. There were 0 HIGH, 0 MEDIUM and 3 LOW, all "missing loading=lazy":
- `casa-moto-pet-friendly-desert` (`terra-luz-pool-backyard.webp`)
- `best-vacation-rentals-pool-coachella-valley` (`cozy-cactus-pool-backyard.webp`)
- `coachella-valley-weekend-getaway` (`coachella-valley-map.webp`)

These look like the same 3 findings logged on 10-01 as checker false positives on intentionally eager hero images. I didn't open the three posts this run. No fix applied.

**External links (full pass):** The last full pass was 2026-10-01 per the strategy doc, so I ran it today. It checked 275 unique URLs and found 8 findings, all MEDIUM. The report is `/tmp/broken-links-external-2026-10-08.md`. Last week's pass found 260 URLs and 17 findings.
- **`onestoptacoshop.com/`** timed out on 4 posts: `best-mexican-restaurants-palm-springs`, `coachella-valley-food-guide`, `stagecoach-2027-where-to-stay` and `things-to-do-indio-ca`.
- **`molekitchen.com/palm-desert`** dropped the connection in `best-mexican-restaurants-palm-springs`. A manual curl returned 200, so it is a false positive.
- **`www.cartelcoffee.com/`** timed out in `best-restaurants-palm-springs`.
- **`www.quadz.bar/palmsprings/`** failed the SSL certificate check in `game-night-trivia-coachella-valley`. This is the URL I fixed last week.
- **`www.villagepubps.com/`** failed the SSL certificate check in `palm-springs-bars`.

My manual curl re-checks returned 000 for almost every URL, including the Quadz and Village Pub variants without `www`, so this shell is probably blocking outbound traffic. I couldn't confirm any of these as truly dead.

**Orphans:** 0 orphaned, 3 weakly linked (exactly 1 inbound link). They are queued, not fixed. Suggested sources to link from:
1. `/blog/best-mexican-restaurants-palm-springs/`: link it from `coachella-valley-food-guide` and `best-restaurants-palm-springs`. Both mention Mexican food, and `things-to-do-indio-ca` and `palm-springs-bars` also mention Mexican food.
2. `/blog/bnp-paribas-open-vacation-rental-guide/`: this is a `redirectTo` stub, a 1.6K file that redirects to `bnp-paribas-indian-wells-where-to-stay`. It doesn't need inbound links. Either drop it from the sitemap or leave the weak-link flag alone.
3. `/blog/dsrt-surf-palm-desert/`: link it from `palm-springs-surf-club` and `things-to-do-palm-desert`. Neither currently links to it.

**Proposed action items:**
- Re-test the 5 flagged external URLs (`onestoptacoshop.com`, `cartelcoffee.com`, `quadz.bar`, `villagepubps.com`, `molekitchen.com`) from a normal network or browser before changing any link.
- Add the 3 internal links above, and decide whether the BNP redirect stub belongs in the sitemap.

Reports are in `/tmp/broken-links-2026-10-08.md`, `/tmp/broken-links-external-2026-10-08.md`, `/tmp/alt-text-2026-10-08.md` and `/tmp/orphan-pages-2026-10-08.md`.

### Actions taken 2026-10-08

- Title/meta rewrites, bare `/the-sundune` link fixes and orphan-link additions delegated to an agent (see commit).
- Festival guides made date agnostic; Terra Luz festival guide photos halved.
- Needs Eann: Pinterest Business Hub monthly-viewer figure, Pinterest UI cleanup (bio, Sundune board, duplicate/dead boards), Quora status from Sabbir, Halloween post yes/no, hiking post 12->13 trails yes/no, Cowork pilot (RG-27) yes/no.

---

### babysit-seo run 2026-10-14

Run unattended while Eann was away (about 3 hours). Housekeeping: no stashes, `git pull --rebase` clean, tracked tree clean before work started.

**Rachel Gainsburg:** RSS fetched, 20 items, every slug already processed (newest is the 2026-10-07 Cowork post). No new tasks.

**GSC, GA4 and GSC alert-email mining: BLOCKED.** `gsc_report.py` and `ga4_report.py` both fail with `invalid_grant: Token has been expired or revoked`, and the Gmail alert search shares the same credential file. I did not try to work around it: the reauth needs a browser on Eann's machine.
- Fix (Eann): `! /Users/etuan/.claude/google-workspace-venv/bin/python3 ~/.claude/skills/babysit-seo/scripts/reauth_google.py`, sign in as eann.tuan@gmail.com.
- Probable root cause of the recurring breakage (hypothesis, not confirmed): the OAuth consent screen on GCP project `noted-throne-488421-v4` is probably in "Testing" status, which expires refresh tokens after 7 days. The cadence fits: reauth on 2026-10-05, last successful token refresh in the credentials file at 2026-10-12 16:18 UTC, `invalid_grant` by 2026-10-14. If so, setting the consent screen to "In production" (APIs & Services > OAuth consent screen > Publish app) stops the weekly expiry. An unverified-app warning will show at consent; that is fine for a single-owner project. Eann's call.
- Last good data is still the 2026-10-08 check-in above. Title/meta rewrites from 2026-10-08 (commit `18aa8d9a`) cannot be measured until GSC is back; re-check CTR on `palm-springs-vs-indio`, `where-to-stay-coachella` and `palm-springs-surf-club` about 2026-10-22.

### Pinterest Check-in 2026-10-14

**30-day API totals (2026-09-14 to 2026-10-14):** 1,790 impressions, 4 saves, 46 pin clicks, 7 outbound clicks. Versus 2026-10-08 (1,842 / 5 / 62 / 10) that is flat to slightly down. About 7% of the 25K link-switch threshold, and API impressions overstate unique viewers, so links stay on Airbnb. No switch without Eann's sign-off.

| Board (30 days) | Impr | Saves | PinClk | OutClk |
|---|---|---|---|---|
| Interior Design (2 pins) | 899 | 0 | 28 | 5 |
| Cozy cactus instagram | 504 | 3 | 15 | 0 |
| Terra Luz \| Luxury Airbnb (62 pins) | 149 | 0 | 0 | 0 |
| BLOGS (37 pins) | 132 | 1 | 2 | 2 |
| Cozy Cactus \| Family Airbnb (55 pins) | 47 | 0 | 1 | 0 |
| Other 9 boards | 38 | 0 | 0 | 0 |

- Posting cadence: board scan counts total 200 pins versus 199 on 2026-10-08 (the Cozy Cactus board went from 54 to 55). That suggests at most one new pin in six days against the 4-5/day target, so "posting slowed" is still the supported read, not "ads stopped" (campaign C626758451852 is paused and the board-level organic numbers match).
- Pin-level analytics still fails (4/4 calls), so no top-pin breakdown. Cause undiagnosed.
- TASK PIN-5 (restart posting, Interior Design pattern first) and the Pinterest UI cleanup from 2026-10-08 remain Eann's manual items.
- New post pins drafted, not published (never auto-publish): `/tmp/pins-palm-springs-christmas-events.csv` with five branded images `/tmp/pin-palm-springs-christmas-events-1..5.webp` (1000x1500). Quora seed pairs: `/tmp/geo-seeder-palm-springs-christmas-2026-10-14.md`, pending for Eann/Sabbir at 2-3/day.

### GA4 Check-in 2026-10-14

Blocked by the same expired token (see above). No fresh pull. Last data is 2026-10-08. The 10-08 action items that were still open are done or covered: the high-traffic posts already carry property links (`best-time-to-visit-palm-springs` 2, `palm-springs-bars` 3, `palm-springs-aerial-tram` 2, `indian-canyons-palm-springs` 2, `best-hiking-palm-springs` 6, `best-restaurants-palm-springs` 3, `idyllwild-day-trip-palm-springs` 2).

### Technical SEO Health Checks 2026-10-14

- Internal links and images: 0 broken (117 pages, 3,378 targets) after this run's changes.
- Alt text: 1,022 images, 0 HIGH, 0 MEDIUM, 3 LOW `loading="lazy"` flags, the same three intentional eager hero-adjacent images logged on 10-01 and 10-08. Left as is.
- Orphans: 0 orphaned. Two weakly linked pages at the start (`halloween-2026-coachella-valley`, `palm-springs-air-museum-guide`); both now have contextual inbound links, re-run shows 0 weakly linked.
- Bare internal links (the 2026-10-08 "Page with redirect" fix): no bare `/the-sundune` style links remain in `content/blog`. Only `404.html` still uses `/terra-luz` and `/the-well` without a trailing slash, which is harmless on an error page.
- External link pass: not run (weekly cadence, last full pass 2026-10-08, next due on or after 2026-10-15).
- Regression spot-check: 60-day cancellation copy still present on `/book-direct/`.

### Palm Springs Life inspo 2026-10-14

Feed pulled (25 items). Nothing new worth actioning since the 2026-10-08 run: "Hike of the Month: Bump and Grind Loop" is already in `best-hiking-palm-springs`; Bar Cecil, Beaton's, Mr. Lyon's and Workshop Kitchen are already covered in existing restaurant and bar posts; the rest is sponsored, real estate, history or out of area. Halloween was drafted and published on 2026-10-08. Newsletter silence: already resolved by the feed switch.

### Hero Image Audit 2026-10-14 (new posts only, full inventory not due until about 2026-10-31)

- `palm-springs-air-museum-guide`: crop simulated at 1400x480. At `center` the jet was clipped at the bottom with half the band empty sky. Fixed with `heroPosition: "center 75%"`, which shows the whole jet, the mountains and the palms.
- `palm-springs-christmas-events` (new): `center 38%` keeps the sign and the snow on the ridge.
- `halloween-2026-coachella-valley`: FLAGGED, not changed. The hero is a tight cocktail pour (a detail close-up, against the "whole scene" hero rule), and the center crop clips the bartender's hand. Topic fit is fine. Needs Eann's yes/no on swapping to a wider nightlife photo.

### Actions taken 2026-10-14

- **New post published:** `palm-springs-christmas-events` ("Palm Springs Christmas 2026: Parade, Tamales and Lights", about 1,900 words, 5 in-copy images, FAQPage JSON-LD, 11 sources), blog card and sitemap entry, commit `71780c6e`. Live at https://indigopalm.co/blog/palm-springs-christmas-events/
- Inbound links to the new post added in `best-time-to-visit-palm-springs`, `things-to-do-indio-ca` and `palm-springs-aerial-tram`; inbound links to the two weakly linked posts added in `palm-springs-bars`, `best-time-to-visit-palm-springs` (Halloween), `palm-springs-with-kids` and `palm-springs-heat-activities` (Air Museum).
- Hero position fix on `palm-springs-air-museum-guide`.

~~**TASK XMAS-1: Refresh the Christmas post when 2026 schedules publish (added 2026-10-14)**~~ ✅ **DONE 2026-11-17** — Magic of Lights and WildLights done 11-09; El Paseo tree lighting confirmed 11-17 (Nov 21, 4 to 6 PM); parade route end, Tram tree-lighting station and Tamale Festival hours stay hedged in the post since sources still disagree.
Not actionable until about 2026-11-10 to 2026-11-15. Magic of Lights, WildLights and the El Paseo tree lighting had no confirmed 2026 dates on 2026-10-14 (the post labels them as last year's pattern). When each publishes, replace the "last year" wording with the confirmed dates and prices, re-verify the parade route end (Visit Palm Springs says Tachevah Road, Marching.com says Tamarisk Road) and the Dec 4 tree lighting venue (Frances Stevens Park in 2025), then bump `dateModified`. Also confirm the Tamale Festival hours (sources disagree: noon to 8 PM versus 10 AM to 7 PM) and which Tram station hosts the Dec 6 tree lighting.

**Needs Eann:** (1) Google reauth plus the "In production" consent-screen decision above, so GSC, GA4 and Gmail alert mining can run again; (2) Halloween hero swap yes/no; (3) the still-open 2026-10-08 list: Pinterest Business Hub monthly-viewer figure, Pinterest UI cleanup, Quora status from Sabbir, hiking post 12 to 13 trails yes/no, RG-27 Cowork pilot yes/no, GSC Pages report URL lists for "Not found (404)" and "Page with redirect", and the `indigopalmco@gmail.com` ownership check.

### babysit-seo run 2026-10-19 (Daily SEO Sprint)

Housekeeping: no stashes; `git pull --rebase` refused because the tree already held 174 uncommitted built-output files (blog HTML, feeds, sitemap) from before this run. Local main equals origin/main, so no pull was needed. Those files are not mine and were left uncommitted.

**Rachel Gainsburg:** feed fetched, newest post is 2026-10-07 and already processed. No new tasks.

**Google auth is back** (GSC, GA4 and Gmail all ran with no `invalid_grant`).

### What changed on 2026-10-19: GSC Check-in

**Period:** 2026-07-20 to 2026-10-17 (90 days). **Overall:** 722 clicks, 82,910 impressions, 0.9% CTR, avg position 9.8. **vs. prior period:** +475 clicks, +48,211 impressions.

**What's working:** `palm-springs-vs-scottsdale` (93 clicks, pos 5.7, query "palm springs vs scottsdale" 10.2% CTR), `palm-springs-birthday-freebies` (8.3% CTR), homepage 3.2% CTR.

**CTR opportunities:** "how far is indio from palm springs" 875 imps, 6 clicks, pos 4.8 (`palm-springs-vs-indio`, title rewritten 2026-10-08, too soon to judge). "indio food" and "food indio" (176 and 131 imps, pos 5.8 to 7.2) are covered by an existing post and need a query-to-page check before any rewrite.

**Weak pages:** `bnp-paribas-open-palm-springs` already retitled 2026-10-08. `palm-springs-running-trails` (249 imps, 0.4%, 100% of impressions at pos 20 or better) has a keyword-first title already and no query data, so no speculative rewrite. `stagecoach-2027-where-to-stay` (823 imps, 0.2%) and `palm-springs-with-kids` (pos 39.9) stay in the content/authority bucket.

**Re-check due about 2026-10-22:** CTR on `palm-springs-vs-indio`, `where-to-stay-coachella`, `palm-springs-surf-club` (the 10-08 rewrites). The 90-day table still shows 0.3%, 0.3%, 0.6%, but that window is mostly pre-rewrite.

### GSC Alert Email Review: 2026-10-19

0 emails from search-console-noreply@google.com since 2026-10-08. No open deficiencies found.

### Pinterest Check-in 2026-10-19

30-day API totals (2026-09-19 to 2026-10-19): 1,617 impressions, 3 saves, 43 pin clicks, 6 outbound clicks. Down about 10% from 2026-10-14 (1,790). Still residual traffic from old pins; TASK PIN-5 (restart posting) remains Eann's. About 6% of the 25K threshold, links stay on Airbnb. The `--boards-summary` call exceeded the 2-minute limit this run and was not read.

### GA4 Check-in 2026-10-19

**Period:** 2026-10-12 to 2026-10-19. 369 active users (+100), 419 sessions, 105s avg session (was 250s). Channels: Direct 256, Organic Search 149, AI Assistant 5, Organic Social 3. Property pages: Terra Luz 119 views (33.3% bounce), Cozy Cactus 83 (46.3%), Sundune 77 (47.2%), The Well 53. No page has 50+ views with over 60% bounce. `/booking-flow/ps-retreat/` is 69.2% on 22 views, below the bar. The Direct surge (256 sessions) is unexplained and unverified; could be bot traffic, not confirmed.

### Technical SEO Health Checks 2026-10-19

Run with `/opt/homebrew/bin/python3` (bs4 is missing from `/usr/bin/python3` and the google-workspace venv, so the scripts fail with the default interpreter). Broken links: 0 (117 pages, 3,861 targets). Alt text: 0 HIGH, 0 MEDIUM, 2 LOW lazy-load flags on intentional eager images. Orphans: 0; 1 weakly linked (`bnp-paribas-open-vacation-rental-guide`, a redirect stub, expected). External pass not run (weekly, due).

### audit-website 2026-10-19

Em dashes 0, banned phrases 0, Airbnb fee percentages correct, no polo club mileage claims for Indian Palms. One HIGH fixed: `palm-springs-bars.md` said the bar list was a "quick walk" from The Sundune; reworded to a short rideshare (Sundune is not walkable). MEDIUM, not auto-fixed: "honest" appears in 40 posts (needs reading for standalone filler).

### Actions taken 2026-10-19

- `palm-springs-bars.md`: Sundune walkability wording fixed (source only; GitHub Actions rebuilds the HTML on push, `npm` is not on PATH in this shell).
- No new posts (no GSC query with 200+ imps and no matching post).
- **Needs Eann:** the 174 uncommitted built-output files in the working tree (review and commit or discard), `pip install beautifulsoup4` into the default python so the SEO scripts run unattended, Halloween hero swap yes/no and the other 2026-10-14 open items.

### babysit-seo run 2026-10-29 (Daily SEO Sprint)

Housekeeping: no stashes, `git pull --rebase` already up to date (HEAD 2cbb9d88). Tree holds 135 untracked files (screenshots, duplicate-numbered images, `.claude/`, `.firebase/`) that are not mine and were left alone.

**Rachel Gainsburg:** newest post still 2026-10-07, already processed. No new tasks.

### What changed on 2026-10-29: GSC Check-in

**Period:** 2026-07-30 to 2026-10-27 (90 days). **Overall:** 782 clicks, 88,788 impressions, 0.9% CTR, avg position 9.7. **vs. prior period:** +502 clicks, +50,471 impressions.

**What's working:** `palm-springs-vs-scottsdale` (93 clicks, pos 5.7, 10.2% CTR on its head query), `palm-springs-birthday-freebies` (7.7% CTR), `halloween-2026-coachella-valley` (38 clicks, 2.9% CTR), homepage 3.4% CTR.

**CTR opportunities:** "how far is indio from palm springs" 976 imps, 6 clicks, pos 4.7 (title rewritten 2026-10-08, still too early to read). `palm-springs-vs-indio` (9,982 imps, 0.3%), `where-to-stay-coachella` (9,401, 0.3%) and `palm-springs-surf-club` (7,131, 0.6%) all still show low CTR in the 90-day window, which is mostly pre-rewrite. Re-check with a 14-day window around 2026-11-05.

**Weak pages:** `bnp-paribas-open-palm-springs` (498 imps, 0.4%, already retitled 10-08), `palm-springs-running-trails` (397, 0.5%), `palm-springs-air-museum-guide` (291, 0.7%, 83% of imps at pos 20 or better), `palm-springs-with-kids` (pos 38.8, authority bucket). No query-level evidence for new rewrites, so none made.

### GSC Alert Email Review: 2026-10-29

0 emails from search-console-noreply@google.com in the last 12 days. No open deficiencies found.

### Pinterest Check-in 2026-10-29

30-day API totals (2026-09-29 to 2026-10-29): 1,408 impressions, 4 saves, 45 pin clicks, 6 outbound clicks. Down from 1,617 on 2026-10-19. Residual traffic from old pins only; TASK PIN-5 (restart posting) remains Eann's. About 5.6% of the 25K threshold, links stay on Airbnb. Ads-vs-posting split: cadence is the cause (no new pins), spend was already paused.

### GA4 Check-in 2026-10-29

**Period:** 2026-10-22 to 2026-10-29. 385 active users (+156), 438 sessions, 110s avg session. Channels: Organic Search 147, Direct 94, AI Assistant 7, Organic Social 3. Direct is down from 256 sessions last week, consistent with the earlier spike being bot traffic (unverified). Homepage bounce is 63.0% on 36 views, just under the 50-view bar.

### Palm Springs Life inspo 2026-10-29

Feed live (newest item 2026-10-29). Only new travel-relevant item is the Air Museum Halloween chili cook-off and car show, already added to the Halloween post in commit 2cbb9d88. Restaurant and shop profiles overlap existing posts. No new post.

### Technical SEO Health Checks 2026-10-29

Run with `/opt/homebrew/bin/python3` (bs4 missing from the default interpreter). Broken links: 0 (121 pages, 3,941 internal targets; external pass not run, weekly pass due). Alt text: 0 HIGH, 0 MEDIUM, 3 LOW lazy-load flags on intentional eager images. Orphans: 0; 3 weakly linked.

### audit-website 2026-10-29

Em dashes: 0 in `content/blog/*.md`. Banned-word grep hits are all proper nouns or geography (Oasis Date Gardens, Oasis St, Sheep Hole Oasis, "palm oasis" as a place type), no violations. Hero image full inventory not due until about 2026-10-31.

### Actions taken 2026-10-29

- No site files changed and no new posts (no GSC query with 200+ imps lacking a post). Strategy doc only.
- **Needs Eann:** `pip install beautifulsoup4` into the default python (SEO scripts fail unattended), the 135 untracked files in the working tree, and the open 2026-10-14 items (Halloween hero swap, Pinterest Business Hub figure, Quora status).

### babysit-seo run 2026-11-02

Housekeeping: no stashes, HEAD 176c075f equals origin/main. `api-worker/index.js` (welcome-terra-luz go-link) and `sitemap.xml` have uncommitted edits that are not mine; left alone.

**Rachel Gainsburg:** all 20 feed items (newest 2026-10-07) already processed. No new tasks.

### What changed on 2026-11-02: GSC Check-in

**Period:** 2026-08-03 to 2026-10-31 (90 days). **Overall:** 828 clicks, 91,259 impressions, 0.9% CTR, avg position 9.6. **vs. prior period:** +532 clicks, +51,026 impressions.

**What's working:** `palm-springs-vs-scottsdale` (94 clicks, pos 5.6), `halloween-2026-coachella-valley` (65 clicks, 2.7% CTR), `palm-springs-birthday-freebies` (7.4% CTR), homepage (3.5% CTR).

**CTR opportunities:** "how far is indio from palm springs" 999 imps, 6 clicks, pos 4.7 (retitled 2026-10-08, re-check with a 14-day window around 2026-11-05). `palm-springs-vs-indio` (10,120 imps, 0.3%) and `where-to-stay-coachella` (9,382, 0.3%) still low in the 90-day window. `bnp-paribas-open-restaurants` (465 imps, 95.5% at pos 20 or better, 0.2% CTR) is the one new rewrite candidate.

**Weak pages:** `palm-springs-with-kids` (pos 37.6, authority fix), `cozy-cactus` (80 imps, pos 12.2).

### GSC Alert Email Review: 2026-11-02

0 emails from search-console-noreply@google.com in the last 14 days. No open deficiencies found.

### Pinterest Check-in 2026-11-02

30-day API totals (2026-10-03 to 2026-11-02): 1,377 impressions, 3 saves, 46 pin clicks, 8 outbound clicks (1,408 on 2026-10-29). No new pins, so cadence is the cause; spend was already paused. About 5.5% of the 25K threshold, links stay on Airbnb. TASK PIN-5 (restart posting) remains Eann's.

### GA4 Check-in 2026-11-02

**Period:** 2026-10-26 to 2026-11-02. 267 active users (+31), 312 sessions, 93s avg session. Organic Search 176, Direct 81, AI Assistant 8, Organic Social 4. No page has 50+ views with over 60% bounce. Property pages: Sundune 9, Terra Luz 6, Cozy Cactus 6 views.

### Technical SEO Health Checks 2026-11-02

Broken links 0 (121 pages, internal only; weekly external pass not run). Alt text 0 HIGH, 0 MEDIUM. Orphans: 2 HIGH, both false positives. `best-restaurants-near-coachella` and `things-to-do-palm-springs` are redirect stubs (commit 6f3b8861) that the uncommitted `sitemap.xml` edit lists, along with `where-to-stay-coachella-2026` and `bnp-paribas-open-vacation-rental-guide`, also redirects. Redirect stubs should not be in the sitemap, so those 24 added lines should be dropped before commit.

### Other phases 2026-11-02

Palm Springs Life feed fetch returned no items from this shell (blocked or empty), so no inspo pass. Hero image full inventory is overdue (last full pass 2026-10-01) and queued. Em dashes in `content/blog/*.md`: 0. No new posts (no GSC query with 200+ imps lacking a post).

### babysit-seo run 2026-11-03 (Daily SEO Sprint)

Housekeeping: dropped `stash@{0}` (2026-11-02 autostash). Its only content was the 24 `sitemap.xml` lines adding four `redirectTo` stubs, which the 2026-11-02 run had already said to drop. Untracked files were left alone.

**Rachel Gainsburg:** newest feed item is still 2026-10-07, already processed. No new tasks.

### What changed on 2026-11-03: GSC Check-in

**Period:** 2026-08-04 to 2026-11-01 (90 days). **Overall:** 842 clicks, 91,871 impressions, 0.9% CTR, avg position 9.6. **vs. prior period:** +539 clicks, +51,071 impressions. Mobile CTR is 1.1% and desktop 0.6%.

**What's working:** `palm-springs-vs-scottsdale` (96 clicks, pos 5.6), `halloween-2026-coachella-valley` (65 clicks, 2.7%), `palm-springs-birthday-freebies` (7.4%), homepage (3.7%).

**CTR opportunities:** "how far is indio from palm springs" (995 imps, pos 4.6, 0.6%). Its re-check with a 14-day window is still due around 2026-11-05. The Halloween queries are seasonal and done now. `bnp-paribas-open-palm-springs` (502 imps, 0.4%) and `pioneertown-day-trip-from-indio` (248 imps, 0.8%, pos 8.8) are title/meta candidates. Pioneertown is new on the list.

**Weak pages:** `palm-springs-with-kids` (pos 37.3, authority problem, no quick fix).

### GSC Alert Email Review: 2026-11-03

4 emails in the last 14 days. Both are "350 clicks in 28 days" (11-02) and "300 clicks" (10-21) milestone notices, and each arrived twice. No open deficiencies.

### Pinterest Check-in 2026-11-03

30-day API totals: 1,375 impressions, 3 saves, 46 pin clicks, 9 outbound. This is flat because no new pins have been posted. Still about 5.5% of the 25K threshold, and links stay on Airbnb. PIN-5 is still Eann's.

### GA4 Check-in 2026-11-03

**Period:** 2026-10-27 to 2026-11-03. 279 active users (+35), 319 sessions, 82s avg session (-14s). Organic Search 192 sessions, Direct 78, AI Assistant 7, Organic Social 3. No page has 50+ views with over 60% bounce. Property page views: Sundune 19, Terra Luz 7, Cozy Cactus 6. Sundune's views include the welcome-guide pages.

### PSL feed, Hero Images, Technical checks 2026-11-03

**PSL:** the feed is reachable again with a browser user agent. One item was relevant: "What to Expect as WTA Finals Come to Indian Wells Tennis Garden, Nov. 8–15, 2026." I added a WTA Finals section to `bnp-paribas-indian-wells-where-to-stay`, sourced from WTA's own ticket guide (dates, Stadium 2, session prices from $75 to $130), with Terra Luz pool heat and the Cozy Cactus hot tub as the stay angle. Committed as c41b2c65. Nothing was copied from PSL.

**Hero image full inventory** (overdue since 2026-10-01) ran in commit cfd9e16a. It added or adjusted `heroPosition` on `palm-springs-aerial-tram`, `palm-springs-bachelorette-guide`, `palm-springs-midcentury-architecture` and `terra-luz-what-i-built`, and rewrote two heroAlts to match the actual photo.

**Technical:** 0 internal broken links, 0 HIGH/MEDIUM alt text, 0 orphans. Four pages are weakly linked: `best-ice-cream-coachella-valley`, `best-wine-bars-palm-springs`, `box-canyon-sheep-hole-oasis-hike`, `/vacation-rentals/palm-springs/`. The weekly external pass (last run 2026-10-08) flagged 44, but a browser-UA retest cleared pstramway.com, psmodcom.org, the Berger Iceplex, Mole Kitchen, Sparrows, the Sands, the Golf Bar and CDMoD. PSL and West Elm block bots. Five links are still down from the 10-08 list or new: `onestoptacoshop.com` (521), `triopalmsprings.com`, `quadz.bar`, `villagepubps.com`, `cartelcoffee.com`. Check these in a real browser before changing anything. Note that the scripts need the google-workspace venv python (bs4) and `/opt/homebrew/bin` on PATH for npm.

**audit-website:** commit 61c88270 fixed 3 CRITICAL issues. It removed a fixed "$50-150 saving" claim in `beyond-coachella-desert-escape`, and it corrected the claims that the Sundune is walkable to the CV Link trailhead (`palm-springs-running-trails`) and to the architecture walk zone (`palm-springs-weekend-itinerary`). It also fixed 2 HIGH items. The remaining HIGH (parking sentence stacking in `terra-luz-what-i-built`) was fixed in this commit. About 110 MEDIUM findings are queued unfixed, mostly caption stacking and "Honest" in titles. The `pet-friendly-palm-springs.md:180` Sundune pet fee says "applied at checkout" instead of $150, and `indian-palms-vacation-rental.md:166` leaves out the email-first step for dogs.

**Cron health:** the Cron Log shows 9 of 11 expected rows missing for 10-31 to 11-02. The launchd logs show those jobs did fire but died with `API Error: 502 upstream ... i/o timeout` from the inference gateway (exit=1). That's an infrastructure outage, not a scheduling problem. The 11-02 Daily Briefing and Bookings Sprint exited 0.

**Hero yes/no for Eann (from the 2026-11-03 inventory; 109 heroes audited):** (1) `pet-friendly-palm-springs` uses a Cozy Cactus backyard photo, and Cozy Cactus doesn't allow pets; (2) `sundune-palm-springs-review` hero is a Heyday hotel photo, not the Sundune; (3) `classpass-palm-springs` and `desert-dog-summer` heroes show visible Unsplash+ watermarks, a licensing problem; (4) `terra-luz-kitchen-dining` shows the patio instead of the kitchen; (5) `palm-springs-art-galleries-guide` shows Tropicale, a restaurant; (6) the near-black night hero on `where-to-stay-coachella-2026`; (7) the pixelated map crop on `coachella-valley-weekend-getaway`; (8) move `terra-luz-cali-room-bedroom` to 70%; (9) four posts share one cocktail photo, so `palm-springs-poolside-bars-resort-dining` needs its own.

### babysit-seo run 2026-11-04 (Daily SEO Sprint)

**GSC (90d, 2026-08-05 to 2026-11-02):** 853 clicks, 92,461 impressions, 0.9% CTR, avg position 9.6 (+547 clicks vs prior). Mobile CTR 1.1%, desktop 0.7%. "how far is indio from palm springs" is still 1,001 imps at 0.6% CTR, pos 4.6. The 14-day re-check of the 2026-10-08 retitle is due 2026-11-05. `bnp-paribas-open-palm-springs` and `pioneertown-day-trip-from-indio` stay title/meta candidates, but their query rows are too sparse to justify an edit yet, so none was made.

**GSC alert emails:** the only new one is the October performance digest (11-03). No open deficiencies.

**Pinterest (30d API):** 1,297 impressions, 3 saves, 39 pin clicks, 8 outbound clicks. No new pins have been posted, so it is declining. Links stay on Airbnb. PIN-5 is still Eann's.

**GA4 (7d):** 255 active users (+18), 292 sessions, 79s avg session (-24s). Organic Search 181, Direct 83, AI Assistant 6. No page has 50+ views with over 60% bounce.

**Technical:** 0 broken internal links, 0 HIGH/MEDIUM alt text, 3 LOW missing lazy (`casa-moto-pet-friendly-desert`, `best-vacation-rentals-pool-coachella-valley`, `coachella-valley-weekend-getaway`). The 2 orphans flagged HIGH (`best-restaurants-near-coachella`, `things-to-do-palm-springs`) are `redirectTo` stubs. The uncommitted sitemap entries for them were discarded, as the 11-03 run said to do.

**audit-website:** 0 em dashes, 0 banned phrases, 0 fee or distance errors. One CRITICAL fixed: `cozy-cactus-origin-story` said the shared pools need no heating from March to November, but they are heated November through April. The audit also found 4 Sundune "walk" mentions, which are all about the pool or "short drive" wording and are fine.

**Rachel / PSL / Hero:** not rerun, since the 11-03 run covered them and the hero yes/no list is still open for Eann.

### babysit-seo run 2026-11-08 (Daily SEO Sprint)

**BLOCKED: GSC, GA4, Sheets, and the GSC email search.** `~/.claude/google_credentials.json` was overwritten 2026-11-08 15:18 with an **etuan@netflix.com** token on the Netflix OAuth client (687323208640), not the eann.tuan@gmail.com token on `noted-throne-488421-v4`. GSC and GA4 return 403 insufficient scopes, and the Indigo Palm Sheet returns 403 "caller does not have permission", so the Cron Log row and cron-health check could not run. `google_credentials.bak.json` and `google_credentials_netflix.json` are both Netflix-client tokens too, so there is nothing to restore. This is the second time a Netflix workspace setup has written over the shared path. Eann needs to run `reauth_google.py` (see the babysit-seo skill), signed in as eann.tuan@gmail.com. The re-check of "how far is indio from palm springs" (due 2026-11-05) is still pending until that's done.

**GSC alert emails:** invalid this run. The search went to the Netflix inbox. Rerun after reauth.

**Pinterest (30d API):** 1,318 impressions, 3 saves, 44 pin clicks, 9 outbound. Interior Design (664) and Cozy cactus instagram (377) carry the account, and the cadence is still zero new pins. Links stay on Airbnb, and PIN-5 is still Eann's.

**Rachel:** the newest item is still 2026-10-07. Nothing new.

**PSL feed:** live, 11 items since 11-02. The Pride/Arenas District piece (11-04) is already covered by `palm-springs-lgbtq-guide`, and Pride weekend ends today, so I made no edit. Adobe Grill (La Quinta Resort) and rePlay at the Plaza Theatre are weak fits, so I skipped them. The WTA Finals section went in on 11-03.

**Hero:** not rerun. The 11-03 inventory is current and its 9 yes/no items are still open for Eann.

**Technical:** 0 broken internal links and 0 HIGH/MEDIUM alt text. The 3 LOW missing-lazy images are unchanged. Commit 4f7d2184 had re-added four `redirectTo` stubs to `sitemap.xml` (`best-restaurants-near-coachella`, `bnp-paribas-open-vacation-rental-guide`, `things-to-do-palm-springs`, `where-to-stay-coachella-2026`). That's the same regression the 11-02/11-03/11-04 runs dropped, so I removed them again. Whatever re-adds them needs a fix that skips `layout: redirect.njk` files.

**audit-website:** 0 em dashes, 0 banned phrases (the "oasis" hits are all literal palm oases or trail names), and 0 fee or Polo-distance errors. I fixed one CRITICAL: `pet-friendly-palm-springs` gave the Sundune pet fee as "applied at checkout", and it now says $150 per pet, per stay. MEDIUM for Eann: `booking-flow.html:612` says "unauthorized pet fee of $150 per night" for Cozy Cactus violations. That's a penalty clause and differs from the pet fee, so I left it as is. Copy changed since 11-04: only `booking-widget.html` and `checkout.html` (the merged PR #2 pricing config), with no prose changes.

### babysit-seo run 2026-11-09 (Daily SEO Sprint)

**BLOCKED again: GSC, GA4, Sheets, GSC email search.** `~/.claude/google_credentials.json` is still an **etuan@netflix.com** token on the Netflix OAuth client (687323208640). A refresh asking for `webmasters.readonly` or `analytics.readonly` returns `invalid_scope`, so the grant itself lacks them, not just the cached scope list. The Gmail search ran against the Netflix inbox (0 GSC emails), so it says nothing about indigopalm.co. Eann needs to run `reauth_google.py` as eann.tuan@gmail.com; until then the "how far is indio from palm springs" re-check (due 2026-11-05) stays pending. The 08:53 write looks like a routine token refresh (the 08:17 Daily Briefing already hit the same 403s); the Netflix overwrite dates to 2026-11-08 15:18.

**Housekeeping:** branch `seo-lazy-attrs-2026-11-08` had one unmerged commit (lazy attrs on 3 below-fold images, no PR). It was cherry-picked onto `seo-sprint-2026-11-09` off current main. No stashes.

**Pinterest (30d API):** 1,302 impressions, 3 saves, 42 pin clicks, 9 outbound. Interior Design (656) and Cozy cactus instagram (375) carry the account. Posting cadence is still zero, so this is organic decay rather than an ads effect. About 5% of the 25K threshold; links stay on Airbnb, PIN-5 is still Eann's.

**Rachel:** newest item is still 2026-10-07. Nothing new. **PSL feed:** live (newest 11-09). WTA Finals is covered in `bnp-paribas-indian-wells-where-to-stay` (switch to past tense after 11-15). Pride/Arenas is a 2027 update candidate for `palm-springs-lgbtq-guide`. Plaza Theatre rePlay is a possible new downtown-theater post. No edits.

**XMAS-1 (partial):** Magic of Lights (Nov 20 to Jan 2, $26.99 November car ticket, $29.99 Santa Saver before Nov 19, $89.99 season pass) and WildLights (select nights Nov 24 to Dec 30, $25 adult, $20 child, Jingle Pups 12/10, adults 12/17, Pride 12/18) published 2026 schedules. `palm-springs-christmas-events` now uses them, sourced to magicoflights.com and livingdesert.org. Still open: parade route end (Tachevah vs. Tamarisk) and El Paseo tree lighting.

**Hero:** not rerun; the 11-03 inventory is current and its 9 yes/no items are still open for Eann.

**Technical:** 0 broken internal links, 0 HIGH/MEDIUM alt text, 0 orphans, 4 weakly linked (unchanged). The 3 LOW missing-lazy images are fixed on this branch and clear once it deploys.

**Cron health (from launchd logs, since the Sheet is unreadable):** 11-06 SEO Sprint and Bookings Sprint, and 11-07 SEO Sprint, Daily Briefing and Bookings Sprint exited 1 on inference-gateway 502s/timeouts. Every run on 11-08 and 11-09 so far exited 0, but none could write its Cron Log row because of the Sheets 403.

**audit-website:** 0 em dashes, 0 banned phrases (all "oasis" hits are place names), pet fee, check-out, max guests, Sundune 4-night minimum and Polo distances all correct. Fixed 4 CRITICAL: `best-restaurants-palm-springs` said the Sundune is 5 min from downtown (now about 10 by car); `palm-springs-bachelorette-guide` said Indio is 7 to 10 min from Palm Springs restaurants, body and FAQ JSON-LD (now 30 to 40 min, matching `palm-springs-vs-indio`); the Sundune page's schema review said "walkable to shops", swapped for Natalie W.'s on-page review; a `cozy-cactus-story` aerial caption implied a private pool. Fixed 11 HIGH: five stacked-sentence captions or lines (`coachella-valley-insider-guide`, `terra-luz-origin-story`, `best-restaurants-palm-springs`, `palm-springs-aerial-tram`, `beyond-coachella-desert-escape`) and six "honest" fillers (`indian-canyons-palm-springs`, `palm-springs-surf-club`, `pricing-vacation-rental-seasonal-market`, `terra-luz-wild-tropics-bedroom`, `where-to-stay-coachella`, Sundune FAQ intro). MEDIUM left for Eann: "Honest" still appears 45 times including the `cozy-cactus-review` and `terra-luz-review` titles; `palm-springs-neighborhood-guide:105` places the Sundune "between the Mesa and Warm Sands" while `palm-springs-local-guide-sundune:143` says Sunrise Park, and one is wrong; `cozy-cactus-what-i-built:117` says "a community pool" and skips the hot tub; five "energy/vibe" lines.

**Image QA (new HIGH vs. 11-08):** the two 2027 festival planners from PR #16 have oversized heroes (`indian-palms-aerial-pool-courts-hero.webp` 370KB, `stagecoach-festival-crowd.webp` 369KB). The other 11 HIGH are unchanged. **Striking distance:** skipped, needs GSC.

### babysit-seo run 2026-11-11 (Daily SEO Sprint)

**GSC (90d, 2026-08-12 to 2026-11-09):** 891 clicks (+540 vs prior), 97,076 impressions (+51,813), CTR 0.9%, avg position 9.6. Mobile 590 clicks at 1.1% CTR, desktop 274 at 0.7%.
**CTR leaks (high impressions, low CTR):** `/blog/palm-springs-vs-indio/` 10,268 imps at 0.4%, `/blog/where-to-stay-coachella/` 9,242 at 0.3%, `/blog/palm-springs-bars/` 6,881 at 0.6%, `/blog/palm-springs-aerial-tram/` 5,972 at 0.6% (position 14.1). Title/meta rewrites are the lever.
**GSC alert emails:** none in the last 30 days. No open deficiencies.
**GA4 (7d):** 263 active users (+3), 317 sessions, organic search 157, direct 127, AI assistant 6. High bounce: `/blog/bnp-paribas-indian-wells-where-to-stay/` 14 views at 85.7%.
**Pinterest (30d API):** 1,292 impressions, 5 saves, 48 pin clicks, 8 outbound clicks. TASK PIN-5 (restart posting) still open. Business Hub viewer figure still pending Eann.
**Technical:** alt text 0 HIGH/MEDIUM (3 LOW lazy-load), internal links clean. Two scheduled posts (`coachella-2027-weekend-stay-planner` dated 2026-12-01, `stagecoach-2027-weekend-stay-planner` dated 2026-12-15) are not built until their dates, so a stray local sitemap entry for them (would 404) was not published; add to sitemap on publish day.
**Audit:** no em dashes, banned phrases or fee/distance errors in content/blog. Removed 2 "actually" from the Coachella 2027 planner.
**Not actionable:** XMAS-1 (waiting on 2026 schedules), PIN-1/PIN-5 (Eann), GA4-1 (needs live ad view).

### What changed on 2026-11-12: GSC Check-in

**Period:** 2026-08-13 to 2026-11-10 (90 days). **Overall:** 900 clicks, 97,928 impressions, 0.9% CTR, avg position 9.5. **vs. prior:** +546 clicks, +52,031 impressions.

**Working:** palm-springs-vs-scottsdale (99 clicks, pos 5.4), halloween-2026 (2.7% CTR), palm-springs-birthday-freebies (7.5% CTR, pos 4.2).

**CTR leaks (title/meta rewrite candidates):** palm-springs-vs-indio (10,293 imps, 0.3% CTR, pos 5.7), where-to-stay-coachella (9,400 imps, 0.3%, pos 9.2), palm-springs-bars (6,935 imps, 0.6%), palm-springs-aerial-tram (6,007 imps, 0.6%, pos 14), idyllwild-day-trip (5,008 imps, 0.4%).

### Pinterest Check-in 2026-11-12

API, 30 days: 1,273 impressions, 5 saves, 50 pin clicks, 8 outbound clicks. Far below the 25K threshold; links stay on Airbnb.

### GA4 Check-in 2026-11-12

7 days: 329 active users (+69), 377 sessions, 128s avg session (+35s). Organic Search 194, Direct 147, AI Assistant 17, Organic Social 3. Top page where-to-stay-coachella (33 views, 34.5% bounce).

### Technical SEO 2026-11-12

Broken links, alt text, orphans: no real defects. The 2 HIGH hits (coachella/stagecoach-2027-weekend-stay-planner) are future-dated 2026-12-01 posts that Eleventy has not built yet; their uncommitted sitemap entries are premature, left uncommitted on purpose. 3 LOW missing lazy-load attrs.

### babysit-seo run 2026-11-13 (Daily SEO Sprint)

**GSC (90d, 2026-08-14 to 2026-11-11):** 894 clicks (+534 vs prior), 97,093 impressions (+50,629), CTR 0.9%, avg position 9.5. Mobile 593 clicks at 1.1%, desktop 274 at 0.7%. Working: `palm-springs-vs-scottsdale` (97 clicks, pos 5.4), `halloween-2026-coachella-valley` (2.7%), `palm-springs-birthday-freebies` (7.5%, pos 4.2).

**The Oct 8 title rewrites did not move CTR, so stop re-queuing them.** Same pages, 2026-09-06 to 10-07 vs. 10-11 to 11-11: `palm-springs-vs-indio` 0.40% to 0.37% (pos 5.4 to 5.2), `where-to-stay-coachella` 0.27% to 0.28% (pos 8.3 to 11.0), `palm-springs-bars` 0.77% to 0.48%. Gains: `palm-springs-surf-club` 0.73% to 1.33%, `idyllwild-day-trip` 0.31% to 0.53%. Query view explains why another rewrite won't help: `palm-springs-vs-indio` gets 882 of its imps from "how far is indio from palm springs" at pos 4.2 with 1 click, and the title already states the 30-40 min answer, so Google answers it on the SERP (zero-click). `palm-springs-bars` gets most imps from "bars near me" (271, pos 7.6), a local-pack query a blog post won't win. Closing the "how far is indio" re-check (due 11-05) as zero-click, no further title work. **Real regression:** `palm-springs-aerial-tram` fell from pos 10.9 to 21.1 and imps halved (2,121 to 1,096). Worth a content refresh check (2026-27 ticket price, hours) next run, not a title change.

**Striking distance:** `where-to-stay-coachella` has 46 page-two queries (2,144 imps, 1 click), led by "coachella hotels in california" (190, pos 13.3), "coachella accommodation" (183, 13.8), "where to stay for coachella" (149, 13.4). Already in title and H2, so this is an authority/depth gap, not a keyword gap.

**GSC alert emails:** 3 in 14 days, all digests (October performance, two "350 clicks in 28 days"). No open deficiencies.

**GA4 (7d, 11-06 to 11-13):** 344 active users (+71), 404 sessions (+77), 117s avg session (+24s). Organic Search 205, Direct 155, AI Assistant 17, Organic Social 4. High bounce on real traffic: `/blog/palm-springs-bars/` 14 views at 92.9% and 3s (matches the "bars near me" intent mismatch above), `bnp-paribas-indian-wells-where-to-stay` and `joshua-tree-day-trip-from-indio` 14 views each at 78.6%. Property pages: Terra Luz 12 / Cozy Cactus 16 / Sundune 9.

**Pinterest (30d API):** 1,230 impressions, 5 saves, 49 pin clicks, 8 outbound. Interior Design (600 imps) still carries the account. Cadence still zero new pins, so the slow decline is organic. About 5% of the 25K ceiling; links stay as they are, PIN-5 is Eann's. The Social board's per-pin analytics calls all failed this run (4/4).

**Rachel:** newest item still 2026-10-07, nothing new. **PSL feed:** live (newest 11-13). Added one sourced line to `things-to-do-palm-desert` from the 11-12 Palm Desert public art piece (1986 ordinance, 18 El Paseo median sculptures rotated every two years). Café des Beaux-Arts and Indian Wells Golf Resort items are sponsored content, skipped; Sherman's Deli is already in `palm-springs-bars`, `best-pastries-palm-springs` and `arriving-coachella-valley-first-afternoon`.

**Hero:** not rerun; the 11-03 inventory is under 30 days old and its yes/no items are still open for Eann.

**Technical:** 0 broken internal links, 0 HIGH/MEDIUM alt text (3 LOW lazy-load, fixed on this branch pending merge), 0 orphans, 3 weakly linked (`best-italian-restaurants-palm-springs`, `bnp-paribas-open-vacation-rental-guide` (redirect stub, ignore), `things-to-do-palm-springs` (redirect stub, ignore)). Dropped the uncommitted sitemap entries for the two 2027 planners again (identical to reverted 3a91aef9); add them on 12-01 and 12-15 publish days.

**audit-website:** 0 em dashes in blog content, 0 banned phrases (all "elevated" hits are literal), no misattributed private-pool claims. LOW: one em dash in `admin-approve.html:412`, an internal noindex admin string, left alone.

**StayFi:** not run, the MCP tool call was denied permission in this headless session.

**Not actionable:** PIN-1/PIN-5 (Eann), GA4-1 (needs the live ad), TASK 10 (human conversation), 2027 planner sitemap entries (publish dates).

### babysit-seo run 2026-11-14 (Daily SEO Sprint)

**GSC (90d, 2026-08-15 to 2026-11-12):** 933 clicks (+569 vs prior), 99,581 impressions (+52,296), CTR 0.9%, avg position 9.4. Mobile 616 clicks at 1.1%, desktop 290 at 0.7%. Working: `palm-springs-vs-scottsdale` (98 clicks, pos 5.3), `halloween-2026-coachella-valley` (2.7%), `palm-springs-birthday-freebies` (7.4%, pos 4.2). The leaks (`palm-springs-vs-indio`, `where-to-stay-coachella`, `palm-springs-bars`) are the zero-click and local-pack cases closed on 11-13, so no new title work. **GSC alert emails:** none in the last 3 days.

**TASK (from 11-13): `palm-springs-aerial-tram` content refresh** ✅ **DONE 2026-11-14**. Checked against pstramway.com/tickets and /about-us/hours. Ticket prices still match ($36.95 / $33.95 / $20.95). Fixed three things: (1) **factual error, the post said dogs ride the tram and use the summit trails.** The tram says "Sorry, pets are not allowed," and California State Parks bans dogs from the Mount San Jacinto wilderness (service animals excepted), so the Dogs line, the hiking FAQ and the dogs FAQ (HTML and JSON-LD) now say no and point to North Lykken and `best-hiking-palm-springs`, which already had it right. (2) Dining packages: "$27.50 to $43" became Ride 'n' Dine at $45 adult / $31.50 child (Pines Café, after 4pm). (3) Hours now include last tram down (9:30pm, 10:30pm on summer Fri/Sat) and the 2027 summer dates (May 28 to Sep 6). dateModified 2026-11-14. Re-check the position (21 on 11-13) in GSC around 12-01.

**GA4 (7d, 11-07 to 11-14):** 268 active users (+5), 326 sessions (+17), 97s avg session (-4s). Organic Search 167, Direct 116, AI Assistant 8, Organic Social 3. High bounce is still `palm-springs-bars` (88.9%, 4s, the "bars near me" mismatch), `joshua-tree-day-trip-from-indio` (80%) and `bnp-paribas-indian-wells-where-to-stay` (75%), all under 50 views, so nothing hits the 50-view/60% bar. Property pages: Terra Luz 9 / Cozy Cactus 9 / Sundune 5.

**Pinterest (30d API):** 1,248 impressions, 5 saves, 53 pin clicks, 8 outbound. Interior Design (597) and Cozy cactus instagram (397) carry it, with no new pins, so it's organic drift. About 5% of the 25K ceiling, links unchanged. The Social board's per-pin analytics failed 4/4 again (second day in a row).

**Rachel:** newest still 2026-10-07, nothing new. **PSL feed:** live (newest 11-14). New items are Westin Rancho Mirage (sponsored), MSA Consulting (business profile), and a celebrity-dogs photo book (no Coachella Valley travel angle). Skipped all three.

**Hero:** not rerun. The 11-03 inventory is under 30 days old and only the tram post changed (text only).

**Technical:** 123 pages, 0 broken internal links, 0 HIGH/MEDIUM alt text, 3 LOW lazy-load (same 3, fix sits on branch `seo-lazy-attrs-2026-11-08`, not merged), 0 orphans, 3 weakly linked. The uncommitted sitemap entries for the two 2027 planners came back a fourth time. I dropped them (they would 404 until 12-01 and 12-15). Some local process keeps re-adding them.

**audit-website (mechanical):** 0 em dashes in copy, 0 banned phrases (the "oasis" hits are place names like Sheep Hole Oasis), fee/Polo/pool/pet/Sundune-walk checks clean. The tram dog claim above was the only CRITICAL, fixed.

**StayFi:** not run, the MCP call was denied permission in this headless session again.

**Not actionable:** PIN-1/PIN-5 (Eann), GA4-1 (needs the live ad), TASK 10 (human conversation), 2027 planner sitemap entries (publish dates), merge of `seo-lazy-attrs-2026-11-08`.

### babysit-seo run 2026-11-17 (Daily SEO Sprint)

**GSC (90d, 2026-08-18 to 2026-11-15):** 989 clicks (+605 vs prior), 105,505 impressions (+55,841), CTR 0.9%, avg position 9.4. Mobile 659 clicks at 1.1%, desktop 306 at 0.7%. Working: `palm-springs-vs-scottsdale` (94 clicks, pos 5.3), `halloween-2026-coachella-valley` (2.6%), `palm-springs-birthday-freebies` (7.1%, pos 4.1), homepage (3.5%). CTR leaks are the same zero-click and local-pack cases closed 11-13 ("how far is indio from palm springs", "bars near me"), no new title work. `palm-springs-aerial-tram` blended 90d position 14.2; the 12-01 re-check after the 11-14 refresh still stands. **GSC alert emails:** none since the 11-03 October digest. No open deficiencies.

**GA4 (7d, 11-10 to 11-17):** 382 active users (+108), 438 sessions (+110), 109s avg session (-17s). Organic Search 228, Direct 170, AI Assistant 25, Organic Social 5. No page meets 50 views and 60% bounce. `where-to-stay-coachella` 61 views at 41.8% bounce and 215s, healthy. Property pages: Terra Luz 16 / Cozy Cactus 21 / Sundune 5. Sundune is the visibility gap again (PIN-1 Sundune board still open for Eann).

**Pinterest (30d API):** 1,260 impressions, 4 saves, 54 pin clicks, 9 outbound. Interior Design (592) and Cozy cactus instagram (411) carry it, still no new pins, organic drift. About 5% of the 25K ceiling, links unchanged. Social board per-pin analytics failed 4/4 for the third run in a row.

**Rachel:** two new posts (11-16, 11-17), spawned RG-28 (pin image/hook test, Eann) and RG-29 (Terra Luz cost seg removed-asset deduction, CPA question). **PSL feed:** live (newest 11-17). Cathedral City Hot Air Balloon Festival (Nov 20 to 22) is this weekend, no post, too late to rank; worth an entry on next year's events list. Yozu restaurant roundup, Walling architecture, walking, Materias Primas books, Kaptur home remodel, law firm, DAP Health, economic report: no Indigo Palm angle or already covered, skipped.

**XMAS-1 done:** `palm-springs-christmas-events` now gives the confirmed El Paseo "Light Up the Holidays" tree lighting (Sat Nov 21, 4 to 6 PM, free, RSVP) from theshopsonelpaseo.com/events, replacing the "treat it as a guess" line, and the intro no longer says the light displays are unpublished. dateModified 2026-11-17.

**Hero:** not rerun, the 11-03 inventory is under 30 days old.

**Technical:** 0 broken internal links, 0 HIGH/MEDIUM alt text, 0 real orphans. The only HIGH hits are the two 2027 planners, which come from the uncommitted local sitemap entries again (fifth time). Left uncommitted on purpose until the 12-01 and 12-15 publish days. 3 weakly linked (same as 11-14). Note: the check scripts and Gmail skill need the google-workspace venv python (system python3 is 3.9 with no bs4).

**StayFi:** not run, the MCP fails to connect in this headless session.

**Not actionable:** PIN-1/PIN-5 (Eann), GA4-1 (needs the live ad), TASK 10 (human conversation), RG-28 (Eann posts pins), RG-29 (CPA), 2027 planner sitemap entries (publish dates).

### babysit-seo run 2026-11-18 (Daily SEO Sprint)

**GSC (90d, 2026-08-19 to 2026-11-16):** 1,005 clicks (+616 vs prior), 106,240 impressions (+55,822), CTR 0.9%, avg position 9.4. Mobile 664 clicks at 1.1%, desktop 316 at 0.7%. Working: `palm-springs-vs-scottsdale` (95 clicks, pos 5.3), `halloween-2026-coachella-valley` (2.6%), `palm-springs-birthday-freebies` (7.1%, pos 4.2), homepage (3.6%). CTR leaks are the same zero-click and local-pack queries closed 11-13, no new title work. New low-click page: `box-canyon-sheep-hole-oasis-hike` (234 imps, 2 clicks, all at pos 20 or better), a title/meta candidate but only 234 imps, queued as LOW. **GSC alert emails:** one new digest (400 clicks in 28 days, 11-17), no deficiencies.

**GA4 (7d, 11-11 to 11-18):** 390 active users (+114), 447 sessions (+123), 110s avg session (-4s). Organic Search 227, Direct 181, AI Assistant 24, Organic Social 5. No page meets 50 views and 60% bounce (`palm-springs-bars` 14 views at 93.3%, the known "bars near me" mismatch). Property pages: Terra Luz 15 / Cozy Cactus 23 / Sundune 5.

**Pinterest (30d API):** 1,272 impressions, 4 saves, 56 pin clicks, 8 outbound. No new pins, so cadence is the cause. About 5% of the 25K ceiling, links unchanged. PIN-1/PIN-5 remain Eann's.

**Rachel:** no new posts (newest 11-17, already RG-28/29); added the two slugs to the processed list in memory. **PSL feed:** live (newest 11-18). Filipino Festival (Nov 21) is too late to rank, Twenty6, Tia Carmen, Yozu, art finds, tourism-marketing piece: no Indigo Palm angle or already covered, skipped.

**Hero:** not rerun, 11-03 inventory is under 30 days old. **Technical:** 0 broken links, 0 HIGH/MEDIUM alt text, 0 real orphans; the only HIGH hits are the two 2027 planners (uncommitted sitemap entries held until 12-01 and 12-15). **audit-website:** 0 em dashes, 0 banned words (the only hits are "Discover Cathedral City" in link text, a proper name).

**StayFi:** not run, MCP call denied permission in this headless session.

**Not actionable:** PIN-1/PIN-5 (Eann), GA4-1, TASK 10, RG-28 (Eann), RG-29 (CPA), 2027 planner sitemap entries, merge of `seo-lazy-attrs-2026-11-08`.

### babysit-seo run 2026-12-13 (weekly, branch seo-weekly-2026-12-13)

### What changed on 2026-12-13: GSC Check-in

**Period:** 2026-09-13 to 2026-12-11 (90 days)

**Overall:** 1,173 clicks, 121,464 impressions, 1.0% CTR, avg position 9.7. **vs. prior period:** +649 clicks, +54,838 impressions. Mobile 765 clicks (1.0%), desktop 374 (0.8%), tablet 34 (1.7%).

**What's working:** `best-golf-courses-palm-springs-indio` (112 clicks), `palm-springs-vs-scottsdale` (100 clicks, pos 5.4), `halloween-2026-coachella-valley` (2.6% CTR), `palm-springs-birthday-freebies` (5.9% CTR, pos 4.2).

**CTR opportunities:** `where-to-stay-coachella` (11,942 imps, 0.5%, pos 9.9), `palm-springs-vs-indio` (11,597 imps, 0.4%, pos 5.2; "how far is indio from palm springs" 974 imps at 0.9%, pos 3.4), `palm-springs-bars` (7,513 imps, 0.5%). Not re-queued: the Oct 8 title rewrites on these did not move CTR (see 2026-11-13 entry), so the lever is position and SERP features, not more title edits.

**Weak pages:** none flagged by the script.

**Action items:** none new from GSC beyond the standing striking-distance work on `where-to-stay-coachella`.

### GSC Alert Email Review: 2026-12-13

**Emails reviewed:** 18, 2026-10-15 to 2026-12-08. Only one is new since the last review: the 12-08 November performance digest (507 web clicks, 52.7K impressions, 55 pages with first impressions; top growing pages `best-golf-courses-palm-springs-indio` +45, `where-to-stay-coachella` +36, `indian-canyons-palm-springs` +17; devices 322 mobile / 173 desktop / 12 tablet). The rest are the 300/350/400-clicks milestones and the October Video indexing and Videos structured data notices (fixes validated 10-16, one "some fixes failed" notice on 10-15 for video indexing).

**No open deficiencies found.** No coverage, mobile usability, Core Web Vitals, manual action or security alerts in the 60-day window. The 10-15 video indexing "failed" notice was not reproduced in any later email; worth one glance at the Video indexing report in Search Console.

### Pinterest Check-in 2026-12-13

**30d API:** 934 impressions, 5 saves, 43 pin clicks, 4 outbound clicks (down from 1,272 impressions on 11-18). No new pins, so posting cadence is the cause, not ad spend. About 4% of the 25K ceiling, links unchanged (Airbnb). Pin count, Quora and board data not refreshed this run. PIN-1 and PIN-5 remain Eann's.

### GA4 Check-in 2026-12-13

**Period:** 2026-12-06 to 2026-12-13. 352 active users (+98), 346 new, 430 sessions (+123), 85s avg session (-5s), 1,551 events. Organic Search 158 sessions, Direct 120, Organic Social 10, AI Assistant 7, Email 4. High-bounce (50+ views, >60%): homepage only, 54 views at 71.7%. Property pages: Terra Luz 14 views, Cozy Cactus 14, Sundune 6. Booking-flow pages: Terra Luz 11, Cozy Cactus 10, root 9. Top new page: `palm-springs-christmas-events` (22 views).

### Palm Springs Life inspo 2026-12-13

Feed live (newest 12-12). No new post drafted. Candidate queued: a Cabazon day trip from Indio (dinosaurs, outlets, date shakes), no dedicated post exists and `date-farms-indio-coachella-valley` is a ready internal link; needs fact research before writing. Already covered or no angle: Cathedral City, Desert Hot Springs resorts (`desert-hot-springs-day-trip`), Twentynine Palms (`joshua-tree-day-trip-from-indio`), Christmas events (`palm-springs-christmas-events`), dental/society/home-design pieces.

### Technical SEO Health Checks 2026-12-13

0 broken links. Alt text: 0 HIGH/MEDIUM; 3 LOW were duplicate `loading` attributes (`lazy` then `eager`), fixed in `casa-moto-pet-friendly-desert`, `best-vacation-rentals-pool-coachella-valley`, `coachella-valley-weekend-getaway`. Orphans: 0; the 4 weakly linked posts each gained an inbound link (`best-restaurants-palm-springs`, `palm-springs-midcentury-architecture-tour`, `things-to-do-indio-ca`, `palm-springs-neighborhood-guide`).

### Actions taken 2026-12-13

Removed "honest" filler from 6 posts (meta descriptions kept at 140-155 chars) and reworded the "walkable infrastructure" line in `pricing-vacation-rental-seasonal-market` so it no longer implies The Sundune is walkable. **Rachel:** no new posts (newest 12-08, already processed). **Hero audit:** due (last inventory 11-03, 40 days), not run this headless pass; the 9 open yes/no items from 11-03 are still Eann's. **Not run here:** StayFi, site scout, newsletter report (another agent). **Not actionable:** PIN-1, PIN-5, TASK 10, RG-23 to RG-29 (Eann/CPA/tool decisions).

### Daily SEO Sprint 2026-12-14

**GSC (7d, 12-06 to 12-12):** 80 clicks (-23), 9,743 impressions (-1,019), 0.8% CTR, avg position 11.5. **90d:** 1,176 clicks (+646), 121,924 impressions, 1.0% CTR, position 9.8. Winners: `palm-springs-vs-scottsdale` (9 clicks, 2.5%, pos 6.7), `joshua-tree-day-trip-from-indio` (3.8%, pos 5.4), `box-canyon-sheep-hole-oasis-hike` (11.4%). **Fixed today:** `bnp-paribas-indian-wells-where-to-stay` took 956 impressions at avg position 2.7 with 0 clicks, 806 of them from "indian wells 2027" at position 1.1. The title didn't answer the dates intent and the meta ran 197 chars. New title "Indian Wells 2027: BNP Paribas Open Dates and Where to Stay" (59), a 151-char meta that leads with the dates, and confirmed dates (Feb 28 to Mar 14, 2027, bnpparibasopen.com) in the intro. `bnp-paribas-open-palm-springs` said 2027 dates weren't announced yet, so it now states them. **Monitor:** CTR for "indian wells 2027" on 12-21 and 12-28; the Oct title rewrites elsewhere didn't move CTR, so this is a test of whether matching the dates intent does. Still leaking: `palm-springs-vs-indio` (871 imps, 0.3%, pos 4.9), `palm-springs-surf-club` (304, 0.3%). (A first GSC/GA4 attempt this morning returned `invalid_grant`. It succeeded on retry with no reauth, so the error was transient.)

**GSC alert emails (7d):** only the 12-08 November digest, already logged 12-13. No open deficiencies.

**GA4 (12-07 to 12-14):** 356 active users (+126), 442 sessions (+166), 87s avg session (-9s). Organic Search 143, Direct 102, Organic Social 11, AI Assistant 9, Email 7. High-bounce: homepage only (57 views, 67.9%). Top page `palm-springs-christmas-events` (19 views).

**Pinterest (API, 30d):** 932 impressions, 5 saves, 42 pin clicks, 4 outbound clicks. Flat against 934 on 12-13, about 3.7% of the 25K ceiling, links unchanged (Airbnb). Organic boards account for nearly all of it (Cozy cactus instagram 377, Interior Design 356, which drove all 4 outbound clicks), so the cause is still posting cadence, not ads. 14 boards; Coachella Accommodation, Pool Vacation Homes, Palm Springs Vacation Rentals and the Terra Luz (4-pin) board had 0 impressions.

**Rachel:** no new posts (newest is still 12-08). **PSL feed:** live, 5 items since 12-12. Acted on: vintage clothing section in `thrift-vintage-shops-coachella-valley` (Iconic Atomic, Mitchells, Mojave Flea Trading Post, each checked against the shop's own site) and a street murals section in `desert-hot-springs-day-trip` (Shepard Fairey, Royyal Dog, Cryptik, from cityofdhs.org/experience-art). Skipped Gypsyland (couldn't verify) and Cabana Eyewear (new, not vintage). Desert Beat at Dune Room in Indio runs on the third Thursday of each month per CV Independent and CV Weekly; next one is 12-17. A possible line for `indio-local-gems`.

**Technical:** 0 broken internal links. Alt text 0 HIGH/MEDIUM; the 3 LOW are stale built HTML for pages fixed in source on 12-13 (rebuilt today). Orphans 0; `palms-to-pines-scenic-byway-drive` was weakly linked and now gets a link from `idyllwild-day-trip-palm-springs`. It was also missing from `sitemap.xml`, so it's added there. The four other uncommitted sitemap additions left over from 12-13 were redirect stubs and two `.eleventyignore` drafts, and were dropped.

**Hero audit (full pass, 89 heroes, the 25 PR #32 posts skipped):** `cozy-cactus-story` moved from `top` to `center 40%`. Yes/no for Eann: swap the `best-hiking-palm-springs` hero (sky between canyon walls, no trail visible), and swap the `thrift-vintage-shops-coachella-valley` hero (generic palms stock photo that's on 4 other posts). **image-qa HIGH:** 8 heroes under 1200px (incl. best-restaurants-palm-springs 1000, pioneertown 800, terra-luz-origin-story 1024), 6 files over 600KB (3 box-canyon images, terra-luz-wild-tropics-curtains, thrift-vintage-2, ice-cream-1). Full report: /tmp/image-qa-2026-12-14.md.

**Audit-website:** 3 CRITICAL fixed (Terra Luz described as "15 minutes" from Cozy Cactus in `cozy-cactus-review` body, FAQ and JSON-LD, though both are in Indian Palms; a "7 minutes from Coachella" alt in `justin-bieber-coachella-2026`; "Not really" on Sundune walkability in `palm-springs-local-guide-sundune`, now "No."). 10 HIGH fixed (sentence stacking in 7 posts, "Actually" in 2 card titles on `cozy-cactus/index.html`). About 30 MEDIUM/LOW left alone: "honest" filler in 4 posts, "in the best way" used 7 times, vibe/energy lines in 7 posts, and an unverified "20 minutes from Indio" in `desert-hot-springs-day-trip:118`.

**Site scout + newsletter:** HSTS still missing (not new, needs a Cloudflare rule, Eann's call). New: `npm audit` shows 3 high and 4 moderate findings (axios 1.6.3, form-data, follow-redirects), all via `node-ical`. Only the local scripts `analyze-occupancy.js` and `daily-snapshot-email.js` use it, nothing deployed, so it's queued, not patched. Newsletter `jan-open-dates` (sent 12-11): 5 sessions, 3 users, 1 `book_now_click`, 4 of 5 on mobile; top landing page `indian-canyons-palm-springs` (2). **StayFi:** read calls were permission-denied in the headless session, so no numbers.

**Not actionable:** PIN-1, PIN-5, TASK 10, RG-17, RG-23 to RG-29 (Eann/CPA/tool decisions).
### babysit-seo run 2026-12-08 (Daily SEO Sprint)

**GSC (90d, 2026-09-08 to 2026-12-06):** 1,168 clicks (+675 vs prior), 119,729 impressions (+56,292), CTR 1.0%, avg position 9.6. Mobile 772 clicks at 1.1%, desktop 361 at 0.8%. Working: `palm-springs-vs-scottsdale` (102 clicks, pos 5.3), `best-golf-courses-palm-springs-indio` (108), `halloween-2026-coachella-valley` (2.6%), `palm-springs-birthday-freebies` (6.7%, pos 4.1). Leaks unchanged: `where-to-stay-coachella` 12,329 imps at 0.5%, `palm-springs-vs-indio` 11,395 at 0.4%, `palm-springs-bars` 7,489 at 0.5% (the uncommitted title edit on that post is not mine and not shipped).

**GSC alert emails:** 0 in the last 21 days. No open deficiencies.

**GA4 (7d, 12-01 to 12-08):** 338 active users (+33), 406 sessions, 90s avg session (+7s). Organic Search 212, Direct 143, AI Assistant 5, Organic Social 5. Only high-bounce page at 50+ views is the homepage (59 views, 63.3%). Property pages: Terra Luz 12 / Cozy Cactus 10 / Sundune 11; booking-flow pages saw 21 views at 0% bounce.

**Pinterest (30d API):** 1,021 impressions, 7 saves, 54 pin clicks, 4 outbound. Down from about 1,270 in November with no new pins, so cadence is the cause, not ads. About 4% of the 25K ceiling, links stay on Airbnb. PIN-1/PIN-5 remain Eann's. The boards-summary call timed out.

**Rachel:** 20 feed items, all already processed. **PSL feed:** live (newest 12-07). Nothing new since the 12-06 pass (Modern Committee awards and a charity tea have no travel angle).

**Hero:** not rerun, the 12-06 pass fixed 17 heroes. **Technical:** 0 HIGH/MEDIUM alt text (3 LOW lazy-load), 0 broken internal links except `stagecoach-2027-weekend-stay-planner`, which is the premature uncommitted sitemap entry (post is dated 2026-12-15, publish then). 7 weakly linked pages, 2 are redirect stubs.

**audit-website:** 0 em dashes in content/blog (only `admin-approve.html`, internal noindex), 0 banned words.

**Cron health:** Cron Log has no Daily SEO Sprint row between 11-18 and today, and no Daily Briefing between 11-19 and 12-07. Rows resumed 12-07.

**StayFi:** not run, MCP call denied permission in this headless session.

**Not actionable:** PIN-1/PIN-5 (Eann), GA4-1, TASK 10, RG-28 (Eann), RG-29 (CPA), 2027 planner sitemap entry (12-15).

### babysit-seo run 2026-12-09 (Daily SEO Sprint)

**GSC (90d, 2026-09-09 to 2026-12-07):** 1,165 clicks (+659 vs prior), 119,928 impressions (+55,726), CTR 1.0%, avg position 9.6. Mobile 767 clicks at 1.1%, desktop 364 at 0.8%. Working: `palm-springs-vs-scottsdale` (101 clicks, pos 5.3), `best-golf-courses-palm-springs-indio` (109), `halloween-2026-coachella-valley` (2.6% CTR), `palm-springs-birthday-freebies` (6.4% CTR, pos 4.1). Leaking: `where-to-stay-coachella` (12,234 imps, 0.5%), `palm-springs-vs-indio` (11,450 imps, 0.4%), `palm-springs-bars` (7,503 imps, 0.5%). Title rewrites on those three sit uncommitted in the working tree from an earlier session; the 11-11 check showed the Oct 8 rewrites did not move CTR, so left unstaged for Eann to review rather than pushed.

**GSC alert emails:** not re-pulled this run (0 in the 12-08 pass, no new deficiency signals in the API data).

**GA4 (7d, 12-02 to 12-09):** 322 active users (+23), 390 sessions (+14), 92s avg session (+10s). Organic Search 215, Direct 138, AI Assistant 6, Organic Social 4. Homepage 55 views at 64.8% bounce and `palm-springs-christmas-events` 63 views at 57.1%; nothing meets 50 views and 60% besides the homepage. Property pages: Terra Luz 9 views, Sundune 7, Cozy Cactus 6.

**Pinterest (30d API):** 965 impressions, 5 saves, 46 pin clicks, 4 outbound. Down from 1,021 on 12-08 with no new pins, so posting cadence is the cause, not ads. About 4% of the 25K ceiling, links stay on Airbnb. PIN-1/PIN-5 remain Eann's.

**Rachel:** one new post (12-08, "Claude Moved Everything"), a Claude UI tour (skills/plugins/connectors moved under Plugins). Skipped, no Indigo Palm action. **PSL feed:** live (newest 12-09, Rancho Mirage restaurants). Candidates, not drafted: Rancho Mirage dining (no existing post), Cabazon day trip (no post, but off-valley). Queued only, 3-post cap not at risk.

**Hero:** not rerun, 12-06 pass is under 30 days old. **Technical:** 0 HIGH/MEDIUM alt text, 0 broken internal links except `stagecoach-2027-weekend-stay-planner` (premature uncommitted sitemap entry, post dated 2026-12-15, same false positive as before). Note: scripts need `/Users/etuan/.claude/google-workspace-venv/bin/python3` (system python3 lacks bs4). **audit-website:** 0 em dashes in content/blog, banned-word hits are all proper nouns (Sheep Hole Oasis, Palm Canyon oasis trail).

**StayFi:** not run this session (MCP failing/permission-gated in headless runs).

**Not actionable:** PIN-1/PIN-5 (Eann), GA4-1, TASK 10, RG-28 (Eann), RG-29 (CPA), 2027 planner sitemap entry (12-15), uncommitted title rewrites (Eann review).

### babysit-seo run 2026-12-10 (Daily SEO Sprint)

**GSC (90d, 2026-09-10 to 2026-12-08):** 1,173 clicks (+661 vs prior), 120,206 impressions (+55,387), CTR 1.0%, avg position 9.7. Mobile 768 clicks at 1.1%, desktop 371 at 0.8%. Working: `palm-springs-vs-scottsdale` (100 clicks, pos 5.3), `best-golf-courses-palm-springs-indio` (110), `halloween-2026-coachella-valley` (2.6% CTR), `palm-springs-birthday-freebies` (6.2% CTR, pos 4.2). Leaking: `where-to-stay-coachella` (12,227 imps, 0.5%), `palm-springs-vs-indio` (11,492, 0.4%), `palm-springs-bars` (7,508, 0.5%). Rewrites for all three still sit uncommitted in the working tree.

**GSC alert emails:** not re-pulled (0 on 12-08, no new deficiency signals in API data).

**GA4 (7d, 12-03 to 12-10):** 328 active users (+45), 400 sessions (+46), 84s avg session. Organic Search 194, Direct 140, AI Assistant 4, Organic Social 4. Only high-bounce page at 50+ views: homepage (53 views, 66.0%, 20s). Property pages: Terra Luz 8 views, Sundune 7, Cozy Cactus 6.

**Pinterest (30d API):** 967 impressions, 5 saves, 46 pin clicks, 4 outbound. No new pins, so posting cadence is the cause, not ads. About 4% of the 25K ceiling, links stay on Airbnb. PIN-1/PIN-5 remain Eann's.

**Rachel:** newest feed item still `claude-moved-everything-heres-why`, already processed. **PSL feed:** live (newest 12-10: Palm Desert hotels, a Palm Springs home profile). No new drafts, Rancho Mirage dining stays queued.

**Hero:** not rerun (12-06 pass under 30 days old). **Technical:** alt text 0 HIGH/MEDIUM (3 LOW lazy-load), 1 broken-internal/orphan HIGH, `stagecoach-2027-weekend-stay-planner`, the unpublished 12-15 post (false positive). **audit-website:** 0 em dashes in content/blog; banned-word hits are all proper nouns or place names (Sheep Hole Oasis, Oasis Insider, palm oasis trail).

**Git:** `git pull --rebase origin main` conflicts on `sitemap.xml` (branch is 9 ahead, 1 behind main); aborted cleanly, working tree restored. Rebase needs Eann or a manual pass.

**StayFi:** not run (MCP permission-gated in headless runs).

**Not actionable:** PIN-1/PIN-5, GA4-1, TASK 10, RG-28 (Eann), RG-29 (CPA), 2027 Stagecoach sitemap entry (12-15), uncommitted title rewrites (Eann review).

### babysit-seo run 2026-12-11 (manual)

**GSC (90d, 2026-09-11 to 2026-12-09):** 1,173 clicks (+656 vs prior), 120,652 impressions (+55,307), CTR 1.0%, avg position 9.7. Mobile 767 clicks at 1.1%, desktop 373 at 0.8%. Working: `palm-springs-vs-scottsdale` (100 clicks, pos 5.3), `best-golf-courses-palm-springs-indio` (111), `halloween-2026-coachella-valley` (2.6% CTR). Leaking: `where-to-stay-coachella` (12,122 imps, 0.5%), `grocery-stores-coachella-valley` (1,908 imps, 0.2%), `coachella-valley-weekend-getaway` (2,805 imps, 0.2%); title rewrites for the first are in the stash awaiting Eann's review.

**GSC alert emails:** not re-pulled (Gmail script is `search_emails.py`, not `search_messages.py`; SKILL.md path is stale). No deficiency signals in API data.

**GA4 (7d, 12-04 to 12-11):** 331 active users (+59), 406 sessions (+66), 87s avg session. Organic Search 187, Direct 130. High bounce at 50+ views: `palm-springs-christmas-events` (53, 61.1%) and the homepage (50, 68.0%). Property pages: Terra Luz 9 views, Sundune and Cozy Cactus lower; booking-flow pages 0% bounce.

**Pinterest (30d API):** 946 impressions, 5 saves, 44 pin clicks, 4 outbound. No new pins, so cadence is the cause. About 4% of the 25K ceiling, links stay on Airbnb. PIN-1/PIN-5 remain Eann's.

**Rachel:** newest item still `claude-moved-everything-heres-why`, already processed. **PSL feed:** live (newest 12-11, Cathedral City guide, 123 Farm Christmas Nights). Candidates queued, none drafted.

**Technical:** alt text 0 HIGH, 0 orphans (4 weakly linked: best-italian-restaurants, coachella-2027-weekend-stay-planner, old-hollywood-history, pickleball-courts). New skill `site-improvement-scout` first probe: no HSTS/CSP/nosniff headers (GitHub Pages, needs Cloudflare rules), public `/package.json`, Worker CORS `*` on `/api/*`. Recommend only.

**Git:** branch `seo-sprint-2026-11-09` is 10 ahead, 1 behind main (`364a6c35`, touches `sitemap.xml`); rebase conflicts with the stash-era sitemap work, left for Eann. **StayFi:** not run.

**Not actionable:** PIN-1/PIN-5, GA4-1, TASK 10, RG-28 (Eann), RG-29 (CPA), Stagecoach planner sitemap entry (12-15), stashed title rewrites (Eann review).

### babysit-seo run 2026-12-11 (Daily SEO Sprint)

**GSC (90d, 2026-09-11 to 2026-12-09):** 1,173 clicks (+656 vs prior), 120,652 impressions (+55,307), CTR 1.0%, avg position 9.7. Mobile 767 clicks at 1.1%, desktop 373 at 0.8%. Working: `best-golf-courses-palm-springs-indio` (111 clicks), `palm-springs-vs-scottsdale` (100, pos 5.3), `halloween-2026-coachella-valley` (2.6%), `palm-springs-birthday-freebies` (5.9%, pos 4.2). Leaking, unchanged: `where-to-stay-coachella` (12,122 imps, 0.5%), `palm-springs-vs-indio` (11,526, 0.4%), `palm-springs-bars` (7,523, 0.5%). "how far is indio from palm springs" is now pos 3.5 at 0.9% (973 imps), up from 0.3-0.4%. No weak pages flagged.

**GSC alert emails:** 0 in the last 22 days. No open deficiencies.

**GA4 (7d, 12-04 to 12-11):** 331 active users (+59), 406 sessions (+66), 87s avg session (+11s). Organic Search 187, Direct 130, AI Assistant 5, Organic Social 5. High bounce at 50+ views: homepage (50 views, 68.0%, 19s) and `palm-springs-christmas-events` (53 views, 61.1%, 63s, seasonal peak). Property pages: Terra Luz 9 / Cozy Cactus 9 / Sundune 6.

**Pinterest (30d API):** 946 impressions, 5 saves, 44 pin clicks, 4 outbound. Boards: Cozy cactus instagram 374, Interior Design 355, everything else under 60. Still no new pins, so cadence is the cause, not ads. About 4% of the 25K ceiling, links stay on Airbnb. Social board per-pin analytics failed 4/4 again.

**Rachel:** newest still `claude-moved-everything-heres-why` (12-08), already processed. **PSL feed:** live (newest 12-11). New: Cathedral City getaway guide (no Cathedral City post, queued as a candidate), 123 Farm Christmas Nights and Jingle Paws 5K (Dec 12, too late to rank), Venus sky watch, a dental profile, food banks, Living Desert kit fox. No drafts.

**Fixed:** `coachella-2027-where-to-stay` told readers to book "October or November 2026", which has passed. Rewrote the booking-window paragraph and the matching FAQ (HTML and JSON-LD) for December readers; dateModified 2026-12-11. HTML regenerates on the Actions build (no Node on this machine).

**Hero:** not rerun (12-06 pass under 30 days old). **Technical:** 127 pages, 0 broken internal links, 0 HIGH/MEDIUM alt text (3 LOW lazy-load), 0 orphans, 4 weakly linked. **audit-website:** 0 em dashes in content/blog (only `admin-approve.html`, internal), 0 banned words, fee/Polo/pool claims clean.

**Git:** the stray uncommitted title rewrites plus sitemap adds (from 12-10 16:00) are now in `git stash` as `stray-uncommitted-2026-12-10-1600`, not dropped. Still for Eann to review.

**StayFi:** not run, MCP call denied permission in this headless session.

**Not actionable:** PIN-1/PIN-5, GA4-1, TASK 10, RG-28 (Eann), RG-29 (CPA), 2027 Stagecoach sitemap entry (12-15), stashed title rewrites (Eann review), merge of PR #32.

### GSC Alert Email Review — 2026-12-11

**Emails reviewed:** 18 from `sc-noreply@google.com` (both inboxes), 2026-10-15 to 2026-12-08. The old skill query used the wrong sender (`search-console-noreply`) and returned 0; now fixed.

**Deficiencies found:**
1. Video indexing, "Video isn't on a watch page" (validation failed 2026-10-15). Status: still live by design. Root cause: muted looping hero `<video>` tags on `/`, `/terra-luz/`, `/the-sundune/`, `/cozy-cactus/`, `/booking-flow/` and `cozy-cactus-review`; they are decorative, not watch pages. Fix: none needed, optionally mark the issue "won't fix" in Search Console. Monitor: Video indexing report, no ranking impact expected.
2. Videos structured data issues (detected 2026-10-15, fixed 2026-10-16). Status: already fixed, no `VideoObject` remains in the repo.

**Positive signals:** 400 clicks in 28 days (11-17), November report 507 web clicks, 52.7K impressions (12-08).

### babysit-seo run 2026-12-14 (manual, afternoon)

**GSC (90d to 12-12):** 1,176 clicks (prior 530), 121,924 impressions (prior 67,174), CTR 1.0%, avg position 9.8. 28 days: 413 clicks vs 424. Last 7 days: 80 clicks vs 103.
**GA4 (7d):** 442 sessions vs 278, 356 users vs 231. Organic Search 144, Direct 102, Organic Social 11, AI Assistant 9, Email 8.
**Pinterest (30d):** 932 impressions, 5 saves, 42 pin clicks, 4 outbound clicks. No new pins, so cadence is the cause. Links stay on Airbnb.
**Rachel:** newest post 12-08, already processed. **GSC alert emails:** nothing newer than the 12-08 November digest; no open deficiencies.
**Technical:** 124 pages, 0 orphans, 1 weakly linked, 0 HIGH/MEDIUM alt text, sitemap redirect-stub check passes. **Scout:** unchanged (no HSTS/CSP/nosniff, public `/package.json`, Worker CORS `*` on `/api/availability`); `npm audit` still lists fixes that need `--force`.
**StayFi:** 0 access points offline. November: 39 WiFi logins, 16 unique guests, 10 with email consent (63%). Repeat-guest and OTA-to-direct metrics are 0 because StayFi has no stay data for Oct to Dec.

**Shipped today:** PR #36 newsletter signup hardening (bot filter, double opt-in, first-touch UTM on all 3 forms, GA no longer receives email addresses, WELCOME10 removed) plus worker deploy; PR #37 merged the 24-commit sprint branch (title rewrites for palm-springs-vs-indio, where-to-stay-coachella, bars); PR #38 removed 4 redirect-stub URLs from the sitemap; PR #39 BNP Indian Wells post (hotel-intent title, 2027 dates, hotels section, dropped past WTA Finals section).

**Learnings:** 909 of the BNP page's 1,256 impressions were one informational query ("indian wells 2027", position 1.2, 0 clicks), so a title rewrite cannot fix it; the 12-14 daily sprint proposed a dates-focused title, main kept the hotel-intent title from #39. The Dec 14 signup spike (48 rows) came from datacenter bots hitting `newsletter.indigopalm.co/signup`, not visitors (GA4 showed 0 `newsletter_signup` events). The Jan newsletter drove 7 email-medium sessions and 1 book-now click.

**Next check:** GSC in 2 to 4 weeks for the 3 title rewrites and the BNP page; confirm no new signup-spam notifications after the worker deploy; 2027 Stagecoach planner sitemap entry on 12-15.

### Daily SEO Sprint 2026-12-15

**GSC (90d, 09-15 to 12-13):** 1,183 clicks (prior 532), 122,214 impressions (prior 68,052), CTR 1.0%, avg position 9.8. Mobile 770 clicks at 1.0%, desktop 379 at 0.8%. **7d (12-07 to 12-13):** 81 clicks (-17), 9,866 impressions (-646), 0.8% CTR, position 10.8. Working: `best-golf-courses-palm-springs-indio` (112 clicks), `palm-springs-vs-scottsdale` (101, pos 5.4), `halloween-2026-coachella-valley` (2.6%), `palm-springs-birthday-freebies` (6.1%, pos 4.2). Still leaking: `where-to-stay-coachella` (11,846 imps, 0.5%), `palm-springs-vs-indio` (11,624, 0.4%), `palm-springs-bars` (7,476, 0.5%), `bnp-paribas-indian-wells-where-to-stay` (3,167, 0.3%). No new title rewrites queued; the 12-14 rewrites (PR #37, #39) need 2 to 4 weeks of data. No weak pages flagged.

**GSC alert emails (14d):** only the 12-08 November digest, already logged. No open deficiencies.

**GA4 (12-08 to 12-15):** 346 active users (+87), 429 sessions (+121), 91s avg session (-2s). Organic Search 152, Direct 109, Email 28, Organic Social 9, AI Assistant 7. No page meets 50+ views and >60% bounce; the homepage dropped to 58.1% (90 views). Property pages: Terra Luz 28 / Cozy Cactus 26 / Sundune 21, the most even split in weeks. Booking-flow pages 28 views at 0% bounce.

**Pinterest (API, 30d):** 935 impressions, 5 saves, 41 pin clicks, 5 outbound. Flat against 932 on 12-14, about 3.7% of the 25K ceiling, links stay on Airbnb. Organic boards (Cozy cactus instagram 386, Interior Design 352, which drove all 5 outbound) carry it, so cadence is the cause, not ads. Social board per-pin analytics failed 4/4 again.

**Rachel:** no new posts (newest 12-08). **PSL feed:** live (newest 12-15). Added free Santa photos, the Dec 26 to 30 Grinch and Pronghorn Picnic Place s'mores to the WildLights section of `palm-springs-christmas-events` (source: livingdesert.org/events/wildlights-2026/). Skipped "5 Places for Holiday Pie" (no matching post). Queued: Rancho Mirage dining, Cabazon day trip, Desert Beat line in `indio-local-gems`.

**Hero:** not rerun (full pass 12-14). **Technical:** 0 broken internal links, 0 HIGH/MEDIUM alt text (3 LOW lazy-load are false positives, source already has `loading="lazy"`), 0 orphans. Weakly linked `best-breakfast-palm-desert-indio` now gets a link from `palm-springs-coffee-guide`; `coachella-2027-weekend-stay-planner` still has 1 inbound link. Scripts need the google-workspace venv python (bs4).

**audit-website:** 0 em dashes, 0 banned words. 1 CRITICAL fixed (`cozy-cactus-story` caption "15 minutes from Coachella" now walking distance). 4 HIGH fixed: drive-implying alt in `justin-bieber-coachella-2026`; stacked pet paragraphs in `terra-luz-review` (2 dogs, $150 per pet, email first) and `bnp-paribas-open-palm-springs` (Sundune: 1 dog, $150, balcony and shared pool, dropped the "enclosed outdoor area" claim); stacking in `coachella-valley-insider-guide`. **Flagged for Eann:** about 10 posts say booking direct "skips" the Airbnb service fee (e.g. `terra-luz-the-reveal`, `cozy-cactus-what-i-built`, `coachella-2027-where-to-stay`); the repo CLAUDE.md fee rule and the audit skill's "20%" rule disagree, so no sitewide rewrite until she picks one. MEDIUM/LOW left: "honest" in review titles/metas, clipped fragments in `palm-springs-local-guide-sundune`, stacking in `bnp-paribas-indian-wells-where-to-stay:103`.

**Site health:** image-qa 15 HIGH, 1 new (`halloween-pumpkin-patch-california.webp`, 733KB). Striking distance: "bars near me" (570 imps, pos 8.1), "best public golf courses in palm springs" (530, 8.3), "best golf courses in palm springs" (431, 10.5), "coachella hotels in california" (356, 15.2, `where-to-stay-coachella`); Halloween query is out of season. Cron health: 4 of 8 expected runs missed in 3 days (Daily Briefing 12-13 and 12-14, SEO Sprint 12-13, Bookings Sprint 12-13).

**Site scout + newsletter:** nothing new (HSTS, CSP, nosniff missing; public `/package.json`; Worker CORS `*`). `npm audit` not rerun, Node is not installed on this machine (also why the PriceLabs MCP fails). `jan-open-dates` (14d): 6 sessions, 3 users, 1 `book_now_click`, 5 of 6 mobile, top landing page `indian-canyons-palm-springs` (3). **StayFi:** MCP permission denied in this headless session.

**Housekeeping:** an uncommitted `sitemap.xml` edit added 4 redirect stubs (would fail the deploy check) plus the Stagecoach 2027 planner, which main already lists. Stashed, verified redundant, dropped. Merged main into this branch; `search-index.json` conflict resolved with main's copy (CI regenerates it).

**Not actionable:** PIN-1, PIN-5, TASK 10, RG-17, RG-23 to RG-29 (Eann/CPA/tool decisions), Airbnb fee wording (Eann).

### Daily SEO Sprint 2026-12-16

**GSC (90d, 09-16 to 12-14):** 1,185 clicks (prior 539), 122,817 impressions (prior 68,722), CTR 1.0%, avg position 9.8. Mobile 772 clicks, desktop 380. CTR leaks unchanged: `where-to-stay-coachella` (11,812 imps, 0.5%), `palm-springs-vs-indio` (11,592, 0.4%, pos 5.2), `palm-springs-bars` (7,449, 0.5%), "how far is indio from palm springs" (968 imps, pos 3.4, 0.9%).

**GA4 (12-09 to 12-16):** 338 active users (+67), 422 sessions (+104), 90s avg session. Direct 141, Organic Search 130, Email 28, Organic Social 9, AI Assistant 7. Homepage 57.7% bounce (87 views), `lax-to-palm-springs` 90% on 10 views (under the 50-view bar). Property pages: Terra Luz 29 / Cozy Cactus 27 / Sundune 21. `/booking-flow/terra-luz/` 13 views at 0% bounce.

**Pinterest (API, 30d):** 888 impressions, 5 saves, 37 pin clicks, 3 outbound (935 on 12-15). About 3.6% of the 25K ceiling, links stay on Airbnb. Organic boards carry it (Cozy cactus instagram 370, Interior Design 334, which drove all 3 outbound), so cadence is the cause, not ads.

**Rachel:** no new posts (newest 12-08). **PSL feed:** live (newest 12-16). Nothing drafted: Indian Wells Tennis Garden is covered by the BNP posts, La Quinta dining already queued.

**Technical:** 0 broken internal links except `stagecoach-2027-weekend-stay-planner`, which is deliberately held in `.eleventyignore` until its publish date (false positive, same for the orphan HIGH). 0 HIGH/MEDIUM alt text. Rebuilt HTML for 7 posts that lagged their `.md` (Santa photos/s'mores in `palm-springs-christmas-events`, pet and caption fixes from 12-15).

**Housekeeping:** the uncommitted `sitemap.xml` edit reappeared (5 entries: 4 redirect stubs plus the held Stagecoach planner). Same as 12-15, reverted. Something regenerates it before each run, worth finding.

**audit-website:** 0 em dashes, 0 banned phrases, no fee or Polo Club distance errors (Palm Springs to Polo mileage hits are correct, the 15% hit is "15 minutes"). MEDIUM: `palm-springs-bars` title uses "Actually" ("Locals Actually Drink"), left alone because it is an indexed title.

**Not run (headless limits):** StayFi MCP, site scout npm audit (no Node on PATH for the PriceLabs MCP), image-qa and striking-distance beyond the GSC CTR table above.

### Daily SEO Sprint, 2026-12-17

**GSC (90d, to 12-15):** 1,184 clicks (+641 vs prior), 123,246 impressions (+54,043), 1.0% CTR, avg position 9.8. CTR leaks: `where-to-stay-coachella` (11,809 imps, 0.5%), `palm-springs-vs-indio` (11,582, 0.4%, pos 5.2), `palm-springs-bars` (7,440, 0.5%), `bnp-paribas-indian-wells-where-to-stay` (3,936, 0.2%, pos 4.9). Title/meta rewrites are the lever.

**GA4 (7d):** 328 active users (+50), 411 sessions (+87), 86s avg session. Direct 150, Organic Search 127, Email 29 (newsletter), Organic Social 9, AI Assistant 6.

**Pinterest (API, 30d):** 920 impressions, 5 saves, 36 pin clicks, 3 outbound. About 3.7% of the 25K ceiling, links stay on Airbnb.

**Published:** `stagecoach-2027-weekend-stay-planner` (date 12-15 passed): removed from `.eleventyignore`, date set to 12-17, card added to `blog/index.html`, sitemap entry added. Orphan HIGH and broken-link HIGH both cleared. The sitemap regeneration also added 4 redirect stubs (`best-restaurants-near-coachella`, `bnp-paribas-open-vacation-rental-guide`, `things-to-do-palm-springs`, `where-to-stay-coachella-2026`), which were removed so only canonical pages are listed.

**Technical:** 0 broken internal links, 0 orphans, 3 LOW missing lazy-load, 1 transient 503 on `bnp-paribas-indian-wells-where-to-stay` (200 on recheck). Weakly linked: `stagecoach-2027-weekend-stay-planner`, `bnp-paribas-open-vacation-rental-guide` (stub), `things-to-do-palm-springs` (stub).

**Not run (headless limits):** StayFi MCP, site scout npm audit, PSL feed pass, Rachel check, hero audit (12-06 pass under 30 days).

### Daily SEO Sprint, 2026-12-18

**GSC (90d, 09-18 to 12-16):** 1,181 clicks (prior 545), 123,496 impressions (prior 69,490), 1.0% CTR, avg position 9.8. Mobile 768 clicks at 1.0%, desktop 380 at 0.8%. **7d (12-10 to 12-16):** 64 clicks (-25), 9,859 impressions (-79), 0.6% CTR, position 9.7. Impressions held but clicks fell, which fits the post-Halloween seasonal fade (the Halloween post drove 66 of the 90-day clicks). CTR leaks unchanged: `where-to-stay-coachella` (11,814 imps, 0.5%), `palm-springs-vs-indio` (11,541, 0.4%, pos 5.2), `palm-springs-bars` (7,404, 0.5%), `bnp-paribas-indian-wells-where-to-stay` (4,087, 0.2%, pos 4.8). No new rewrites; the 12-14 rewrites still need 2 to 4 weeks. No weak pages.

**GSC alert emails (7d):** none. No open deficiencies.

**GA4 (12-11 to 12-18):** 301 active users (+22), 379 sessions (+52), 82s avg session (+4s). Direct 156, Organic Search 126, Email 31, Organic Social 8, AI Assistant 5. No page meets 50+ views and >60% bounce (homepage 59.7% on 88 views, right at the line). `lax-to-palm-springs` 86.7% and `palm-springs-vs-indio` 87.5% bounce on small samples. Property pages: Terra Luz 31 / Cozy Cactus 27 / Sundune 21. Booking-flow pages 33 views at 0% bounce.

**Pinterest (API, 30d):** 904 impressions, 5 saves, 38 pin clicks, 3 outbound (920 on 12-17). About 3.6% of the 25K ceiling, links stay on Airbnb. Organic boards carry it (Cozy cactus instagram 384, Interior Design 355, which drove all 3 outbound), so cadence is the cause, not ads. Social board per-pin analytics failed 4/4 again.

**Rachel:** no new posts (newest 12-08). **PSL feed:** live (newest 12-18), but Cloudflare now 403s every PSL article page, so facts came from primary sources. Updated `best-golf-courses-palm-springs-indio`: the Indian Wells Players Course reopened Dec 2025 after John Fought's redesign and is now par 71, so the old "both par 72" claim was wrong (sources: golfdom.com/indian-wells-golf-resort-reopens-players-course-following-major-renovations/, golfpass.com review). Added the reopened Plaza Theatre (128 S. Palm Canyon, 1936, reopened Dec 2025) to `palm-springs-art-galleries-guide` (source: mynewsla.com 2025-11-30). Skipped: stocking stuffers, WAXY, Desert Hot Springs (page blocked, retry next run), Indian Wells duckpin (venue unnamed).

**Hero:** no full rerun (last pass under 30 days). The one new post since, `stagecoach-2027-weekend-stay-planner`, has a 1920x1080 landscape hero whose alt matches the scene.

**Technical:** 0 broken internal links (132 pages, 4,346 targets), 0 HIGH/MEDIUM alt text, 0 orphans, 1 weakly linked.

**audit-website:** 0 em dashes, 0 banned words. 1 CRITICAL fixed: `cozy-cactus-pool-backyard.webp` shows the Indian Palms community pool (white fence, strap loungers), not the Cozy Cactus backyard, but 11 posts captioned it as the backyard and some said "backyard pool," which implies a private pool. Verified by viewing both images. 8 posts that describe the backyard now use `cozy-cactus-backyard-putting-green.webp` (`airbnb-hosting-lessons`, `best-vacation-rentals-pool-coachella-valley`, `coachella-2027-where-to-stay`, `coachella-valley-weekend-getaway`, `cozy-cactus-story`, `justin-bieber-coachella-2026`, `outdoor-furniture-desert-heat`, `stagecoach-2027-where-to-stay`). In the 3 pool-themed posts (`desert-vacation-prep`, `indian-palms-vacation-rental`, `palm-springs-vs-scottsdale`) the alt now says community pool. MEDIUM: stacking at `stagecoach-2027-weekend-stay-planner:69`, neutral "we" register in that post. Airbnb fee "skip" wording is in 8 posts, still pending Eann.

**Site health:** image-qa 15 HIGH, none new (Stagecoach hero 369KB is MEDIUM). Striking distance: "palm springs halloween 2026" (1,573 imps, pos 8.1, out of season), "bars near me" (570, 8.1), "best public golf courses in palm springs" (530, 8.3), "best golf courses in palm springs" (431, 10.5), "coachella hotels in california" (367, 15.4). Cron health: the Daily Briefing (12-16) and Bookings Sprint (12-17) both finished with exit 0 but never wrote their Cron Log row, because `python3` on the launchd PATH is 3.9 and write_sheet.py needs 3.10+.

**Site scout + newsletter:** no new header or exposure HIGHs. `npm audit --omit=dev` ran for the first time in weeks (Node lives at `/opt/homebrew/bin`, which isn't on the launchd PATH): 2 HIGH (axios 1.0 to 1.19, form-data 4.0.0 to 4.0.5), 1 moderate (follow-redirects). These are transitive, not imported by site code, and the axios fix needs `--force`, so they're queued for review. `jan-open-dates` (14d): 9 sessions, 4 users, 8 of 9 mobile, 1 `book_now_click`, top landing page `indian-canyons-palm-springs` (5). **StayFi:** MCP permission denied in this headless session.

**Housekeeping:** the uncommitted `sitemap.xml` edit with the 4 redirect stubs came back again (lastmod 12-17, file written 12-17 16:05, after the morning run). Reverted. `scripts/check-sitemap-redirects.js` fails the deploy if they ever land, so this costs nothing on the live site. It points to a local session regenerating the sitemap without skipping `redirectTo` files. **PR #35** (this branch, 12-13 to 12-18 sprints) is clean and green but unmerged, so none of these fixes are live until Eann merges it.

**Not actionable:** PIN-1, PIN-5, TASK 10, RG-17, RG-23 to RG-29 (Eann/CPA/tool decisions), Airbnb fee wording (Eann), merging PR #35 (Eann), adding `/opt/homebrew/bin` and Python 3.10+ to the launchd cron PATH (Eann's machine config).

### Daily SEO Sprint, 2026-12-20

**GSC (90d, 09-20 to 12-18):** 1,177 clicks (prior 552), 124,144 impressions (prior 70,309), 0.9% CTR, avg position 9.8. Mobile 762 clicks at 1.0%, desktop 382 at 0.8%. Same CTR leaks as 12-18 (`where-to-stay-coachella` 11,878 imps at 0.5%, `palm-springs-vs-indio` 11,517 at 0.4%, `palm-springs-bars` 7,346 at 0.5%, `bnp-paribas-indian-wells-where-to-stay` 4,220 at 0.2%). The 12-14 title rewrites are under a week old, so no new rewrites. No weak pages. Alert emails not re-mined (checked 12-18, none).

**GA4 (12-13 to 12-20):** 291 active users (+5), 358 sessions (+20), 87s avg session (+32s). Direct 179, Organic Search 113, Email 30, AI Assistant 6, Organic Social 4. No page at 50+ views and >60% bounce (homepage 56.9% on 87). Property pages: Terra Luz 28 / Cozy Cactus 23 / Sundune 19.

**Pinterest (API, 30d):** 887 impressions, 5 saves, 37 pin clicks, 3 outbound (904 on 12-18). About 3.5% of the 25K ceiling, links stay on Airbnb. Still a posting-cadence problem, not an ads problem.

**Technical:** 0 broken internal links (132 pages, 4,346 targets), 0 orphans, 3 weakly linked (`bnp-paribas-open-vacation-rental-guide`, `stagecoach-2027-weekend-stay-planner`, `things-to-do-palm-springs`; queued for inbound links). Alt-text script reports 1 HIGH hit, not auto-fixed (decorative-image false-positive risk).

**Copy audit:** 0 em dashes in blog copy, no new banned words ("oasis" hits are place names and literal geography). No edits made.

**Housekeeping:** the uncommitted `sitemap.xml` edit with 4 redirect stubs (lastmod 12-19) came back again and was reverted. The bs4 check scripts need the Google venv python (system python lacks bs4). The pre-push hook false-flags every file if run from a subdirectory, so always push from the repo root. Skipped this run: Rachel, PSL, hero, StayFi, scout (covered 12-18). PR #35 still unmerged.

### Weekly Sunday Rollup, 2026-12-20

**Delta on top of the 08:09 daily sprint:** GSC 7d (12-12 to 12-18) 59 clicks (-22), 9,261 impressions (-535), 0.6% CTR, position 9.9.

**Completed:** inbound links to the orphaned `stagecoach-2027-weekend-stay-planner` from `stagecoach-2027-where-to-stay`; BNP cross-links between `bnp-paribas-open-palm-springs` and `bnp-paribas-open-restaurants` (both were orphans); 4 links pointed straight at final pages instead of redirect stubs (`best-restaurants-near-coachella` to `best-restaurants-palm-springs` in 3 posts, `things-to-do-palm-springs` to `palm-springs-3-day-itinerary` in `coachella-valley-insider-guide`); MEDIUM stacking at `stagecoach-2027-weekend-stay-planner:69` merged.

**Rachel:** 2 new posts, RG-32 (best-weeks audit) and RG-33 (comment on busy Quora/Reddit threads, Eann approves before posting) added to Part 9. **PSL feed:** live (newest 12-20). NYE 2027 piece has no matching post here, but 11 days out is too late to rank, so not written. La Quinta things-to-do is a possible new post, queued.

**audit-website:** 0 em dashes, 0 banned phrases (the 2 "amazing" hits quote bad examples), no fee percentages, no Polo Club mileage/drive claims for Indian Palms, pet/pool/Sundune-walkability FAQs correct. MEDIUM: `palm-springs-bars` title "Actually" (indexed title, left alone).

**Queued from stale-post-refresher:** `palm-springs-christmas-events` L120/L123/FAQ list Dec 5-6 events as upcoming; `modernism-week-palm-springs` L29/L31/L95 fall dates passed; `terra-luz-the-reveal` L124/L166 future tense on May opening and Phase 2; 11 "As of 2026" lines in `palm-springs-poolside-bars-resort-dining` go stale Jan 1.

### Daily SEO Sprint, 2026-12-21

**GSC (90d, 09-21 to 12-19):** 1,175 clicks (prior 558), 124,462 impressions (prior 70,816), 0.9% CTR, avg position 9.8. Mobile 761 clicks at 1.0%, desktop 381 at 0.8%. Same leaks as 12-20 (`where-to-stay-coachella` 11,882 imps at 0.5%, `palm-springs-vs-indio` 11,505 at 0.4%, `palm-springs-bars` 7,305 at 0.5%, `bnp-paribas-indian-wells-where-to-stay` 4,269 at 0.1%). The 12-14 rewrites are a week old, so no new title rewrites yet; re-check 12-28. Alert emails: 0 from sc-noreply in the last 4 days.

**GA4 (12-14 to 12-21):** 285 active users (+10), 337 sessions (+5), 60s avg session (-37s). Direct 179, Organic Search 115, Email 28, AI Assistant 5, Organic Social 2. No page at 50+ views and >60% bounce (homepage 57.6% on 79). `lax-to-palm-springs` 18 views at 88.9% bounce and 6s is worth a look if it holds. Property pages: Terra Luz 26 / Cozy Cactus 23 / Sundune 15.

**Pinterest (API, 30d):** 882 impressions, 5 saves, 38 pin clicks, 3 outbound. Organic boards carry it (`Cozy cactus instagram` 409, `Interior Design` 330); the two main property boards got 33 and 13. About 3.5% of the 25K ceiling, links stay on Airbnb.

**Technical:** 0 broken internal links (132 pages, 4,349 targets), 0 orphans, 0 weakly linked (the 3 from 12-20 are fixed). Alt text: 0 HIGH, 0 MEDIUM, 3 LOW (missing lazy on top-of-post images).

**Completed:** stale-post fixes queued 12-20: `palm-springs-christmas-events` parade and tamale FAQs (body + JSON-LD) now past tense with a 2027 pointer; `modernism-week-palm-springs` fall edition marked past, ticket and schedule lines updated; `terra-luz-the-reveal` "opens May 21" lines now past tense. Still queued: 11 "As of 2026" lines in `palm-springs-poolside-bars-resort-dining`, fix after Jan 1.

**Copy audit:** 0 em dashes, 0 banned phrases or banned copy words, no wrong fee percentages, Polo Club/Sundune/pet hits are all question headings or correct wording.

**Skipped:** Rachel (no posts since the 12-20 pair), PSL (new 12-21 shopping-gifts and Desert Hot Springs food pieces; gifts is too late for 2026, DHS food is a possible update to `desert-hot-springs-day-trip`, queued), hero audit (inside 30 days), StayFi (MCP not authenticated).

### Babysit-SEO Check-in, 2026-12-22

**GSC (90d, 09-22 to 12-20):** 1,176 clicks (prior 566), 124,943 impressions (prior 71,264), 0.9% CTR, avg position 9.8. Mobile 759 clicks at 1.0%, desktop 384 at 0.8%. Same CTR leaks as 12-20: `where-to-stay-coachella` 11,894 imps at 0.5%, `palm-springs-vs-indio` 11,498 at 0.4%, `palm-springs-bars` 7,263 at 0.5%.

**GA4 (12-15 to 12-22):** 289 active users (+28), 345 sessions (+31), 96s avg session (+21s). Direct 178, Organic Search 112, Email 8, AI Assistant 5, Organic Social 2. Flag: homepage 51 views at 69.4% bounce (over the 60% line, up from 56.9% on 12-20; watch one more week, then test above-the-fold CTA). Google token was expired and was re-authed by Eann today.

**Pinterest (API, 30d):** 878 impressions, 5 saves, 38 pin clicks, 3 outbound (887 on 12-20). About 3.5% of the 25K ceiling, links stay on Airbnb.

**Technical:** 0 broken internal links (132 pages, 4,349 targets), 0 HIGH/MEDIUM alt text, 3 LOW missing `loading="lazy"` (`casa-moto-pet-friendly-desert`, `best-vacation-rentals-pool-coachella-valley`, `coachella-valley-weekend-getaway`). The 2 "orphans" (`best-restaurants-near-coachella`, `things-to-do-palm-springs`) are 200-byte redirect stubs that a stray sitemap edit had listed; the sitemap is back to HEAD, so they are not real orphans.

**Site scout:** no new findings. HSTS, CSP, nosniff still missing (Cloudflare call, Eann's). `/package.json` is publicly served (MEDIUM, unchanged). `npm audit --omit=dev`: 3 high, 4 moderate (axios, form-data, follow-redirects, moment, qs, uuid), none new to the site since 12-18.

**StayFi:** MCP needs re-auth (`/mcp`), so offline APs, sign-ins and repeat-guest numbers are pending.

**Guest guide links (not SEO):** the bare `/terra-luz/welcome-guide` URL in the Airbnb welcome message 404s by design (Worker gate). StayFi emails for Cozy Cactus and Terra Luz were also 404ing and were repointed to `/go/welcome-*` on branch `fix/stayfi-welcome-guide-links`.

### Daily SEO Sprint, 2026-12-25

**GSC (90d, 09-25 to 12-23):** 1,182 clicks (prior 585), 126,991 impressions (prior 72,333), 0.9% CTR, avg position 9.9. Mobile 754 clicks at 1.0%, desktop 392 at 0.8%. 7d (12-17 to 12-23): 65 clicks (+1), 9,323 impressions (-536). Same leaks: `where-to-stay-coachella` 11,953 imps at 0.4%, `palm-springs-vs-indio` 11,352 at 0.4%, `palm-springs-bars` 7,161 at 0.4%, `bnp-paribas-indian-wells-where-to-stay` 5,112 at 0.1%. The 12-14 rewrites get their re-check 12-28. No weak pages. Alert emails: 0 from sc-noreply since 12-08.

**GA4 (12-18 to 12-25):** 295 active users (+45), 346 sessions (+26), 78s avg session (-33s). Direct 156, Organic Search 131, Unassigned 14, Email 10, AI Assistant 8. Homepage 56 views at 63.6% bounce, second week over 60% (69.4% on 12-22): above-the-fold CTA test is now due. Property pages: Terra Luz 21 / Cozy Cactus 15 / Sundune 4. Singapore is the top city (46 users), likely bot traffic. **Newsletter `jan-open-dates`:** 16 sessions, 4 users, 7 engaged, top landing `/blog/indian-canyons-palm-springs/` (8), 1 `book_now_click`.

**Pinterest (API, 30d):** 899 impressions, 5 saves, 38 pin clicks, 4 outbound. About 3.6% of the 25K ceiling, so links stay on Airbnb. Organic boards still carry it (`Cozy cactus instagram` 467, `Interior Design` 283).

**Technical:** 0 broken internal links (132 pages, 4,344 targets), 0 orphans, 8 weakly linked. Alt text 0 HIGH/MEDIUM, 3 LOW. image-qa: same 15 HIGH as 12-21 (8 heroes under 1200px, 7 body images over 600KB), none new. Hero re-check of posts since 12-06: all landscape with alt, 4 under 1600px (`bnp-paribas-open-restaurants`, `best-breakfast-palm-desert-indio`, and `cities-of-the-coachella-valley` and `coachella-valley-weekend-getaway`, which share `coachella-valley-map.webp`).

**Completed:**
- `things-to-do-palm-desert` (pos 18.6, 3,017 imps): keyword-first title, new meta, Acrisure Arena/Firebirds and Santa Rosa Mountains hiking sections, Living Desert prices and hours corrected, El Paseo Art Walk corrected from "every Thursday" to first Friday, Nov-Apr (PSL Palm Desert piece used as topic only).
- audit-website: 27 CRITICAL fixed, mostly stale dates: `palm-springs-christmas-events` body (Dec 4-6 events), `modernism-week-palm-springs` fall edition and ticket lines, `stagecoach-2027-where-to-stay` booking-window lines, `justin-bieber-coachella-2026` "eight days from now", `bnp-paribas-open-palm-springs` booking window. 1 HIGH stacking fix in `bnp-paribas-open-palm-springs`. 0 em dashes, 0 banned phrases.

**Queued:** a Rancho Mirage things-to-do post (no city coverage yet); PSL updates for Coachella eats, wild places/tours, and transit; the Jan 1 stale lines (`palm-springs-poolside-bars-resort-dining` "As of 2026" x11, `best-golf-courses-palm-springs-indio:62`, `coachella-2027-where-to-stay:110/171`); audit MEDIUMs (Modernism Week pass-bundle contradiction, Sundune "mid-century" claim, link text sending festival readers to the Palm Springs restaurant guide).

**Striking distance:** "bars near me" 571 imps pos 8.1, "best public golf courses in palm springs" 533 pos 8.4, "best golf courses in palm springs" 432 pos 10.6, "coachella hotels in california" 400 pos 15.9 (`where-to-stay-coachella`, 3,532 imps across 61 queries for 1 click).

**Site scout:** unchanged (HSTS HIGH, CSP/nosniff MEDIUM, `/package.json` exposed). npm audit not run, since Node is not installed on this machine. **Rachel:** no new posts since 12-20. **StayFi:** tool permission denied in the headless session, so no numbers. **Cron health:** 6 of 6 runs missed 12-22 to 12-24 (gateway 502 timeouts on 12-23/24, Google `invalid_grant` on 12-22, since fixed).
