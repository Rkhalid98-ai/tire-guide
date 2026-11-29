# Tire guide site (working name)

An affiliate site with honest guides on how to shop for tires online without overpaying or getting
upsold. Readers learn what they need, then shop by tire size at a partner retailer (Tire Rack first)
through affiliate links.

**Status (2026-11-29):** plan and design system done. The site isn't built yet, and the brand name and
domain aren't chosen.

## Start here

The full plan is in [checklist/README.md](checklist/README.md), with one file per workstream. It follows
the same process used for ClearPathCars (`../clearpath`).

## Stack (planned)

- Astro (latest stable) as a static site, with Markdown guides in content collections
- Cloudflare Pages, deployed from a private GitHub repo; pushes to `main` publish
- One Cloudflare Pages Function at `/go/` for affiliate links with subIDs
- GA4, loaded only after the page finishes loading, on the production domain only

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
