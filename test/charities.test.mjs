import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isProspect, parseLine, sample, toProspect, website } from '../scripts/lib/charities.mjs';

const range = { minIncome: 1_000_000, maxIncome: 10_000_000 };
const charity = (over = {}) => ({
  charity_name: 'Example Trust',
  registered_charity_number: 1,
  linked_charity_number: 0,
  charity_registration_status: 'Registered',
  charity_company_registration_number: '01234567',
  charity_is_cio: false,
  latest_income: 2_000_000,
  latest_acc_fin_period_end_date: '2026-03-31T00:00:00',
  charity_contact_web: 'www.example.org.uk',
  charity_contact_email: 'info@example.org.uk',
  charity_activities: 'Helps\r\n people.',
  ...over,
});

test('keeps live companies and CIOs in the income range that have a website', () => {
  assert.equal(isProspect(charity(), range), true);
  assert.equal(isProspect(charity({ charity_company_registration_number: null, charity_is_cio: true }), range), true);
});

test('leaves out unincorporated, removed, linked, wrong-sized and website-less charities', () => {
  for (const over of [
    { charity_company_registration_number: null },
    { charity_registration_status: 'Removed' },
    { linked_charity_number: 2 },
    { charity_insolvent: true },
    { latest_income: 999_999 },
    { latest_income: null },
    { latest_income: 10_000_001 },
    { charity_contact_web: null },
  ]) {
    assert.equal(isProspect(charity(over), range), false, JSON.stringify(over));
  }
});

test('reads one record from each line of the extract', () => {
  assert.deepEqual(parseLine('\uFEFF[{"a":1}'), { a: 1 });
  assert.deepEqual(parseLine(',{"a":2}]'), { a: 2 });
  assert.equal(parseLine(']'), null);
});

test('tidies websites and rejects entries that are not one', () => {
  assert.equal(website('www.example.org.uk'), 'https://www.example.org.uk/');
  assert.equal(website('http://example.org'), 'http://example.org/');
  for (const bad of ['', null, 'none', 'info@example.org', 'not a site']) assert.equal(website(bad), null);
});

test("passes on a shared mailbox but not a person's address", () => {
  assert.equal(toProspect(charity()).email, 'info@example.org.uk');
  assert.equal(toProspect(charity({ charity_contact_email: 'jo.bloggs@example.org.uk' })).email, null);
  assert.equal(toProspect(charity()).does, 'Helps people.');
});

test('samples without repeats and never more than there are', () => {
  const items = [1, 2, 3, 4, 5];
  assert.equal(new Set(sample(items, 3)).size, 3);
  assert.deepEqual(sample(items, 9).sort(), items);
});
