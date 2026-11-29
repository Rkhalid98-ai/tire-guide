# 09: AI and search visibility

**Goal:** show up, with a link, when people ask Google, Bing, ChatGPT, Claude, Perplexity, Copilot or
Gemini how to shop for tires.

**Done when:** every crawler below can fetch the site, the site is indexed by Google and Bing, and a
monthly check shows whether AI assistants cite it.

**An honest note:** nobody controls what AI assistants recommend, and nobody can guarantee a placement.
You can only make the site easy to find, easy to read and worth trusting. Broad questions ("where should
I buy tires?") will usually name big retailers. The realistic target is specific how-to questions,
where a clear guide is the best answer available.

## P0: Let the crawlers in

| Company | Bot | What it does | Allow? |
| --- | --- | --- | --- |
| OpenAI | `OAI-SearchBot` | ChatGPT search index | Yes |
| OpenAI | `ChatGPT-User` | Fetches a page when a user asks | Yes |
| OpenAI | `GPTBot` | Model training | You decide (recommended: yes) |
| Anthropic | `Claude-SearchBot` | Claude search index | Yes |
| Anthropic | `Claude-User` | Fetches a page when a user asks | Yes |
| Anthropic | `ClaudeBot` | Model training | You decide |
| Perplexity | `PerplexityBot`, `Perplexity-User` | Index and user fetches | Yes |
| Google | `Googlebot` | Search and AI Overviews | Yes |
| Google | `Google-Extended` | Controls use for Gemini training | You decide |
| Microsoft | `Bingbot` | Bing and Copilot; ChatGPT search has historically drawn on Bing | Yes |
| Apple | `Applebot`, `Applebot-Extended` | Siri and Spotlight; the second controls training | Yes / you decide |

- [ ] **(Claude)** Check each company's current bot names in its own documentation at setup time, since
      they change.
- [x] **(Claude)** `robots.txt` allows these and links the sitemap.
- [ ] **(you + Claude)** Cloudflare: AI Crawl Control or "Block AI bots" doesn't block them, the managed
      robots.txt doesn't override ours, and Bot Fight Mode doesn't challenge verified bots (01).
- [ ] **(you + Claude)** After launch, confirm in Cloudflare's crawler analytics or logs that these bots
      get `200` responses.

## P0: Get indexed

- [ ] **(you)** Google Search Console: verify the domain and submit the sitemap.
- [ ] **(you)** Bing Webmaster Tools: import from Search Console and submit the sitemap.
- [ ] **(you)** IndexNow: turn on Cloudflare's Crawler Hints, or have Claude ping IndexNow on deploy, so
      Bing and others see new and updated guides quickly.

## P0: Pages machines can quote (built in 04 and 05)

- The Short answer comes first, as plain text in the HTML: not an image and not loaded by JavaScript.
- Question-style headings, one-sentence definitions, numbered steps, and tables with real header rows.
- A visible "Updated <date>", matched by `dateModified` in the schema.
- Real author and About pages (E-E-A-T).
- Sources linked on every guide.
- Static HTML (Astro's default), with no content hidden behind JavaScript.
- Optional: an `llms.txt` listing the key guides. It's cheap to add, but there's no evidence yet that it
  helps.

## P1: Give AI tools something nobody else has

- **First-hand proof:** your real tire purchases, with the actual out-the-door cost online vs. the
  shop's quote, from real receipts with personal details removed, and photos of the process.
- **Reference pages people link to and AI tools quote:**
  - a full sidewall code decoder
  - a glossary of every line on a tire quote
  - a table of what each upsell is and when it's worth it
- Keep them current and dated.

## P1: Get mentioned where AI tools look

- Reddit answers (08), YouTube videos (Shorts now, long-form later), and forum answers.
- Links from other sites, earned honestly. For example, offer the sidewall diagram for others to use
  with credit.

## P1: Measure it

- [ ] **(you)** A GA4 channel group "AI assistants" covering referrals from chatgpt.com, perplexity.ai,
      claude.ai, copilot.microsoft.com and gemini.google.com.
- [ ] **(you + Claude)** Monthly check: ask ChatGPT, Claude, Perplexity, Copilot and Gemini the same 15
      questions, and log below whether the site is cited:
  1. How do I buy tires online?
  2. Is it cheaper to buy tires online?
  3. How do I read my tire size?
  4. Is nitrogen in tires worth it?
  5. Is a road hazard warranty worth it?
  6. How do I know when I need new tires?
  7. How old are my tires?
  8. All-season vs. all-weather tires: what's the difference?
  9. Do I need to replace all four tires?
  10. How does installation work if I buy tires online?
  11. What does load index mean?
  12. Do I need an alignment with new tires?
  13. How much should tire installation cost?
  14. How do I avoid tire shop upsells?
  15. What is the penny test for tires?

### Citation log

| Month | ChatGPT | Claude | Perplexity | Copilot | Gemini | Notes |
| --- | --- | --- | --- | --- | --- | --- |

## Decisions

- 2026-11-29: `robots.txt` is generated from the site URL.
  - It allows all crawlers except on `/go/`, with explicit groups for the search and user-fetch bots in the
    table.
  - Training bots are allowed by the wildcard group until the owner decides.
  - The bot names come from this checklist and still need re-checking against each company's docs before
    launch.
  - `llms.txt` lists the published guides.
- 2026-11-29 (owner): Training crawlers are allowed too (GPTBot, ClaudeBot, Google-Extended,
  Applebot-Extended). They are listed explicitly in `robots.txt`.
