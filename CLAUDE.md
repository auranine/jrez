# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A personal workspace with two main concerns:

1. **`site/`** — An Astro static site that renders a resume as a web page, deployed to Cloudflare Pages.
2. **`data/history/`** — Canonical source-of-truth markdown files for each role in Johnny's career history, plus skills notes. These are the reference when updating content.

## Site commands (run from `site/`)

```bash
npm run dev       # dev server at localhost:4321
npm run build     # builds to site/dist/
npm run preview   # preview the built output locally
```

Deploy is Cloudflare Pages via `wrangler.toml` — the bucket is `./dist`. No CI; deploy manually with `wrangler pages deploy dist`.

## How resume content works

All resume data lives in **`site/src/data/engineering-leader.ts`** as a typed `Resume` object. The types are in `site/src/data/types.ts`.

The `Experience` type uses a `groups: BulletGroup[]` structure — each group has an optional `heading` and a `bullets` array. This is how sections like "Leadership & Culture" and "Architecture & Delivery" are rendered within a single job entry.

The page (`site/src/pages/index.astro`) maps over `resume.experience` and passes each entry to `ExperienceEntry.astro`. There is currently one resume variant (`engineering-leader.ts`); additional variants would follow the same pattern and get their own page.

## Canonical role data

Before editing `engineering-leader.ts`, check the matching file in `data/history/roles/` — e.g. `2025-present-veeam.md` for the Veeam entry. These markdown files are the source of record for bullet content, dates, and tech stacks. Keep them in sync when making updates.

## Writing style

Plain, direct, action-verb-first. No AI/PR grammar. See the existing bullet copy in `engineering-leader.ts` as the style baseline. The `data/history/` files and `/Volumes/CORSAIR/PERSONAL/rez/full resume.md` are additional references for tone and raw history.
