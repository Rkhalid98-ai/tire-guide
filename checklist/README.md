# Tire guide site: plan and checklists

Start here. This folder is the working plan for the tire guide site: what the site is for, what's
decided, and what comes next. Each numbered file is one workstream with its own checklist, so a new
chat session can open one file and work through it. It follows the same process used to build
ClearPathCars (`../clearpath/checklist/`), with the lessons from that build written in.

Last updated: 2026-11-29 (design direction chosen and design system written; site not built yet)

## How to use this in a new session

1. Ask Claude to read `checklist/README.md` and the workstream file you want to tackle.
2. Work the unchecked items in priority order: **P0** (needed now), **P1** (next), **P2** (later).
3. Tick boxes (`- [x]`) as items ship, and write any new decision under that file's "Decisions" heading
   with the date.

Tags on items: **(you)** needs your accounts, money, or a business decision. **(Claude)** can be done
in a coding session.

## The business in one paragraph

The site teaches people how to shop for tires online without overpaying or getting upsold at the tire
shop, then sends them to a partner retailer (Tire Rack first) through affiliate links. The retailer
handles fitment, shipping, returns and its installer network. The site earns a commission on each sale
it refers (Tire Rack advertises 6%). Traffic comes from short-form video, Reddit, search engines, AI
assistants, and small capped ad tests on general tire-shopping searches. Every guide exists to answer a
real question honestly and then make the next step (shopping by tire size at the partner) obvious.

## Why this model: lessons from ClearPathCars

- ClearPath proved the owner can get high-intent visitors cheaply: 2–3 seller leads a day at $25 a day,
  about $10 a lead. But income depended on partner dealers following up, and they often didn't.
  Affiliate programs pay automatically for every tracked sale and show it in a dashboard, so nobody else
  has to close the deal.
- The blog guides were the pages that got affordable ad clicks. "Sell my car" searches cost $12–15 a
  click in Atlanta; question-style searches that landed on guides cost $2–6. So this site is
  guide-first from day one.
- Tracking has to be verified on the live site, not assumed. ClearPath's Google Ads showed 0
  conversions while GA4 showed 6, largely because the owner's ad blocker hid test events.
- The first ClearPath design (bold highway signs) was rejected as dated. Approve a design direction
  from screenshots before building pages.
- Writing the plan as workstream checklists let each chat session pick up one piece cleanly. Same here.

## Decisions already made (2026-11-29)

- **Affiliate, not reseller.** No inventory, no fitment liability, no shipping or returns. Name-brand
  tires carry minimum advertised prices (MAP), so a reseller can't undercut the big sites anyway.
  Revisit reselling (a wholesale account or a store brand) only after the site moves real volume (03,
  P2).
- **Tire Rack is the primary program** (6% advertised, about a 60-day cookie reported by directories,
  clear paid-search rules). **SimpleTire is the backup.** Priority Tire's 7-day window is too short for
  paid traffic.
- **Guides teach how to shop for tires in general.** No make-and-model pages and no make-and-model ads
  for now.
- **No "we tested" claims**, no invented reviews, ratings, prices or numbers. Made-up examples say
  they're made up.
- **Commission disclosed near every affiliate link**, not only in the footer.
- **Ads never bid on retailer names and never link straight to a retailer.** They land on our guides.
- **Same stack as ClearPath:** Astro on Cloudflare Pages, deployed from a private GitHub repo.
- **Readable by AI search crawlers** from day one (09).

## The ClearPath playbook, step by step

| Step | What we did for ClearPathCars | What we'll do here | Workstream |
| --- | --- | --- | --- |
| 1. Plan first | `checklist/` README plus six workstreams | This folder, nine workstreams | — |
| 2. Design direction | v1 rejected as dated, v2 "Clear" approved, ui-ux-pro-max and frontend-design skills | Show 2–3 directions as screenshots, approve one, then build | 04 |
| 3. Build | Astro site, Pages Function sending leads to Discord | Astro static site; one small Pages Function for `/go/` affiliate links | 01, 04 |
| 4. Launch | `pages.dev` preview, then a DNS move from Squarespace | Same, but buy the domain at Cloudflare Registrar so there's no DNS move | 01 |
| 5. Trust pages | Privacy policy drafted, attorney review | Affiliate disclosure, How we make money, privacy, terms, About | 02 |
| 6. Guides | Five sourced posts with a Short answer box and a form at the end | Ten launch guides with a Short answer box and a shop-by-size step | 05 |
| 7. Conversion | Form steps, sticky CTA, `data-cta` labels | Shop-by-size blocks, CTA placements, `data-cta` labels | 06 |
| 8. Tags | gtag, GA4, Ads conversion, Tag Assistant check | GA4 `affiliate_click`, subIDs on every link, network sales as the real conversion | 07 |
| 9. Paid test | $25/day capped at $750, negatives, stop rules | Smaller capped test on general tire-shopping searches, after approval | 08 |
| 10. Weekly review | Search terms, leads, dealer outcomes | Search terms, earnings per click, network sales by source | 07, 08 |

New this time: short-form video, Reddit, and AI-assistant visibility (08, 09).

## Workstreams

| File | Goal | When |
| --- | --- | --- |
| [01-brand-and-launch.md](01-brand-and-launch.md) | Name, domain, repo, scaffold, live preview | P0, first |
| [02-trust-and-compliance.md](02-trust-and-compliance.md) | Disclosure, privacy, terms, honesty rules | P0, before applying to programs |
| [03-affiliate-programs.md](03-affiliate-programs.md) | Get approved, read the real terms, set up links | P0, once 10 guides are live |
| [04-design-and-site.md](04-design-and-site.md) | Design direction, layouts, components, site checks | P0 |
| [05-guides-and-content.md](05-guides-and-content.md) | Launch guides, writing rules, calendar | P0–P1 |
| [06-conversion.md](06-conversion.md) | Turn readers into affiliate clicks | P1, needs traffic |
| [07-tracking.md](07-tracking.md) | Clicks, sales and earnings per click by source | P0 at launch |
| [08-traffic.md](08-traffic.md) | Video, Reddit, boosts, Google Ads test | P1 |
| [09-ai-and-search-visibility.md](09-ai-and-search-visibility.md) | Be found and cited by Google, Bing, ChatGPT, Claude, Perplexity | P0 setup, then ongoing |

Suggested order: **01** → **04** (design) → **02** → **05** (first 10 guides) → **07** → **09** setup →
**03** (apply) → **08** (video and Reddit from week 2–3; paid only after approval) → **06**.

## Rough timeline (a guess, not a promise)

- **Week 1:** name, domain, repo, design directions, scaffold.
- **Week 2:** trust pages and the first 5 guides; deploy to preview, then the domain.
- **Week 3:** guides 6–10; apply to Tire Rack and SimpleTire; start video and Reddit.
- **Weeks 4–6:** approval (timing is up to the programs), affiliate links live, tracking verified,
  then the first paid test.

## Numbers to watch

| Stage | Metric | Source |
| --- | --- | --- |
| Video → site | Views, link clicks, visits by video | TikTok/Instagram/YouTube analytics, GA4 (UTM) |
| Search → site | Impressions, clicks, average position | Search Console, Bing Webmaster Tools |
| AI assistants → site | Visits from chatgpt.com, perplexity.ai, claude.ai, Copilot, Gemini | GA4 referrals (09) |
| Visit → affiliate click | Click-through rate per guide and per CTA placement | GA4 `affiliate_click` (07) |
| Affiliate click → sale | Conversion rate, order value, commission | CJ / Awin reports by subID (07) |
| Whole funnel | Earnings per click (EPC) and earnings per visit | Commissions ÷ clicks, ÷ visits |
| Paid traffic | Cost per visit vs. earnings per visit | Google Ads or TikTok, plus the network |

**The rule for paid traffic:** an ad is profitable only when earnings per visit are higher than cost
per visit. Collect two weeks of baseline data before setting targets.

## Ground rules for any change

- **Design:** modern, calm and editorial, not bold or dated. Use the ui-ux-pro-max and frontend-design
  skills, and review screenshots at phone, tablet, laptop and desktop sizes. The approved design system
  goes in the root README (04).
- **Speed:** keep the first load under about 250 KB. Analytics tags load only after the page finishes
  loading (same as ClearPath).
- **Affiliate links:** every one goes through `/go/` (04), carries a subID (07), has
  `rel="sponsored noopener"`, and appears after a disclosure on the page (02).
- **No hard-coded prices.** Prices change daily. Link to today's price instead.
- **Copy:** plain, honest, sentence case, no invented numbers, no "we tested", never "cheapest",
  "lowest price" or "guaranteed".
- **Testing:** run the site checks (04) before every deploy.
- **This repo only.** Never change files in `../clearpath` from a session here.

## Open questions for the owner

- Brand name and domain (01 has candidates).
- Byline: your name with a short "I buy my own tires online" bio is the strongest trust signal for
  Google and AI tools. OK to use it?
- Will you share real photos and receipts from your own tire purchases (personal details removed)?
  First-hand proof makes guides much stronger.
- Payout identity for the affiliate networks: your name or an LLC, plus tax forms.
- Paid test budget (08 proposes $10 a day, capped at $300).
- Allow AI training crawlers too, or only the search crawlers (09)?
- Guides at `/guides/` or `/blog/`? (ClearPath used `/blog/` because that was your word.)
