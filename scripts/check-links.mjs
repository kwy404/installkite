// Crawls docs/: every internal href and src must point at a file that
// exists, and every #fragment at an element id on that page. The pages are
// the ones at the top and the home pages of the other languages (pt/, es/,
// ja/) and the site checker (app/), with their links resolved from their
// own folder.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const docs = fileURLToPath(new URL('../docs/', import.meta.url));
const top = readdirSync(docs).filter((f) => f.endsWith('.html'));
const nested = ['pt', 'es', 'ja', 'app'].map((d) => `${d}/index.html`).filter((f) => existsSync(join(docs, f)));
const pages = [...top, ...nested];
const idsOf = new Map();
const ids = (file) => {
  if (!idsOf.has(file)) idsOf.set(file, new Set([...readFileSync(join(docs, file), 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsOf.get(file);
};
const problems = [];
let checked = 0;
for (const page of pages) {
  const dir = posix.dirname(page);
  const html = readFileSync(join(docs, page), 'utf8').replace(/<(pre|code|script)\b[\s\S]*?<\/\1>/g, '');
  for (const m of html.matchAll(/\s(?:href|src|data-href)="([^"]+)"/g)) {
    let url = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    checked++;
    const samePage = url.startsWith('#');
    const rooted = url.startsWith('/installkite/');
    url = url.replace(/^\/installkite\//, '');
    const [withQuery, frag] = url.split('#');
    const path = withQuery.split('?')[0];
    let file = samePage ? page : posix.normalize(rooted ? path || '.' : posix.join(dir, path || '.'));
    if (file === '.' || file.endsWith('/')) file = posix.join(file, 'index.html');
    else if (!/\.[a-z0-9]+$/i.test(file) && existsSync(join(docs, file, 'index.html'))) file = posix.join(file, 'index.html');
    if (file.startsWith('..') || !existsSync(join(docs, file))) {
      problems.push(`${page}: ${m[1]} (missing file)`);
      continue;
    }
    if (frag && file.endsWith('.html') && !ids(file).has(frag)) problems.push(`${page}: ${m[1]} (missing #${frag})`);
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`checked ${checked} internal links on ${pages.length} pages: none broken`);
