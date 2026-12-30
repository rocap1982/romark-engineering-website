// Keeps src/data/page-dates.json (the sitemap's lastmod dates) honest: a page's date
// moves only when its main text changes. Run after a build: npm run dates
// --check fails if any page's text changed without its date being updated.
// Sections marked data-shared (calls to action, link lists) are ignored.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const FILE = 'src/data/page-dates.json';
const DIST = 'dist/client';
const dates = JSON.parse(readFileSync(FILE, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
const next = {};
const changed = [];

for (const f of readdirSync(DIST, { recursive: true }).map(String).sort()) {
  if (!/(^|[\\/])index\.html$/.test(f)) continue;
  const path = ('/' + f.replaceAll('\\', '/')).replace(/index\.html$/, '');
  const main = readFileSync(`${DIST}/${f}`, 'utf8').match(/<main[\s\S]*<\/main>/)[0];
  const text = main
    .replace(/<section[^>]*data-shared[\s\S]*?<\/section>/g, '')
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  const hash = createHash('sha256').update(text).digest('hex').slice(0, 12);
  const old = dates[path];
  next[path] = old?.hash === hash ? old : { date: today, hash };
  if (next[path] !== old) changed.push(path);
}

if (process.argv.includes('--check')) {
  if (changed.length) {
    console.error(`Text changed but sitemap date not updated: ${changed.join(', ')}\nRun: npm run build && npm run dates`);
    process.exit(1);
  }
  console.log('Sitemap dates are up to date');
} else {
  writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
  console.log(changed.length ? `Dated ${today}: ${changed.join(', ')}` : 'No page text changed');
}
