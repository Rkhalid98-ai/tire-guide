# Project skills

Claude Code loads every folder here that has a `SKILL.md`, in any session on this repo (cloud or
local). These are third-party copies, checked into the repo so cloud sessions get them without any
install step. Reviewed 2026-11-29: instructions only, apart from ui-ux-pro-max's Python search
scripts (standard library only, no network or shell calls).

## What each one is for

| Skill | Role | Use it for |
| --- | --- | --- |
| `ui-ux-pro-max` | Design data | Palettes, font pairings, UX rules, and Astro stack rules, through `scripts/search.py` |
| `frontend-design` | Visual direction | Making the 2–3 design directions (checklist 04) and avoiding the usual AI-made look |
| `web-design-guidelines` | Review | Checking built pages against Vercel's Web Interface Guidelines and reporting `file:line` findings |

## Project rules win

When a skill's suggestion conflicts with this repo's rules, the repo wins:

- Honesty rules in `checklist/02-trust-and-compliance.md`. For example, ui-ux-pro-max's
  `--design-system` output can suggest a testimonials section. We use no testimonials or reviews
  unless they're real.
- The design brief in `checklist/04-design-and-site.md`: calm, editorial, and readable.
- The roughly 250 KB first-load budget and the affiliate link rules in the root `CLAUDE.md`.

## Sources (pinned)

| Skill | Upstream | Commit | Licence |
| --- | --- | --- | --- |
| `ui-ux-pro-max` | `nextlevelbuilder/ui-ux-pro-max-skill`, folder `.claude/skills/ui-ux-pro-max`, v2.15.0 (`scripts/tests` left out) | `968fb3156775cd86f2b2be8652fa25971b9ecacd` | MIT |
| `frontend-design` | `anthropics/skills`, folder `skills/frontend-design` | `e4bb5d960d87126ff3b3a8af1a104b7db67560ba` | Apache 2.0 |
| `web-design-guidelines` | `vercel-labs/agent-skills`, folder `skills/web-design-guidelines`, v1.1.0. Rules pinned to `vercel-labs/web-interface-guidelines` at `434b7f9` (SHA-256 checked) | `5a37a6329fbad3666c3207392a6a7c0110e92efb` | MIT |

## Updating

Clone the upstream repo somewhere outside this project, read what changed, and copy the skill folder
over. Then update the commit in the table above. Don't let a skill update itself.
