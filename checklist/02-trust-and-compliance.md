# 02: Trust and compliance

**Goal:** honest and compliant enough that affiliate programs approve the site, Google and AI tools
trust it, and readers believe it.

**Done when:** the disclosure, How we make money, privacy, terms and About pages are live, and every
page with an affiliate link shows the disclosure before the first link.

## P0: Affiliate disclosure (FTC)

The FTC's Endorsement Guides require a clear and conspicuous disclosure of any material connection,
such as earning a commission. A footer-only disclosure isn't enough.

- [x] **(Claude)** `DisclosureNote` component, shown above the first affiliate link on every page that
      has one. Draft wording: "We earn a commission if you buy through links on this page, at no extra
      cost to you." Add "It never changes what we recommend" only while that's true. Built 2026-11-29. Until Tire Rack approves the site the wording is "We may earn a commission...", because the links earn nothing yet. `site.affiliateApproved` switches it to "We earn...".
- [x] **(Claude)** A small "Affiliate link" label next to every shop button. Built. It reads "Goes to Tire Rack" until approval, then "Affiliate link".
- [x] **(Claude)** `/how-we-make-money`: which retailers we link to, that we earn a commission
      (described in plain words), how guides are researched, and what we don't do (no paid placements
      unless clearly labeled). Drafted 2026-11-29. It shows a draft notice and stays noindex until the owner signs it off.
- [ ] **(you)** Disclose in videos and Reddit posts too (08).

## P0: Privacy and terms

- [x] **(Claude)** Privacy policy covering GA4 analytics, cookies the affiliate networks and retailers
      set after someone clicks through, Cloudflare logs, email routing, no sale of personal data, and a
      contact email. ClearPath's privacy page (`../clearpath/src/pages/privacy/`) is a model for the
      structure; read it, don't edit it. Drafted 2026-11-29 without the ClearPath page, which isn't in this environment. It covers the ct_src source cookie, Cloudflare logs and retailer cookies; the GA4 section appears once a GA4 ID is set. Noindex until attorney review.
- [x] **(Claude)** Terms of use: general information, not professional advice; prices, availability and
      warranties are set by the retailer; links to third-party sites. Drafted 2026-11-29. Noindex until attorney review.
- [ ] **(you)** Attorney review of both pages.
- [ ] **(you)** Ask the attorney whether a cookie banner is needed for a US audience under current state
      privacy laws. If it is, **(Claude)** adds one with Google Consent Mode (07).

## P0: Honesty rules (every page, video and post)

- **No testing claims.** Never write "we tested", "our testing" or "lab results" unless the owner really
  did the test and has records.
- **Facts come from primary sources:** the tire manufacturer, NHTSA, the Tire Industry Association,
  state law, or the retailer's own published data, each linked in `sources:`.
- **No invented social proof:** no fake reviews, ratings, testimonials or reader counts. The FTC's 2024
  rule bans fake reviews.
- **No hard-coded prices and no "cheapest" or "lowest price" claims.** Prices change daily and
  name-brand tires follow MAP. Say "check today's price".
- **Made-up examples say they're made up** (ClearPath rule).
- **Safety first.** Tires are safety equipment:
  - Never suggest a lower load index or speed rating than the vehicle's door-jamb placard.
  - Always point readers to the placard and the owner's manual for size and pressure.
  - Say plainly when a professional should look at a tire: sidewall bulges, cuts, punctures near the
    shoulder or sidewall, or vibration.
  - Cite NHTSA for safety facts.
- **No shop-bashing.** Don't name or mock local shops. Explain what each upsell is and how to judge it.
- **Retailer names:** naming the partner factually is fine ("we link to Tire Rack"). Use logos only if
  the program supplies them and allows it.

## P1: About page and byline

- [x] **(you)** Decide the byline (README open questions). A real name with a short bio is much stronger
      for Google's E-E-A-T and for AI tools than "By <brand>".
- [ ] **(Claude)** About page: who runs the site, why it exists (your real story of buying tires online
      and skipping shop upsells), how guides are researched, and how to get in touch. Structure drafted 2026-11-29; it needs the owner's story and byline.
- [x] **(Claude)** An author box under each guide that links to About.

## P1: Business setup (you)

- [ ] Payout identity (your name or an LLC) and a W-9 for CJ and Awin.
- [ ] Payout method for each network (bank transfer or PayPal, depending on the network).
- [ ] A simple record of earnings for taxes.

## Decisions

- 2026-11-29: Disclosure appears near links, not only in the footer. No testing claims. No hard-coded
  prices.
- 2026-11-29: Shop links name the retailer honestly before approval. The disclosure says "may earn", and the
  button label says "Goes to Tire Rack". One flag, `site.affiliateApproved`, switches both once the program
  approves the site. Draft trust pages are listed in `site.draftPages`: they show a draft notice, carry
  noindex and stay out of the sitemap until signed off.
- 2026-11-29: The byline is the brand, "ClearTread", not a person (owner decision: no personal association).
  - Guide schema uses an Organization author.
  - The About page describes the site and its research standards instead of a personal story.
  - To make up for the missing named author, every guide leans on primary sources, visible update dates
    and the How we make money page.
  - The affiliate networks will still need the owner's legal identity and tax details privately; an LLC
    keeps the name off anything public (ask the accountant or attorney).
