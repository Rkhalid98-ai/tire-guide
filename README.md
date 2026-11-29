# Tire guide site (working name)

An affiliate site with honest guides on how to shop for tires online without overpaying or getting
upsold. Readers learn what they need, then shop by tire size at a partner retailer (Tire Rack first)
through affiliate links.

**Status (2026-11-29):** the site is built and passes its checks, but isn't deployed. Before launch it
still needs the brand name and domain, the Cloudflare Pages connection, the byline and About story,
attorney review of Privacy and Terms, and the launch guides. The first guide is a draft. See "Before
launch" below.

## Start here

The full plan is in [checklist/README.md](checklist/README.md), with one file per workstream. It follows
the same process used for ClearPathCars (`../clearpath`).

## Stack

- Astro 7 as a static site, with guides as MDX files in a content collection (`src/content/guides/`)
- Cloudflare Pages, deployed from this GitHub repo. Once it's connected, pushes to `main` publish.
- One Cloudflare Pages Function, `functions/go/[merchant].ts`, for retailer links with subIDs
- GA4, loaded only after the page finishes loading, on the production domain only
- Self-hosted Atkinson Hyperlegible Next and Mono fonts, Latin only (52 KB)

## How to run

Needs Node 22.23.4 or newer; `.nvmrc` pins Node 26, the current LTS, for Cloudflare.

```bash
npm install
```

```bash
npm run dev
```

The dev server (http://localhost:4321) shows draft guides. Production builds leave them out.

| Command | What it does |
| --- | --- |
| `npm run build` | Production build into `dist/` (drafts left out) |
| `SHOW_DRAFTS=true npm run build` | Build including drafts, for a preview deployment |
| `npm test` | Unit tests for the `/go/` redirect, subIDs and helpers |
| `npm run lint:guides` | Writing-rule checks on every guide (checklist 05): em dashes, banned words, paragraph length, question headings, Short answer length |
| `npm run test:site` | Site checks on `dist/`: links, `/go/` rules, disclosure order, guide fields, sitemap, robots.txt, 250 KB budget |
| `npm run screenshots -- http://localhost:4321` | Screenshots at 390, 768, 1280 and 1536px, plus overflow and shop-bar checks (needs Playwright) |
| `npm run verify` | Type check, unit tests, guide checks, production build and site checks: run before every push to `main` |

**Cloudflare Pages settings:**

- Build command: `npm run build`
- Output folder: `dist`
- `NODE_VERSION`: `26`
- The `functions/` folder is picked up automatically.
- Optionally set `SHOW_DRAFTS=true` on the preview environment only, so preview deployments include drafts.

### Where things live

| Path | What |
| --- | --- |
| `src/data/site.ts` | Name, domain, byline, contact email, `affiliateApproved`, and draft pages |
| `src/data/merchants.ts` | Retailer destinations (the `/go/` allowlist) and affiliate link settings |
| `src/data/tracking.ts` | GA4 ID and production hostnames |
| `src/content/guides/*.mdx` | One file per guide. The file name is the URL. `draft: true` until the owner has read it |
| `src/components/`, `src/layouts/` | The design system's components (see below) |
| `functions/go/[merchant].ts` | The redirect. Logic is in `src/lib/affiliate.ts` |
| `tests/` | Unit tests, site checks and the screenshot script |

### Writing a guide

1. Copy `src/content/guides/how-to-read-your-tire-size.mdx` and rename it to the guide's slug.
2. Fill in every frontmatter field. The build fails if one is missing or malformed.
3. Use these components in the text as needed:
   - `<ShopPanel placement="mid" />` at the decision point
   - one `<ShopLink>…</ShopLink>` in a sentence
   - `<SayBox>`, `<CodeCells>` and `<Checklist>`
   - plain Markdown tables, which stack on phones automatically
4. Leave `draft: true` until the owner has read it (checklist 05). Then set it to `false`.

### Before launch

These are all owner decisions; each is marked `TODO(owner)` in the code:

- **Domain:** set `site.url` in `src/data/site.ts`, plus the name, byline and contact email.
- **Analytics:** add the GA4 ID and production hostnames in `src/data/tracking.ts`.
- **Trust pages:** remove each page from `site.draftPages` once it's signed off (attorney review for Privacy and
  Terms).
- **Affiliate links:** after Tire Rack approval, fill in `merchants.tirerack.affiliate` (the CJ link template and
  subID limit) and the real deep links, then set `affiliateApproved: true`. The disclosure and button labels
  switch automatically.

## Design system

**Direction:** B "Placard", refined for comfortable reading and conversion. Chosen 2026-11-29 from three
directions. The reasoning and sources are in [design/research.md](design/research.md), and the reference
mockups are in `design/directions/recommended/`. Where this section and a skill disagree, this section
wins.

### Principles

1. **The placard is the identity.** The door-jamb tire placard is where every reader's size lives, so
   it's also the design's signature: a white panel with a dark ink header strip. Use it for the Short
   answer and for placard illustrations only.
2. **Simple and familiar beats novel.** Keep layouts close to what people expect from a guide site, and
   spend any boldness on the placard device.
3. **Green means "shop".** The accent green is used only on shop buttons, plus the highlighted size on a
   placard illustration, which is the same action. Every other link is link blue, and tags and ticks stay
   neutral.
4. **Shop buttons live in the reading column,** at decision points, and look like part of the guide.
   Never in a sidebar, never animated, never styled like a banner.
5. **Answer first, then scan by questions.** Short answer at the top, question-style H2s, short
   paragraphs.

### Color

| Token | Hex | Use |
| --- | --- | --- |
| `--page` | `#F6F7F5` | Page background (dark text on a light background) |
| `--surface` | `#FFFFFF` | Panels, tables, header |
| `--ink` | `#1D2B2F` | Text, placard strips, secondary buttons, ticks |
| `--slate` | `#4A5A5F` | Secondary text, meta, tag markers |
| `--line` | `#CDD5D4` | Borders, rules |
| `--tint` | `#EDF1F1` | "What to say at the shop" box |
| `--link` / `--link-strong` | `#22507A` / `#183A59` | Ordinary links and hover; also the focus ring |
| `--accent` / `--accent-strong` | `#1F6B47` / `#15502F` | Shop buttons only |

Every text pair passes WCAG AA; the lowest is 6.5:1 (white on the green button).

### Type

- **Atkinson Hyperlegible Next** for everything, self-hosted. It was designed so easily confused
  characters (0/O, 1/l/I, 5/S, 8/B) look different, which matters when readers copy tire codes.
- **Atkinson Hyperlegible Mono** only for literal codes, such as `P225/65R17 102H` or a DOT date code.
- **Body:** 18px on phones and 20px from 768px up, line height 1.65.
- **Line length:** up to 44rem, about 60–70 characters.
- **Headings:** weight 750. H1 `clamp(2.25rem, 1.6rem + 2.8vw, 3.5rem)`, H2
  `clamp(1.6rem, 1.35rem + 1vw, 2.1rem)`, H3 1.25rem. All use `text-wrap: balance`.
- **Placard strip labels** are the only uppercase text: 0.8rem, weight 800, letter-spacing 0.09em.
- **Font budget:** about 87 KB as served by Google Fonts. Self-host and subset to Latin to stay well
  inside the 250 KB first load.

### Spacing, shape and layout

- **Spacing:** a 4px base, with steps of 8, 12, 16, 20, 24, 28, 32, 40, 48 and 56.
- **Page gutter:** 16px on phones, 32px from 768px up.
- **Width:** 1120px maximum. Guides are one centered column, with no sidebars.
- **Radius:** 8px on panels, 6px on buttons and code cells.
- **Shadows:** only on buttons, as a 3px "pressable" edge.
- **Rule line:** the rib tread pattern (an inline SVG) sits under the header, and nowhere else.

### Components

| Component | Spec |
| --- | --- |
| `Placard` | White panel, 2px ink border, ink header strip with an uppercase label. Used for the Short answer and the example placard. |
| `QuickAnswer` | A `Placard` labeled "Short answer". Its text is 1.12em. |
| `DisclosureNote` | One plain sentence on a `--page` fill, right before the first shop button: "We earn a commission if you buy through links on this page, at no extra cost to you." It links to How we make money. |
| `ShopButton` | Green, at least 48px tall (52px and full width under 560px), and always followed by an "Affiliate link" label. It links through `/go/` with `rel="sponsored noopener"` and a `data-cta` placement label. |
| `ShopPanel` | White panel with a 1px line border and no header strip. A heading phrased as an instruction, an optional placard drawing, a `ShopButton`, and the "Who installs them?" line. |
| Contextual link | One in-prose shop link per guide, written as a sentence and followed by "(affiliate link)". |
| `StickyShopBar` | Phones only. Hidden until the reader scrolls past the first in-page shop button, using a throttled scroll check. Body padding is reserved for it, so it never shifts the layout. |
| `CodeCells` | The tire code split into bordered mono cells, each labeled in an ink strip. |
| `CompareTable` | An ink header row. Under 640px each row becomes a bordered block with the row name in an ink strip. |
| `SayBox` | "What to say at the shop": a `--tint` fill with a 6px ink left border. |
| `Checklist` | Real checkboxes with 28px boxes, ticked in ink. |
| `Toc`, `AuthorBox`, `Sources`, `RelatedGuides` | White or plain blocks, as in the mockup. |

### Behavior and accessibility

- **Keyboard and focus:** a skip link, and a visible 3px focus ring in link blue.
- **Touch targets:** at least 44px.
- **No motion,** apart from the button press. `prefers-reduced-motion` is respected.
- **No dark mode at launch.** Dark text on a light background reads better, per the research; it can be
  added later as an option.
