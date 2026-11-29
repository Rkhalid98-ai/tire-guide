# 07: Tracking

**Goal:** know which video, post, guide and button produces sales, and what each visit earns.

**Done when:** GA4 records every affiliate click with its placement, every click carries a subID,
network sales are matched to their source each week, and all of it is verified on the live site.

## P0: At launch

- [ ] **(you)** Create a new GA4 property for this site (not ClearPath's) and send Claude the
      measurement ID.
- [x] **(Claude)** Same loader pattern as ClearPath: a `GoogleTag.astro` component with the IDs in
      `src/data/tracking.ts`, loading only after the page finishes loading and only on the production
      domain, so previews and local runs record nothing. Built 2026-11-29. It stays inactive until the GA4 ID and production hostnames are set.
- [x] **(Claude)** Events: `affiliate_click` is wired up. `page_view` is automatic, and scroll depth comes from GA4 enhanced measurement, which is a setting in the GA4 property.
  - `page_view` (automatic)
  - scroll depth (GA4 enhanced measurement)
  - `affiliate_click` with `merchant`, `guide`, `placement` and `destination`
- [ ] **(you)** Mark `affiliate_click` as a key event in GA4.
- [ ] **(you)** Use a UTM convention for every source other than search:
  - `utm_source`: `tiktok`, `instagram`, `youtube` or `reddit`
  - `utm_medium`: `video` or `post`
  - `utm_campaign`: the video or post ID
  The bio link points to `/links?utm_source=tiktok` (and so on), so the links page knows where visitors
  came from.
- [ ] **(you + Claude)** Verify on the live domain with Google Tag Assistant, **with your ad blocker
      off**. ClearPath lesson: the ad blocker hid every test event.
- [ ] **(you)** Set up Search Console and Bing Webmaster Tools (09).

## P0: The subID scheme (Claude)

- The `/go/` function builds each subID as `<source>-<guide>-<placement>`, shortened, for example
  `tt-buyonline-end`. The source comes from the UTM or the referrer and is kept for the session in a
  first-party cookie. No personal data, ever.
- Check each network's subID length and allowed characters (03) and fit the scheme to them.
- For Google Ads clicks: create a short random click key, store `{key → gclid, time}` in Cloudflare KV
  or D1, and put the key in the subID. Later, network sales carrying that key can go back to Google Ads
  as offline conversions (P1 below).

## P1: Weekly report (you + Claude)

- [ ] From CJ and Awin: sales, order value, commission and reversals, by subID.
- [ ] From GA4: visits and affiliate clicks, by source and by guide.
- [ ] Work out, by source and by guide:
  - click-through rate
  - the network's conversion rate (sales ÷ clicks)
  - earnings per click
  - earnings per visit
- Allow for lag:
  - sales post after the purchase, not the click
  - returns reverse commissions
  - Tire Rack's reported cookie of about 60 days means late sales keep arriving for weeks

## P1: Offline conversions to Google Ads (once ads run, 08)

- [ ] **(you)** In Google Ads, create a conversion action "Tire sale" (source: import) whose value is the
      commission.
- [ ] **(you + Claude)** Each week, match network sales by click key to their gclid and upload them.
      Google accepts clicks up to 90 days old (ClearPath note). This trains bidding on real sales, not
      just clicks.

## P2

- [ ] A Looker Studio dashboard: visits, affiliate clicks, sales, commission, earnings per click, ad
      spend and profit, by source.

## Decisions

- 2026-11-29: Built the subID scheme.
  - The source is stored in a first-party session cookie, `ct_src`, on landing. Values: `tt`, `ig`, `yt` or
    `rd` from `utm_source`; `gads` for a gclid or `utm_source=google`; `ai` for chatgpt.com, perplexity.ai,
    claude.ai, Copilot or Gemini; `seo` for search engines; `direct`; or `ref`.
  - The subID is `<source>-<guide slug>-<placement>`, sanitized to a-z, 0-9 and hyphens and capped at 64
    characters. Check the cap against CJ's limit after approval.
  - The Google Ads click key in KV (P1) waits until ads run.
