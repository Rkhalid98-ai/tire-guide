# Tire guide site (working name)

An affiliate site with honest guides on how to shop for tires online without overpaying or getting
upsold. Readers learn what they need, then shop by tire size at a partner retailer (Tire Rack first)
through affiliate links.

**Status (2026-11-29):** plan only. Nothing is built yet, and the brand name and domain aren't chosen.

## Start here

The full plan is in [checklist/README.md](checklist/README.md), with one file per workstream. It follows
the same process used for ClearPathCars (`../clearpath`).

## Stack (planned)

- Astro (latest stable) as a static site, with Markdown guides in content collections
- Cloudflare Pages, deployed from a private GitHub repo; pushes to `main` publish
- One Cloudflare Pages Function at `/go/` for affiliate links with subIDs
- GA4, loaded only after the page finishes loading, on the production domain only

## Design system

To be written here once a design direction is approved (checklist 04).
