// Prints a random shortlist of charities as JSON, for the weekly GTM routine to research.
// Usage: node scripts/charities.mjs [--count 40] [--min 1000000] [--max 10000000] [--zip <file>]
// Needs `unzip`. Downloads about 57 MB unless --zip points at a copy.
import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { isProspect, parseLine, sample, toProspect } from './lib/charities.mjs';

const REGISTER_URL = 'https://ccewuksprdoneregsadata1.blob.core.windows.net/data/json/publicextract.charity.zip';

const args = process.argv.slice(2);
const option = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const count = Number(option('--count', 40));
const range = { minIncome: Number(option('--min', 1_000_000)), maxIncome: Number(option('--max', 10_000_000)) };

let dir;
try {
  let zip = option('--zip', null);
  if (!zip) {
    const res = await fetch(REGISTER_URL, { signal: AbortSignal.timeout(5 * 60 * 1000) });
    if (!res.ok) throw new Error(`The register download failed (${res.status})`);
    dir = await mkdtemp(join(tmpdir(), 'charities-'));
    zip = join(dir, 'register.zip');
    await writeFile(zip, Buffer.from(await res.arrayBuffer()));
  }

  const unzip = spawn('unzip', ['-p', zip], { stdio: ['ignore', 'pipe', 'inherit'] });
  const closed = new Promise((resolve, reject) => unzip.on('error', reject).on('close', resolve));
  const matches = [];
  for await (const line of createInterface({ input: unzip.stdout, crlfDelay: Infinity })) {
    // Most of the register is removed charities; skip them before parsing.
    if (!line.includes('"charity_registration_status":"Registered"')) continue;
    const charity = parseLine(line);
    if (charity && isProspect(charity, range)) matches.push(charity);
  }
  if ((await closed) !== 0) throw new Error('unzip failed');
  if (!matches.length) throw new Error('No charities matched; the register format may have changed');
  console.error(`${matches.length} charities match; showing ${Math.min(count, matches.length)}.`);
  console.log(JSON.stringify(sample(matches, count).map(toProspect), null, 1));
} finally {
  if (dir) await rm(dir, { recursive: true, force: true });
}
