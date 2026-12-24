# The Policy Dictionary

Insurance in simple Indian English: what each type means, a private policy checker, official help, where to buy, and emergency checklists. Static Astro site, deployed on Vercel.

```bash
npm install
npm run dev     # local site
npm test        # policy checker tests
npm run build
```

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home, with side panels | `src/pages/index.astro` | `src/content/types/*.json` |
| One page per type (also used when JavaScript is off) | `src/pages/insurance/[slug].astro` | same files |
| Check my policy | `src/pages/check-policy.astro` | `src/lib/rules.ts` |
| Official help | `src/pages/official-help.astro` | `src/data/official.json`, `src/data/ombudsman.json` |
| Where to buy | `src/pages/where-to-buy.astro` | `src/data/companies.json` |
| Emergency folders | `src/pages/emergency/` | `src/content/folders/*.json` |

To add an emergency folder, add a JSON file. To add an insurance type, add a JSON file and a drawing with the same name in `src/components/Illustration.astro`.

## Policy checker

It runs fully in the browser, so the policy is never uploaded. `scan.ts` looks for the word patterns in `rules.ts`. It is a word check, not AI and not legal advice. It reads PDFs with text, including password-protected ones, but not scans or photos.

## Keep these up to date

Phone numbers, companies and rules change. Check them every few months and update `checkedOn` in `official.json` and the list date in `where-to-buy.astro`.

- Companies: https://irdai.gov.in/list-of-life-insurers1, `/list-of-general-insurers`, `/list-of-health-insurers`
- Ombudsman offices: https://www.cioins.co.in/Ombudsman

## Writing and accessibility

Short sentences, everyday words, explain a term the first time. Aim for WCAG 2.2 AA: every control has a visible label, targets are large, colour is never the only signal, and the site works at 320 px and at 400% zoom.
