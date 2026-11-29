# 05: Guides and content

**Goal:** the most useful, honest tire-shopping guides online, each ending with a clear next step.

**Done when:** 10 launch guides are live, 2–4 new guides publish each month, and every guide is
re-checked every six months.

## Strategy

- **Guides teach how to shop for tires, not which tire fits a specific car** (owner decision). This also
  keeps the site away from "best tires for X" review pages, where Google's reviews system favors
  hands-on testing the site doesn't have.
- **Organized by buyer stage:** 1) Do I need tires? 2) Pick the right tire. 3) Buy and install.
  4) Avoid upsells. 5) Make them last.
- **One guide, one question people actually ask.** The title states the question, and the Short answer
  box answers it.
- **Finding the questions (Claude + you):** Google Keyword Planner (US), Search Console once the site is
  live, r/tires threads, Google's "People also ask" boxes, and the follow-up questions AI assistants
  suggest. Record each guide's target question in its frontmatter (`targetQuery`).

## P0: The 10 launch guides

| # | Guide (working title) | What it answers | Stage | Shop button goes to |
| --- | --- | --- | --- | --- |
| 1 | How to buy tires online without overpaying (start here) | The whole process: size → type → price → installer → install day | All | Size search |
| 2 | How to read your tire size | The sidewall code (for example P225/65R17 102H) and where to find your size (door placard) | Pick | Size search |
| 3 | When do you need new tires? | Tread depth, tread wear bars, the penny test, the legal minimum (2/32" in most states; source it), age, damage | Need | Size search |
| 4 | How old are your tires? Reading the DOT date code | The four-digit week-and-year code; age guidance (cite the manufacturer or NHTSA) | Need | Size search |
| 5 | Tire shop upsells: what's worth paying for | Nitrogen, road hazard plans, alignment, balancing, valve stems, TPMS service kits, disposal fees | Upsells | Size search |
| 6 | Is it cheaper to buy tires online? | Every part of the out-the-door price, with a labeled made-up example | Buy | Size search |
| 7 | How installation works when you buy tires online | Shipping to an installer, mobile installation, what to bring, what to ask | Buy | Installer info |
| 8 | All-season vs. all-weather vs. winter vs. summer tires | What each is for, and what the three-peak mountain snowflake symbol means | Pick | Category page |
| 9 | Load index and speed rating explained | What the numbers mean, and why you never go below the placard | Pick | Size search |
| 10 | Do you need to replace all four tires? | All-wheel-drive tread matching (cite the owner's manual), where a new pair goes (cite industry guidance) | Need | Size search |

## P1: Next guides

- UTQG ratings (treadwear, traction, temperature) and their limits (NHTSA)
- Budget vs. premium tires: where saving money makes sense
- Tire warranties: treadwear mileage warranties, road hazard plans, how claims work
- Run-flat tires: what to know before replacing them
- EV tires: why EVs use specific tires and can wear them faster (cite)
- LT vs. P-metric tires for trucks and SUVs
- Tire pressure: the right PSI is on the door, not the sidewall
- How to check for tire recalls (NHTSA)
- How often to rotate tires
- Is buying used tires safe?
- When tires go on sale, and how manufacturer rebates work (no specific dates unless sourced)
- Do you need an alignment with new tires?
- TPMS sensors: what happens when you change tires
- Road noise and ride comfort: what affects them

## Writing rules (adapted from ClearPath's 03)

- **One reader, one situation.** Write the job first in the frontmatter `job` ("When …, I want to …, so
  I can …") and cut anything that doesn't serve it.
- **Plain, calm and practical.** Second person, sentence-case headings, paragraphs of four sentences or
  fewer. No em dashes, no lists of bold labels, no opening with a question or a generalization, and none
  of: just, delve, leverage, seamless, hassle-free, navigate, game-changer, ultimate.
- **Every number links to a primary source** no more than five years old (NHTSA, the manufacturer, the
  Tire Industry Association, state law, or the retailer's published data), and appears in `sources:`.
  Made-up examples say they're made up.
- **Honesty and safety rules from 02 apply in full:** no testing claims, no hard-coded prices, never
  below the placard's load index or speed rating.
- **Don't name or rate other retailers or local shops.** Name the partner only as the place the button
  goes.
- **Answer first.** Fill in `answer` (2–3 sentences answering the title, using only facts the guide
  itself states) and `nextStep` (the line beside the shop button, matched to the guide).
- **Question-style H2s** that match how people ask ("How much does tire installation cost?"). This helps
  Google and AI tools match sections to questions (09).
- Add a **"What to say at the shop"** box wherever it fits.
- **First-hand detail beats general advice.** Where you've done it yourself (ordered online, booked an
  installer, turned down an upsell), say so and use real photos.
- **Length:** as long as the question needs, usually 900–1,800 words. No filler.
- **Tables:** the first column names the row, so they stack cleanly on phones.
- If the seo-content-writer skill is installed here, use it for its research and editing steps, but
  these rules take priority (ClearPath lesson: its B2B defaults didn't fit).

## Frontmatter schema (Claude builds it in `src/content.config.ts`)

`title`, `description`, `answer`, `nextStep`, `job`, `stage`, `targetQuery`, `cta` (a destination key
from `merchants.ts`), `sources` (label, url, accessed date), `published`, `updated`, `author`, `draft`.

## P1: Calendar and upkeep

- [ ] 2–4 new guides a month. Each new guide also becomes 2–3 short videos and a few Reddit answers (08).
- [ ] **(you)** Read every guide before it's published (pushing to `main` publishes it).
- [ ] **(Claude)** Every six months: re-check each guide's sources, update `updated`, and fix anything
      stale.

## Decisions

- 2026-11-29: No make-and-model pages. Guides live at `/guides/` unless the owner prefers `/blog/`.
- 2026-11-29: Guides are MDX, so they can use the shop panel, the "What to say at the shop" box, code cells
  and checklists. Plain Markdown tables stack on phones automatically.
  - The first guide, "How to read your tire size", is in as `draft: true`. It needs a manufacturer
    load-index chart as the source for 1,874 lb and 130 mph, and the owner's read-through.
  - The header's "Start here" link points to the homepage steps until the cornerstone guide exists.
- 2026-11-29 (owner): Guides stay at `/guides/`. No first-hand photos or receipts, so guides use primary
  sources only and make no first-hand claims. Claude drafts the other nine launch guides as `draft: true`
  for the owner's read-through.
- 2026-11-29: Claude drafted the other nine launch guides as `draft: true`, so all 10 are in
  `src/content/guides/`.
  - Every number links inline to a primary source and is listed under Sources. The sources are NHTSA, the
    eCFR, USTMA, the Tire Industry Association, tire makers and California's CDTFA.
  - The writing rules are now enforced by `npm run lint:guides`, which is part of `npm run verify`: no em
    dashes, no banned words, paragraphs of four sentences or fewer, question H2s, a 2-3 sentence Short
    answer and one in-text shop link.
  - Claims dropped for lack of a current primary source:
    - which states set tread minimums other than 2/32;
    - shipping thresholds;
    - lower speed ratings on winter tires, which conflicts with the never-below-placard rule.
  - Guides run about 450-900 words of prose plus tables, shorter than the 900-1,800 target. They answer
    their questions without filler; expand them after the owner's review if search data shows a need.
  - Before publishing any guide, the owner reads it and sets `draft: false`. The production site check
    fails if a published guide links to one that's still a draft.
- 2026-11-29 (owner): All 10 launch guides read and approved; set to `draft: false`. They go live when
  Cloudflare Pages is connected (01). Each guide has an `order` field (its number in the table above), so
  each stage lists guides in reading order.

