# 01: Brand and launch

**Goal:** a name, a domain, a repo, and the site live on Cloudflare Pages.

**Done when:** pushes to `main` build and deploy automatically, the site serves on its own domain over
HTTPS, and the AI crawler settings are checked (see 09).

## P0: Name and domain (you)

- [x] Pick a name. **ClearTread** (owner, 2026-11-29). It should be:
  - Short and easy to say out loud in a video ("full guide at ___ dot com").
  - About tires or treads, so it makes sense in a search result.
  - Free of retailer and tire-brand names (Tire Rack, Michelin, Goodyear and so on). Trademark law and
    most affiliate terms ban using them in your name or domain.
  - Free of price promises like "cheap" or "discount", which can't be backed up under MAP pricing.
- Candidates to check. Availability and trademarks have **not** been checked yet:
  - ClearTread (same "Clear" family as ClearPathCars)
  - TreadSense
  - HonestTread
  - PlainTread
  - TreadWise
  - TireClarity
- [ ] For the favourite, check that the `.com` is available, run a USPTO trademark search
      (tmsearch.uspto.gov), and check that the TikTok, Instagram, YouTube and Reddit handles are free.
- [ ] Buy the domain at **Cloudflare Registrar**. It charges the wholesale price, and the DNS is already
      on Cloudflare, so there's no DNS move like ClearPath's Squarespace-to-Cloudflare switch.
- [ ] Reserve the social handles the same day, even before posting anything (08).

## P0: Repo and scaffold

- [x] **(Claude)** Local repo created at `c:\Users\saimk\code\tire-guide` on 2026-11-29, branch `main`,
      with the git identity copied from the clearpath repo's local config. The folder name is a
      placeholder; rename it once the brand is chosen.
- [x] **(you)** Create a private GitHub repo (for example `Rkhalid98-ai/<brand>`). Claude can do this
      with `gh` if you ask. Repo `Rkhalid98-ai/tire-guide` exists and is set as `origin` locally
      (2026-11-29); confirm it is private.
- [x] **(Claude)** Scaffold the latest stable Astro with TypeScript strict mode and content collections
      for guides. Add an `.nvmrc` with the current Node LTS. ClearPath ran on Node 20 after it reached
      end of life and had to pin old versions, so start current (Node 24 was the active LTS in late
      2026; verify before scaffolding). Done 2026-11-29: Astro 7.4.13, TypeScript strict, an MDX guides collection. `.nvmrc` is 26: Node 26 is the active LTS as of November 2026.
- [x] **(Claude)** Proposed layout:

  ```
  src/
    pages/            index, guides/, how-we-make-money, about, links, privacy, terms, 404
    content/guides/   one Markdown file per guide (the file name is the URL)
    components/       QuickAnswer, DisclosureNote, ShopBySize, ... (see 04)
    layouts/          Base, Guide
    data/             site.ts, merchants.ts, tracking.ts
  functions/go/       [merchant].ts, the affiliate link redirect (04, 07)
  public/             robots.txt, favicon, share image
  tests/              site checks and screenshots (04)
  ```

- [x] **(Claude)** `.gitignore` for Node, Astro and Wrangler output.
- [x] **(Claude)** Root README: what the site is, how to run it, and the design system once 04 approves
      one.

## P0: Cloudflare Pages

- [ ] **(you)** Cloudflare dashboard → Workers & Pages → Create → Pages → connect the GitHub repo.
      Build command `npm run build`, output folder `dist`, Node version from `.nvmrc` (or the
      `NODE_VERSION` variable).
- [ ] Check the preview at `<project>.pages.dev`. Production branch `main`: every push to `main`
      publishes, like ClearPath.
- [ ] **(you)** Add the custom domain: both the bare domain and `www`. Pick one as canonical and 301 the
      other to it (ClearPath uses `www` and redirects the bare domain).
- [ ] **(you + Claude)** **AI crawler settings.** In the domain's Cloudflare settings, check AI Crawl
      Control (it may appear as "Block AI bots") and the managed robots.txt option. Cloudflare can block
      AI crawlers by default on new domains, which would hide the site from ChatGPT, Claude and
      Perplexity. Allow the search and user-fetch bots listed in 09, and make sure Bot Fight Mode isn't
      challenging them.
- [ ] **(you)** Email Routing: `hello@<domain>` forwarding to your inbox. Affiliate networks, Search
      Console and Bing want a domain email. (ClearPath still has this open.)
- [ ] **(you)** Turn on Cloudflare Web Analytics for the site as a free, cookie-less backup to GA4.

## P1

- [ ] Share image (1200×630) and favicon from the approved design (04).
- [x] Security headers in `public/_headers` (content type, referrer policy, frame options).

## Decisions

- 2026-11-29: The repo lives next to clearpath at `c:\Users\saimk\code\tire-guide`. No commits yet. The
  owner asked that nothing in the clearpath repo be changed for this project.
- 2026-11-29: Local repo connected to `https://github.com/Rkhalid98-ai/tire-guide.git` as `origin`.
  Nothing pushed yet; pushing `main` publishes the site once Cloudflare Pages is connected, so push only
  when the owner asks.
- 2026-11-29: Site scaffolded on Astro 7.4.13 with MDX, the sitemap and self-hosted fonts.
  - Astro 7 uses the new Sätteri Markdown processor by default. The site uses the unified processor from
    `@astrojs/markdown-remark`, so the table-stacking rehype plugin runs.
  - URLs end in a slash (`trailingSlash: 'always'`).
  - Draft guides show in dev and in builds with `SHOW_DRAFTS=true`, and never in production builds.
  - `src/lib/` was added to the proposed layout for shared logic.
- 2026-11-29: The name is ClearTread. `site.url` stays a placeholder until the domain is bought, so canonical
  URLs and the sitemap never point at a domain the owner doesn't hold. Fallback if the `.com` or the
  trademark isn't clear: PlainTread. The owner wants no personal association with the site, so use WHOIS
  redaction at the registrar (check that it's on), and keep the owner's name off every public page.
