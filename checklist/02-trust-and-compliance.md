# 02: Trust and compliance

**Goal:** honest and compliant enough that affiliate programs approve the site, Google and AI tools
trust it, and readers believe it.

**Done when:** the disclosure, How we make money, privacy, terms and About pages are live, and every
page with an affiliate link shows the disclosure before the first link.

## P0: Affiliate disclosure (FTC)

The FTC's Endorsement Guides require a clear and conspicuous disclosure of any material connection,
such as earning a commission. A footer-only disclosure isn't enough.

- [ ] **(Claude)** `DisclosureNote` component, shown above the first affiliate link on every page that
      has one. Draft wording: "We earn a commission if you buy through links on this page, at no extra
      cost to you." Add "It never changes what we recommend" only while that's true.
- [ ] **(Claude)** A small "Affiliate link" label next to every shop button.
- [ ] **(Claude)** `/how-we-make-money`: which retailers we link to, that we earn a commission
      (described in plain words), how guides are researched, and what we don't do (no paid placements
      unless clearly labeled).
- [ ] **(you)** Disclose in videos and Reddit posts too (08).

## P0: Privacy and terms

- [ ] **(Claude)** Privacy policy covering GA4 analytics, cookies the affiliate networks and retailers
      set after someone clicks through, Cloudflare logs, email routing, no sale of personal data, and a
      contact email. ClearPath's privacy page (`../clearpath/src/pages/privacy/`) is a model for the
      structure; read it, don't edit it.
- [ ] **(Claude)** Terms of use: general information, not professional advice; prices, availability and
      warranties are set by the retailer; links to third-party sites.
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

- [ ] **(you)** Decide the byline (README open questions). A real name with a short bio is much stronger
      for Google's E-E-A-T and for AI tools than "By <brand>".
- [ ] **(Claude)** About page: who runs the site, why it exists (your real story of buying tires online
      and skipping shop upsells), how guides are researched, and how to get in touch.
- [ ] **(Claude)** An author box under each guide that links to About.

## P1: Business setup (you)

- [ ] Payout identity (your name or an LLC) and a W-9 for CJ and Awin.
- [ ] Payout method for each network (bank transfer or PayPal, depending on the network).
- [ ] A simple record of earnings for taxes.

## Decisions

- 2026-11-29: Disclosure appears near links, not only in the footer. No testing claims. No hard-coded
  prices.
