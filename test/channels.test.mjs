import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { channelKeyFor, channelsBriefedOn, matchesChannel } from '../scripts/lib/channels.mjs';

const channels = JSON.parse(await readFile(new URL('../config/channels.json', import.meta.url), 'utf8'));
const idea = (owner, format = null) => ({ owner, format });

test('an untyped personal idea can be an article or a short post, but not a Make', () => {
  assert.equal(matchesChannel(idea('Personal'), channels.personal), true);
  assert.equal(matchesChannel(idea('Personal'), channels['personal-short']), true);
  assert.equal(matchesChannel(idea('Personal'), channels.make), false);
});

test('a typed idea only matches its own format', () => {
  assert.equal(matchesChannel(idea('Personal', 'Make'), channels.make), true);
  assert.equal(matchesChannel(idea('Personal', 'Make'), channels.personal), false);
  assert.equal(matchesChannel(idea('Personal', 'Short post'), channels.personal), false);
  assert.equal(matchesChannel(idea('Tilia'), channels.personal), false);
});

test('a briefed page goes back to the channel its format names; old pages count as articles', () => {
  assert.equal(channelKeyFor(idea('Personal', 'Short post'), channels), 'personal-short');
  assert.equal(channelKeyFor(idea('Personal', 'Make'), channels), 'make');
  assert.equal(channelKeyFor(idea('Personal', 'Article'), channels), 'personal');
  assert.equal(channelKeyFor(idea('Personal'), channels), 'personal');
  assert.throws(() => channelKeyFor(idea('Tilia'), channels), /No channel/);
});

test('every other Sunday sends the article, every Tuesday the short post, and Make never runs by itself', () => {
  const on = (weekday, date) => channelsBriefedOn({ weekday, date }, channels);
  assert.deepEqual(on('Sunday', '2026-12-20'), [], 'before the start date');
  assert.deepEqual(on('Sunday', '2027-01-03'), ['personal']);
  assert.deepEqual(on('Sunday', '2027-01-10'), []);
  assert.deepEqual(on('Sunday', '2027-01-17'), ['personal']);
  assert.deepEqual(on('Sunday', '2027-03-28'), ['personal'], 'the day the clocks change');
  assert.deepEqual(on('Tuesday', '2027-01-05'), ['personal-short']);
  assert.deepEqual(on('Tuesday', '2027-01-12'), ['personal-short']);
  assert.deepEqual(on('Wednesday', '2027-01-06'), []);
});
