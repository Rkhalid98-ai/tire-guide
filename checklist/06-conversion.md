# 06: Conversion

**Goal:** more readers click through to the retailer, ready to buy.

**Done when:** a two-week baseline click-through rate exists for every guide and placement, and at
least two improvements have been tested one at a time.

## What counts

- **Micro conversion:** `affiliate_click`, the GA4 event fired when someone clicks a `/go/` link (07).
- **Real conversion:** a sale the network reports, matched back by subID (07).
- **The ratios to watch:** click-through rate (affiliate clicks ÷ guide views) and earnings per click
  (commission ÷ affiliate clicks).

## P0: Built in at launch

- [x] **(Claude)** `ShopBySize` block: "Your size is on the driver's door jamb" (with a photo or
      diagram) → "Shop tires in your size". Three placements:
  - right after the Short answer, for readers who are already ready
  - mid-guide, at the natural decision point
  - at the end of the guide
- [x] **(Claude)** A mobile-only sticky "Shop by size" bar on guides.
- [x] **(Claude)** A `data-cta` label on every shop button (header, short-answer, mid, end, sticky,
      links page), sent to GA4 as `placement`. Same pattern as ClearPath.
- [x] **(Claude)** Answer the biggest objection next to every button: "Who installs them?" One line,
      plus a link to the installation guide. The installation guide link appears automatically once that guide is published.
- [x] Honest button wording: "Shop tires in your size", "See installers near you". Never "Get the
      lowest price".

## P1: After two weeks of baseline data

- [ ] Test one change at a time:
  - button wording
  - `ShopBySize` with a placard photo vs. a plain button
  - the button right after the Short answer, on vs. off
- [ ] Guides with many views but few clicks: the reader may not be ready to buy yet. Make the next step
      the next guide in the journey instead of the shop button.
- [ ] Guides with plenty of clicks but no sales: check where the deep link lands and whether it matches
      what the guide promised.

## P2

- Email capture for readers who aren't ready to buy (04, P2).
- Seasonal notes (for example winter tire timing), only with sourced claims.

## Decisions

- 2026-11-29: The mobile sticky "Shop by size" bar stays hidden until the reader scrolls past the first
  in-page shop button. Otherwise it shows on the first screen, before the reader reaches the disclosure
  (02). It uses a throttled scroll check rather than an IntersectionObserver, because a fast scroll can
  skip past the button without the observer firing. Found while building the design mockups.
