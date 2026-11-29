# 04: Design and site

**Goal:** a modern, calm, trustworthy guide site that loads fast and makes the next step obvious.

**Done when:** a design direction is approved, the pages and components below are built, and the site
checks pass.

## P0: Design direction first (Claude, with your approval)

ClearPath's first look (bold highway signs) was rejected as dated, and the site was rebuilt. This time,
approve a direction from screenshots before any page is built.

- [x] **(Claude)** Use the ui-ux-pro-max and frontend-design skills to make 2–3 directions, each shown as
      the homepage and one guide page at phone and desktop width. Done 2026-11-29: three directions in
      `design/directions/` (A Sidewall, B Placard, C Margin notes), with full-page screenshots and a
      review page shared with the owner.
- The brief:
  - Editorial and readable, like a well-made magazine guide.
  - Calm neutral backgrounds with one confident accent color.
  - Subtle tire details: a tread-pattern rule line, sidewall-style lettering for labels, clean photos or
    simple illustrations of tires and sidewalls.
  - **Not:** neon, racing stripes, garage grunge, or a cluttered tire-shop look.
- Reading comfort: body text 17–18px or larger, lines of about 65–75 characters, high contrast. Tables
  stack into labeled blocks on phones (ClearPath pattern).
- [x] **(you)** Pick a direction. On 2026-11-29 the owner asked Claude to choose from research, optimizing
      for comfortable reading and clicks through to the retailer: B Placard, refined. See
      `design/research.md`.
- [x] **(Claude)** Write the approved design system into the root README (colors, type, spacing,
      components), as ClearPath does. Done 2026-11-29.

## P0: Pages

| Page | URL | Purpose |
| --- | --- | --- |
| Home | `/` | The promise ("Buy tires online without the upsell"), a start-here path, a shop-by-size block, the newest guides, a link to How we make money |
| Start here | the cornerstone guide | The whole process on one page, linking to every guide |
| Guides index | `/guides/` | All guides grouped by stage: Do I need tires? → Pick the right tire → Buy and install → Avoid upsells → Make them last |
| Guide | `/guides/<slug>/` | Layout below |
| How we make money | `/how-we-make-money` | The disclosure page (02) |
| About | `/about` | 02 |
| Links | `/links` | Landing page for social bios: 3–5 buttons to top guides plus shop by size. UTM-tagged, `noindex` |
| Privacy, Terms | `/privacy`, `/terms` | 02 |
| 404 | — | Popular guides and a way home |

## P0: Guide layout (built from ClearPath's blog post layout)

1. Title (H1), "Updated <date>", author, reading time.
2. **Short answer** box: 2–3 sentences from the frontmatter `answer` (ClearPath's `QuickAnswer`
   pattern). This is also the text AI tools are most likely to quote (09).
3. Disclosure note (02), above the first affiliate link.
4. Table of contents for long guides.
5. The body: checklists, tables, and "What to say at the shop" boxes.
6. A shop-by-size block (06) at the natural decision point mid-guide, and again at the end.
7. Sources list (frontmatter `sources`), author box, related guides.
8. Schema: `Article` with author and `dateModified`, plus `BreadcrumbList`. Use `FAQPage` only where a
   guide has a real FAQ. Since 2023 Google shows FAQ rich results only for a few authoritative sites,
   but the markup still helps machines read the page.

## P0: Components

- `QuickAnswer`: the Short answer box.
- `DisclosureNote`: the commission disclosure (02).
- `ShopBySize`: a photo or diagram of the door-jamb placard, "Find your size here", and a button to the
  retailer's size search through `/go/`.
- `SidewallDiagram`: an SVG of a labeled sidewall code (for example P225/65R17 102H), reused across
  guides.
- `Checklist`: tick-style lists ("Before you buy", "At the installer").
- `CompareTable`: tables that stack on phones.
- `CostBreakdown`: a static out-the-door cost table, always with a "made-up example" label.
- `Callout`: "What to say at the shop".
- `AuthorBox`, `Sources`, `RelatedGuides`.
- `StickyShopBar`: a mobile-only "Shop by size" bar on guides. ClearPath lesson: the sticky header
  already covers tablet and desktop, and a tablet bar there was removed.

## P0: The `/go/` affiliate link redirect (Claude)

- A Cloudflare Pages Function, `functions/go/[merchant].ts`. It takes `?to=<destination key>&p=<placement>`,
  builds the retailer's deep link with the subID (07), and returns a 302 redirect.
- Why: one place to change links when a program changes, consistent subIDs, and clean links in the copy.
- Destinations are an allowlist from `src/data/merchants.ts`, so `/go/` can't be used as an open
  redirect.
- Every `/go/` link in the HTML carries `rel="sponsored noopener"`. Add `noindex` handling so `/go/` URLs
  never show in search.
- **Check the program terms allow redirects** (03). If they don't, build the affiliate links straight
  into the HTML at build time instead.

## P1: Site checks (Claude), modeled on ClearPath's `tests/e2e/`

- Every page builds, with no broken internal links.
- Every `/go/` link is allowlisted, has `rel="sponsored"`, and comes after a disclosure on its page.
- Every guide has `answer`, `updated`, a `description`, a unique title, and at least one source.
- `robots.txt` allows the bots listed in 09, and the sitemap lists every guide.
- Performance budget: first load around 250 KB or less, and no layout shift from the sticky bar.
- Screenshots at 390×844, 768×1024, 1280×800 and 1536×960. ClearPath's `tests/e2e/screenshots.py` is the
  model.

## P2

- Out-the-door cost calculator: the reader types the shop's quote, the online price and an install fee,
  and sees the difference. Plain arithmetic on numbers the reader enters, with no data feeds, so there
  are few edge cases.
- Static site search (Pagefind).
- Email capture (one "Before you buy tires" checklist), only if videos show demand.

## Decisions

- **2026-11-29:** Design skills are checked into the repo at `.claude/skills/`, so every session (cloud
  or local) has them with no install step: `ui-ux-pro-max` (design data), `frontend-design`
  (direction), and `web-design-guidelines` (review). Sources, pinned commits and licences are in
  `.claude/skills/README.md`. Skipped:
  - **Impeccable:** it overlaps with frontend-design, downloads a prebuilt program on first run, and
    can add a hook that runs after every UI edit.
  - **Taste:** its built-in hook runs Node at the end of every turn, and its house rules (no image
    captions, one section per screen, entrance animation on every page) suit landing pages, not long
    guides.

  Where a skill conflicts with the honesty rules (02) or this brief, the project rules win.
- **2026-11-29:** Three design directions were built as static mockups in `design/directions/`, with the
  same sample content in each. Waiting on the owner's pick.
  - Every pair of text and background colors passes WCAG AA (lowest 5.7:1).
  - Font downloads (Latin) as mocked up: A 87 KB, B 87 KB, C 272 KB. C would need its italics dropped and
    subsetting to fit the 250 KB first-load budget.
- **2026-11-29:** Direction chosen: **B Placard, refined** (`design/directions/recommended/`). The owner
  delegated the choice and asked to optimize for comfortable reading and clicks to Tire Rack. Reasons, from
  `design/research.md`:
  - Typeface style barely affects reading speed; size, spacing, contrast and a familiar layout do.
  - Simple, prototypical layouts win first impressions and trust.
  - Atkinson Hyperlegible keeps tire codes unambiguous.
  - The placard device is the conversion step itself (find your size, then shop by size).

  Refinements over B:
  - 20px body text on desktop, line height 1.65.
  - Green reserved for shop buttons; links in blue.
  - Shop panels without banner-like header strips.
  - One contextual in-prose shop link per guide.
  - Full-width shop buttons on phones.
- 2026-11-29: Site built to the README design system.
  - Pages: Home, Guides, guide pages, How we make money, About, Links, Privacy, Terms and 404.
  - `/go/` links have the form `/go/tirerack?to=<destination>&g=<guide>&p=<placement>`. Unknown merchants or
    destinations go to `/guides/`, so it is never an open redirect.
  - Site checks are `tests/check-site.mjs` (after a build) and `tests/screenshots.mjs` (390, 768, 1280 and
    1536px). The checker was tested by planting a missing rel, a link before the disclosure and a broken
    link; it caught all three.
  - First load is 47–65 KB per page, against the 250 KB budget.
