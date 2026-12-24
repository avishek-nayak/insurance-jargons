import { defineCollection, z } from 'astro:content';

/** One file per insurance type. Adding a file adds a card, a panel and a page. */
const types = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    order: z.number(),
    /** Short name used in filters and buttons */
    short: z.string(),
    /** Used in "Check my …" */
    checkLabel: z.string(),
    tagline: z.string(),
    what: z.string(),
    example: z.string(),
    covers: z.array(z.string()),
    notCovered: z.array(z.string()),
    questions: z.array(z.object({ question: z.string(), why: z.string() })),
    words: z.array(z.object({ term: z.string(), meaning: z.string() })),
    tip: z.string(),
  }),
});

/** One file per emergency folder. */
const folders = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    order: z.number(),
    line: z.string(),
    icon: z.string(),
    calls: z.array(z.object({ label: z.string(), number: z.string(), use: z.string() })),
    groups: z.array(z.object({ title: z.string(), steps: z.array(z.string()) })),
    avoid: z.array(z.string()),
    note: z.string(),
  }),
});

export const collections = { types, folders };
