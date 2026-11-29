# 08: Traffic

**Goal:** get the right readers fast, starting free, then pay only for what's already proven.

**Done when:** video and Reddit send steady visits, every source's earnings per visit is known, and
paid traffic runs only where it earns more than it costs.

**Order:** short-form video and Reddit start once 5 guides are live. They don't need affiliate approval,
because the links point to our guides. Boosts and Google Ads start only after approval (03) and verified
tracking (07).

## P1: Short-form video (TikTok, Instagram Reels, YouTube Shorts)

- **Why first:** these platforms show videos to people who don't follow you, based on the content. It's
  the fastest free channel.
- **Format:** an original AI-animated character (never copy another creator's character or look),
  30–60 seconds, one tip per video, ending with "Full guide at the link in bio".
- **Making them:** Claude writes each script from a guide. Comfy Cloud (AI images, video and voice) is
  installed as a Claude plugin but needs authorizing through `/mcp` before use. Other AI video tools
  work too.
- **Cadence:** daily if you can, and at least 4 a week for 8 weeks before judging the channel.
- **Disclosure:** when a video points to pages with affiliate links, say so in the caption ("I earn a
  commission from links on my site"). Turn on each platform's branded or paid content setting if its
  rules require it for affiliate promotion (check each platform's current rules).
- **Bio links:** Instagram allows a bio link. TikTok may need a business account or a follower minimum
  before it allows one; check when you set up.
- **Track:** views, average watch time, profile visits, link clicks, and site visits by UTM (07).

### The first 20 video ideas (each tied to a guide)

1. "Your tire size is hiding on your door. Here's how to read it." (2)
2. "What P225/65R17 102H actually means, in 30 seconds" (2)
3. "The penny test: do you really need new tires?" (3)
4. "Your tires might be older than you think. Find the date code." (4)
5. "Nitrogen in your tires: worth paying for?" (5)
6. "Should you buy the road hazard warranty?" (5)
7. "Do you really need an alignment with new tires?" (5)
8. "The fees on a tire quote, explained line by line" (5, 6)
9. "Is it actually cheaper to buy tires online? Let's do the math." (6, with a labeled made-up example)
10. "You bought tires online. Who installs them?" (7)
11. "All-season vs. all-weather: they're not the same thing" (8)
12. "The snowflake symbol on your tire, explained" (8)
13. "Load index: the number you should never go below" (9)
14. "Speed rating: what that letter means" (9)
15. "Do you have to replace all four tires on an AWD car?" (10)
16. "Two new tires: front or back?" (10)
17. "Where the right tire pressure is printed (it's not the sidewall)" (P1 guide)
18. "Cheap tires vs. premium tires: where saving money makes sense" (P1 guide)
19. "What UTQG ratings tell you, and what they don't" (P1 guide)
20. "How to check your tires for a recall in 2 minutes" (P1 guide)

## P1: Reddit

- **Where:** r/tires, r/cars, r/MechanicAdvice, r/whatcarshouldIbuy, r/askcarsales, plus local city
  subreddits. Read each subreddit's rules first; many ban self-promotion.
- **How:**
  - Answer the question fully in the comment itself.
  - Link a guide only when it adds something.
  - Disclose ("I run a tire-buying guide site").
  - Use one honest account. No fake accounts and no vote manipulation.
- **Why it counts twice:** Reddit threads rank in Google, and AI assistants lean on them (09).
- **Track:** `utm_source=reddit` on every link.

## P1: Paid boosts (after approval)

- [ ] TikTok Spark Ads or Instagram boosts, **only for videos that already beat your own median** watch
      time and link-click rate.
- [ ] Start at $5–10 a day for 3–5 days per video. Stop a boost when its cost per site visit is higher
      than earnings per visit (07).

## P1: Google Ads capped test

### Before spending anything

- [ ] Tire Rack's full terms are read in CJ, and paid search on non-brand terms is confirmed allowed (03).
- [ ] Tracking is verified: `affiliate_click` fires in GA4, and a test click shows with its subID in CJ
      (07).
- [ ] The landing guides are live with their shop-by-size blocks.
- [ ] **(you)** Budget confirmed. Proposed: $10 a day, capped at $300 in total.

### Break-even (a planning guess, not data)

Earnings per visit = share of visitors who click through × share of those who buy × commission per
sale.

Made-up example: an order of $600 at 6% is a $36 commission.

| Visitors who click through | Clickers who buy | Commission | Earnings per visit |
| --- | --- | --- | --- |
| 20% | 5% | $36 | $0.36 |
| 30% | 8% | $36 | $0.86 |
| 40% | 10% | $36 | $1.44 |

So in this made-up example, clicks have to cost well under $1 to make money. Paid search can only work
on cheap, question-style searches, or if the real numbers come in better. That's why video and Reddit
come first.

### Campaign design

- **Settings (same as ClearPath):** Search only, with Search Partners and Display off. Manual CPC or
  Maximize clicks with a cap. United States, English. No broad match. AI Max and automatically created
  assets off.
- **Ad groups**, all general tire-shopping searches with no makes or models:

  | Ad group | Example keywords (phrase and exact) | Landing guide |
  | --- | --- | --- |
  | Buy tires online | buy tires online, buying tires online, order tires online, how to buy tires online, is it cheaper to buy tires online, where to buy tires online | 1 or 6 |
  | Shop upsells | is nitrogen in tires worth it, is road hazard warranty worth it, do i need an alignment with new tires | 5 |
  | Installation | tire installation cost, mount and balance cost, how to get online tires installed | 7 |
  | Need new tires? (lowest intent, test last) | when to replace tires, tire tread depth, penny test tires | 3 |

- **Negative keywords:**
  - Retailers: tire rack, tirerack, tire rack coupon, plus misspellings (tirerak, tire wrack, tyre
    rack), simpletire, simple tire, discount tire, priority tire, costco, walmart, sams club
  - Wrong intent: jobs, careers, near me, open now, hours, used tires, flat tire repair, patch, how to
    change a tire, free
  - Wrong vehicle: bike, bicycle, motorcycle, tractor, lawn mower, golf cart, forklift, semi, trailer
  - Check the list against every keyword before importing, so a negative never blocks a real keyword.
- **Ad copy:** no retailer names unless the terms allow them. Never "cheapest", "lowest price" or
  "guaranteed". Honest lines like "How to buy tires online", "Skip the shop upsells", "Read your tire
  size in 30 seconds".
- **Stop rules, agreed before launch:**
  - After 100 paid visits: if earnings per visit is far below cost per visit, pause and fix the
    keywords or the guide.
  - At the $300 cap: stop, wait two weeks for sales to post, then compare total commission with spend.
    Continue only if the test broke even or there's a clear fix.
- **Weekly:** read the search terms report and add negatives (ClearPath routine).

## P2

- [ ] Microsoft Advertising: import the Google campaigns once they're profitable. Bing also feeds parts
      of AI search (09).
- [ ] YouTube long-form versions of the top guides.

## Decisions

- 2026-11-29: No make-and-model ads. Ads target general tire-shopping questions and land on guides.
