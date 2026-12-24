import type { Rule } from './rules.ts';

export interface Page { number: number; text: string }

export interface Finding {
  rule: Rule;
  /** "clear" means the policy seems to say this limit does not apply. */
  status: 'ask' | 'know' | 'clear';
  page: number;
  count: number;
  before: string;
  match: string;
  after: string;
}

const NOT_BEFORE = /\b(?:no|nil|zero|without(?: any)?)\s+$/i;
const NOT_AFTER = /^\s*(?:limit|capping|cap)?\s*[:=–-]?\s*(?:is\s+|are\s+)?(?:nil\b|not applicable|not apply|does not apply|waived|no limit|no capping|without any limit|0\s?%|n\.a\.|na\b|no\s*(?:[.,;|]|$))/i;
/** Rules where "no …" or "nil" is good news. Elsewhere, "not covered" is the warning itself. */
const CAN_BE_CLEAR = new Set(['room-rent', 'copay', 'deductible', 'sub-limit', 'zone', 'depreciation', 'lock-in', 'proportionate']);
const HAS_FIGURE = /\d|₹|%/;

const SIDE = 130;

export const tidy = (s: string) => s.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();

export function scan(pages: Page[], rules: Rule[], type = ''): Finding[] {
  const out: Finding[] = [];
  const clean = pages.map((p) => ({ number: p.number, text: tidy(p.text) }));

  for (const rule of rules) {
    if (type && rule.types && !rule.types.includes(type)) continue;

    let count = 0;
    let best: (Finding & { score: number }) | undefined;

    for (const page of clean) {
      for (const m of page.text.matchAll(rule.pattern)) {
        count++;
        const start = m.index!;
        const end = start + m[0].length;
        const before = page.text.slice(Math.max(0, start - SIDE), start);
        const after = page.text.slice(end, end + SIDE);
        const clear =
          CAN_BE_CLEAR.has(rule.id) && (NOT_BEFORE.test(before) || NOT_AFTER.test(after.slice(0, 40)));
        // A line with a figure says more than a definition. A real limit always beats a "not applicable".
        const score = clear ? 0 : HAS_FIGURE.test(m[0] + after.slice(0, 80)) ? 2 : 1;
        if (!best || score > best.score) {
          best = {
            rule, score, count: 0, page: page.number, match: m[0],
            status: clear ? 'clear' : rule.level,
            before: start > SIDE ? '… ' + before.replace(/^\S*\s/, '') : before,
            after: end + SIDE < page.text.length ? after.replace(/\s\S*$/, '') + ' …' : after,
          };
        }
      }
    }
    if (best) {
      const { score: _score, ...finding } = best;
      out.push({ ...finding, count });
    }
  }

  const rank = { ask: 0, know: 1, clear: 2 };
  return out.sort((a, b) => rank[a.status] - rank[b.status]);
}

/** Enough readable English to be worth checking? Scanned pages give almost no text. */
export const readable = (pages: Page[]) =>
  (pages.map((p) => p.text).join(' ').match(/[a-z]{3,}/gi) ?? []).length >= 15;
