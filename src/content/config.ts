import { defineCollection, z } from 'astro:content';

/**
 * Single collection: one entry per insurance type.
 * A CMS (Sanity / Contentful / Keystatic / Decap) maps 1:1 onto this shape.
 * Every string below is dummy copy and is meant to be overwritten by editors.
 */
const types = defineCollection({
  type: 'data',
  schema: z.object({
    // --- card + page identity ---
    title: z.string(),
    slug: z.string(),
    order: z.number(),
    tagline: z.string(),
    // short plain-language framing shown under the H1
    intro: z.string(),
    // number badge shown on the picker card, e.g. "24 terms"
    termCountLabel: z.string().optional(),

    // --- the dictionary itself ---
    jargon: z.array(
      z.object({
        term: z.string(),
        // italic mono tag, e.g. "noun · premium" — dictionary-style category
        category: z.string(),
        definition: z.string(),
        // optional worked example, rendered in a tinted block
        example: z.string().optional(),
        // optional cross-references to other terms in the same type
        seeAlso: z.array(z.string()).optional(),
      })
    ),

    // --- checklist of questions to ask the seller ---
    questions: z.array(
      z.object({
        question: z.string(),
        why: z.string(),
      })
    ),

    // --- disqualifying red flags ---
    redFlags: z.array(
      z.object({
        flag: z.string(),
        detail: z.string(),
      })
    ),
  }),
});

/**
 * Global footer content — IRDAI resources. Singleton entry: `global/irdai`.
 */
const global = defineCollection({
  type: 'data',
  schema: z.object({
    heading: z.string(),
    note: z.string(),
    resources: z.array(
      z.object({
        label: z.string(),
        description: z.string(),
        url: z.string(),
      })
    ),
    disclaimer: z.string(),
  }),
});

export const collections = { types, global };
