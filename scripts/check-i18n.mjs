// Checks that every site string exists in every language: site/i18n/en.json
// is the reference, and pt, es and ja must have the same keys, the same
// array lengths and no empty values. Placeholders such as $n must match.
// Usage: node scripts/check-i18n.mjs
import { readFileSync } from 'node:fs';

export const LANGS = ['en', 'pt', 'es', 'ja'];
const load = (l) => JSON.parse(readFileSync(new URL(`../site/i18n/${l}.json`, import.meta.url), 'utf8'));

function flatten(value, path = '', out = new Map()) {
  if (Array.isArray(value)) {
    out.set(`${path}[]`, value.length);
    value.forEach((v, i) => flatten(v, `${path}[${i}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) flatten(v, path ? `${path}.${k}` : k, out);
  } else out.set(path, value);
  return out;
}

const ref = flatten(load('en'));
const tokens = (s) => (typeof s === 'string' ? (s.match(/\$[a-z]+/g) || []).sort().join(' ') : '');
let problems = 0;
const report = (msg) => {
  problems++;
  console.error(msg);
};
for (const lang of LANGS.slice(1)) {
  const cur = flatten(load(lang));
  for (const [key, value] of ref) {
    if (!cur.has(key)) report(`${lang}: missing ${key}`);
    else if (key.endsWith('[]') && cur.get(key) !== value) report(`${lang}: ${key} has ${cur.get(key)} items, en has ${value}`);
    else if (typeof value === 'string' && !String(cur.get(key)).trim()) report(`${lang}: ${key} is empty`);
    else if (tokens(value) !== tokens(cur.get(key))) report(`${lang}: ${key} placeholders differ from en (${tokens(value) || 'none'})`);
  }
  for (const key of cur.keys()) if (!ref.has(key)) report(`${lang}: ${key} is not in en.json`);
}
if (problems) {
  console.error(`${problems} translation problem(s).`);
  process.exit(1);
}
console.log(`Translations complete: ${ref.size} keys in ${LANGS.join(', ')}.`);
