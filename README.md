# The Policy Dictionary

Astro static site. Defines insurance vocabulary — no rankings, no recommendations, no product comparisons.

## Run

npm install
npm run dev

## Content model (the CMS contract)

Schema lives in `src/content/config.ts`. Two collections:

**`types`** — one JSON file per insurance type in `src/content/types/`.
Fields: title, slug, order, tagline, intro, termCountLabel, plus three arrays:
- `jargon[]` — term, category, definition, example?, seeAlso[]?
- `questions[]` — question, why
- `redFlags[]` — flag, detail

Adding a fifth type = drop in a new JSON file. The route, the picker card and the
"next" nav all generate from the collection. No code changes.

**`global`** — singleton `irdai.json`: heading, note, resources[] (label, description, url), disclaimer.

All current copy is placeholder text and is meant to be replaced.

## Wiring a CMS

The zod schema maps directly onto Sanity / Contentful / Storyblok document types.
For a git-based CMS, Keystatic or Decap can point straight at `src/content/`
with zero transformation. Swap `type: 'data'` for a loader if you move to an API source.
