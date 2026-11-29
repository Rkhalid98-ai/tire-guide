# Design directions (checklist 04)

**Chosen 2026-11-29:** `recommended/`, which is B Placard refined for reading comfort and conversion.
The reasons are in `../research.md`, and the system is in the root README. A, B and C stay here for reference.

These are static mockups for choosing a design direction. They aren't site code. Once a direction is
approved, its system goes into the root README and gets rebuilt as Astro components.

Each direction has a homepage (`index.html`) and one guide page (`guide.html`) with the same sample
content, so only the design differs. Open the files in a browser, or see `screenshots/`.

- **Working name:** ClearTread, the first candidate in checklist 01. It hasn't been checked for
  availability or trademarks yet.
- **Byline:** "Author name" is a placeholder.
- **Affiliate links:** every shop button links to `/go/...`, has `rel="sponsored noopener"`, is labeled
  "Affiliate link", and comes after the disclosure.
- **The phone-only shop bar** shows only after the reader scrolls past the first in-page shop button,
  so the disclosure is always seen first (checklist 06 decision).
- **Screenshots:** `screenshots/` has full-page captures at 390px and 1280px wide, with the sticky bar
  hidden so it doesn't cover content.
- **Font downloads (Latin):** A 87 KB, B 87 KB, C 272 KB (C would need trimming).

## The brief (from checklist 04)

- Editorial and readable, like a well-made magazine guide.
- Calm neutral backgrounds, one confident accent color.
- Subtle tire details: a tread-pattern rule line, sidewall-style lettering for labels, and clean
  illustrations of tires and sidewalls.
- Not neon, racing stripes, garage grunge, or a cluttered tire-shop look.
- Body text 17–18px or larger, lines of about 65–75 characters, high contrast. Tables stack on phones.

## A. Sidewall

The tire's own lettering is the identity. The homepage puts the size code `P225/65R17 102H` in large
raised-looking letters on a dark "sidewall" band, and decodes it part by part. That band is the one bold
element; everything else is quiet.

| Role | Value |
| --- | --- |
| Paper | `#F1F1EE` |
| Rubber (text, sidewall band, footer) | `#1E1F22` |
| Graphite (secondary text) | `#565A60` |
| Rule | `#D2D2CC` |
| Accent: signal blue (buttons, links) | `#2B45C2` |
| Type | Archivo, one family, using its width axis: expanded for headings and sidewall labels, normal width for body text |
| Tread rule | A directional V-block tread |

## B. Placard

The door-jamb tire placard is the identity: the label every car already has, and the honest source of
truth this site keeps pointing to. The Short answer, the shop-by-size block and the checklists are set
as placard-style panels with a dark header strip. The tone is plain language, like a good public-service
guide.

| Role | Value |
| --- | --- |
| Page | `#F6F7F5` |
| Ink (text, placard strips) | `#1D2B2F` |
| Slate (secondary text) | `#4A5A5F` |
| Line | `#CDD5D4` |
| Accent: pass green (buttons, ticks) | `#1F6B47` |
| Type | Atkinson Hyperlegible Next, designed for legibility. Atkinson Hyperlegible Mono is used only for literal codes like the tire size |
| Tread rule | A straight rib tread |

## C. Margin notes

A reading-first magazine guide. A large serif headline, a standfirst that doubles as the Short answer,
and a margin column for definitions and sources, so the main text stays short. The homepage is a
contents page grouped by buyer stage. A line drawing of a tire with the size code set around its
sidewall is the one illustration.

| Role | Value |
| --- | --- |
| Paper | `#FCFCFB` |
| Ink | `#1F2328` |
| Muted | `#59606A` |
| Rule | `#E1E4E8` |
| Accent: oxblood (links, buttons, drawing) | `#7C2434` |
| Type | Newsreader, one family, with optical sizes for display and text |
| Tread rule | A fine zigzag sipe line |

## Checked against generic AI defaults (frontend-design skill)

- **A** risked a near-black page with one bright accent, and black with yellow reads as a tire-brand
  look. So the page stays light, charcoal appears only on the sidewall band and the footer, and the
  accent is blue.
- **B** risked the SaaS card kit (identical rounded cards with the same shadow). So the panels are
  placard-style, with ink borders and header strips, and appear only where a placard makes sense.
- **C** risked the cream-paper, serif and terracotta look, and dense newspaper columns. So the paper is a
  cool near-white, the accent is oxblood on cool grays, and there's one roomy column plus margin notes.
- **Numbered markers appear only on the five buyer stages**, which are a real sequence.
- **No testimonials, ratings or reader counts.** The ui-ux-pro-max design-system output suggested a
  testimonials section; the honesty rules in checklist 02 rule it out.
