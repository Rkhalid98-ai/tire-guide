# 03: Affiliate programs

**Goal:** approved by the primary program, with its real terms read and links working with subIDs.

**Done when:** Tire Rack has approved the site, its terms are recorded below, and a test click from the
live site shows up in the CJ report with its subID.

## What we know so far (2026-11-29)

This comes from search results and directories, **not the full terms**. Claude's fetch couldn't open
`tirerack.com/affiliate-policies` (it served an error page) or `simpletire.com/affiliates` (403
Forbidden). Read both in a browser and paste them into a session, or read the terms in each network's
dashboard after joining.

| Program | Network | Commission (advertised) | Cookie | Paid search rules found | Role |
| --- | --- | --- | --- | --- | --- |
| Tire Rack | CJ | 6% | About 60 days (directory listing) | No bidding on Tire Rack trademark terms, including variations and misspellings. No direct linking from search ads: ads must land on your page first. An exclusive "Trademark Plus" program exists. Breaking the rules means commission reversal and removal | Primary |
| SimpleTire | Awin | 5–6% | 30 days (Awin listing) | Not found; visible only after logging in. One unrelated network's listing bans paid search, which is a warning sign | Backup |
| Discount Tire | CJ | About 4% (directory) | 30 days (directory) | Not found | Maybe later |
| Priority Tire | Awin | Up to 7% | 7 days | Brand-term paid search suspended since June 1, 2023 | Not for paid traffic |

## P0: Before applying

- [ ] The site is live on its own domain (01).
- [ ] At least 8–10 real guides are published (05), plus About, privacy, terms and the disclosure (02).
      2026-11-29: all 10 guides are approved and ready, and go live with the site. About, How we make money,
      Privacy and Terms are still drafts.
      Programs review the site, and a near-empty one often gets rejected.
- [ ] A domain email address works (01).

## P0: Apply (you)

- [ ] Create a CJ publisher account (cj.com). Describe the site honestly as tire-buying guides. List the
      traffic sources you plan to use: organic search, social video, Reddit, and paid search on
      non-brand terms. Fill in the tax form.
- [ ] Apply to Tire Rack inside CJ.
- [ ] Create an Awin publisher account (awin.com/us). Awin may ask for a small refundable deposit when
      you sign up. Apply to SimpleTire.
- [ ] Record each approval date under Decisions.

## P0: After approval

- [ ] **(you + Claude)** Read the full program terms in the dashboard and fill in this table:

  | Rule | Tire Rack | SimpleTire |
  | --- | --- | --- |
  | Bidding on the brand name | | |
  | Brand name in ad copy or display URL | | |
  | Brand as a negative keyword required? | | |
  | Direct linking from ads | | |
  | Paid social ads | | |
  | Coupon and deal claims | | |
  | Redirects / link cloaking allowed? | | |
  | Cookie length | | |
  | Commission by category | | |
  | Payout threshold and schedule | | |
  | Reversal window for returns | | |

- [ ] **(Claude)** Get the deep-link format: to the tire search by size, to tire categories
      (all-season, winter and so on) and to installer information. Confirm the subID parameter: CJ
      usually uses `sid` and Awin uses `clickref`; check in each dashboard, along with any length or
      character limit.
- [ ] **(Claude)** Put each merchant's settings in `src/data/merchants.ts`: base deep link, subID
      parameter name and limit, allowed destinations, disclosure label.
- [ ] **(you + Claude)** Test: click a link on the live site, then check that the click appears in the
      network report with its subID. Reports can lag from a few hours to a day.
- [ ] If the terms allow paid search on non-brand terms, tick that item in 08 "Before spending
      anything".

## P1: Link strategy

- One retailer per button. Fewer choices get more clicks. SimpleTire is a fallback only if Tire Rack is
  unavailable for a destination.
- Deep-link to the most useful page for where the reader is: the size search after the size guide, the
  category page from the tire-type guide, installer information from the installation guide.
- Never link to a specific price or promise one.
- **(Claude)** Check every affiliate link monthly with the site-check script (04).

## P2: The upgrade path to reselling

Only after steady monthly sales (agree a threshold once there's data) and enough data on what readers
buy (sizes, tire types, budget). The options:

- A wholesale account with a distributor such as ATD, which supports drop-shipping through store
  integrations.
- A store-brand tire line, which avoids MAP and can carry higher margins, but means inventory, product
  liability and DOT compliance.

Either one needs its own plan.

## Decisions

- 2026-11-29: Tire Rack is primary and SimpleTire the backup. Priority Tire is not for paid traffic
  because of its 7-day window.
- 2026-11-29: Ads must land on our own pages, never bid on retailer names, and list retailer names as
  negative keywords (08).
- 2026-11-29: `src/data/merchants.ts` holds Tire Rack with `affiliate: null`, so `/go/` sends readers
  straight to tirerack.com, untracked. tirerack.com couldn't be reached from the build environment, so
  every destination points to the homepage, which has the size search. After approval, fill in the CJ
  link template (`{url}` and `{subid}`), the subID length limit and the real deep links.
