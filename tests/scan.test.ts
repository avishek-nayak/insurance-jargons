import test from 'node:test';
import assert from 'node:assert/strict';
import { rules } from '../src/lib/rules.ts';
import { scan, readable } from '../src/lib/scan.ts';
import { sample } from '../src/lib/sample.ts';

const run = (text: string, type = '') => scan([{ number: 1, text }], rules, type);
const get = (text: string, id: string, type = '') => run(text, type).find((f) => f.rule.id === id);

test('sample policy flags the important health words', () => {
  const ids = run(sample, 'health').filter((f) => f.status === 'ask').map((f) => f.rule.id);
  for (const id of ['room-rent', 'proportionate', 'copay', 'sub-limit', 'ped', 'reasonable', 'disclosure', 'intimation'])
    assert.ok(ids.includes(id), id);
  assert.equal(get(sample, 'deductible', 'health')?.status, 'clear');
});

test('a limit that does not apply is not raised as a warning', () => {
  for (const t of ['Co-payment: Nil', 'There is no co-payment in this plan', 'Co-pay - Not Applicable', 'Co-payment 0%', 'Co-payment: No'])
    assert.equal(get(t, 'copay')?.status, 'clear', t);
  assert.equal(get('Room rent: no limit', 'room-rent')?.status, 'clear');
});

test('a real limit wins over a "nil" elsewhere', () => {
  const f = get('Co-payment: Nil for Plan A. In Plan B a co-payment of 20% applies.', 'copay');
  assert.equal(f?.status, 'ask');
  assert.match(f!.after, /20%/);
});

test('"no" that belongs to another sentence does not clear a warning', () => {
  assert.equal(get('Co-payment: 10%. No claim bonus applies.', 'copay')?.status, 'ask');
  assert.equal(get('Co-payment notice applies to 10% of bills', 'copay')?.status, 'ask');
  assert.equal(get('Co-payment no claim shall be paid in full', 'copay')?.status, 'ask');
});

test('"not covered" stays a warning', () => {
  assert.equal(get('Dental treatment is not covered.', 'exclusions')?.status, 'ask');
});

test('prefers a line with figures over a definition, and keeps its page', () => {
  const f = scan(
    [{ number: 1, text: 'Co-payment means a cost sharing requirement.' }, { number: 7, text: 'Co-payment of 15% applies.' }],
    rules, 'health').find((x) => x.rule.id === 'copay');
  assert.equal(f?.page, 7);
  assert.equal(f?.count, 2);
});

test('rules for other types are left out when a type is chosen', () => {
  assert.equal(get('IDV of the vehicle is 4,00,000', 'idv', 'health'), undefined);
  assert.ok(get('IDV of the vehicle is 4,00,000', 'idv', 'motor'));
});

test('words broken over lines are found', () => {
  assert.ok(get('This is a unit\n linked plan with fund  management\ncharges', 'charges', 'savings-life'));
});

test('scanned pages are recognised as not readable', () => {
  assert.equal(readable([{ number: 1, text: ' 1 2 3 ' }]), false);
  assert.equal(readable([{ number: 1, text: sample }]), true);
});

test('rule ids are unique and patterns are global', () => {
  assert.equal(new Set(rules.map((r) => r.id)).size, rules.length);
  for (const r of rules) assert.ok(r.pattern.global, r.id);
});
