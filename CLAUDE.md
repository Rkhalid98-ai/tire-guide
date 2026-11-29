# Notes for Claude sessions

- Start every session by reading `checklist/README.md`, then the workstream file for the task at hand.
- Tick checklist boxes as items ship, and add a dated entry under that file's "Decisions" heading for
  every new decision.
- The honesty and safety rules in `checklist/02-trust-and-compliance.md` apply to all copy, video
  scripts and posts: no testing claims, no invented numbers or reviews, no hard-coded prices, never
  below the placard's load index or speed rating.
- The guide writing rules are in `checklist/05-guides-and-content.md`.
- Every affiliate link goes through `/go/`, carries a subID, has `rel="sponsored noopener"`, and comes
  after a disclosure on the page.
- Design skills live in `.claude/skills/` (see the README there). Where a skill's suggestion conflicts
  with the rules above or the brief in checklist 04, the project rules win.
- Never change files in the sibling `../clearpath` repo from this project. Reading it for patterns is
  fine.
- Run `npm run verify` (type check, unit tests, production build, site checks) before any push.
- Don't commit or push unless the owner asks. Pushing to `main` publishes the site.
