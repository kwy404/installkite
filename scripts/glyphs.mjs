// Copies the site's UI icons from glyphfox (https://github.com/kwy404/glyphfox,
// MIT) into site/glyphs.mjs, so pages inline them and make no icon request.
// The version is pinned; run it again only to add an icon or move to a new
// glyphfox release.
// Usage: node scripts/glyphs.mjs
import { writeFileSync } from 'node:fs';

const VERSION = '1.3.1';
// Name on the site: name in glyphfox.
const NAMES = {
  search: 'search',
  github: 'brand-github',
  linkedin: 'brand-linkedin',
  npm: 'package',
  book: 'book',
  sun: 'sun',
  moon: 'moon',
  system: 'monitor',
  menu: 'menu',
  download: 'download',
  upload: 'upload',
  copy: 'copy',
  check: 'check',
  arrow: 'arrow-right',
  back: 'arrow-left',
  plane: 'plane',
  wifi: 'wifi',
  'wifi-off': 'wifi-off',
  x: 'x',
  refresh: 'refresh',
  image: 'image',
  zip: 'archive',
  external: 'external-link',
  sparkle: 'sparkle',
  terminal: 'terminal',
  battery: 'battery',
  signal: 'signal',
  reset: 'rotate-ccw',
  shield: 'shield',
  scissors: 'scissors',
  file: 'file',
  ruler: 'ruler',
  pause: 'pause',
  play: 'play',
  link: 'link',
  mail: 'mail',
  'mail-open': 'mail-open',
  send: 'send',
  postcard: 'postcard',
  globe: 'globe',
  down: 'chevron-down',
  doctor: 'stethoscope',
  phone: 'smartphone',
  layers: 'layers',
  zap: 'zap',
  inbox: 'inbox',
  signpost: 'signpost',
  palette: 'palette',
  tag: 'luggage-tag',
  ticket: 'ticket',
  truck: 'truck',
  pin: 'map-pin',
  clock: 'clock',
};

const res = await fetch(`https://cdn.jsdelivr.net/npm/glyphfox@${VERSION}/dist/icons.json`);
if (!res.ok) throw new Error(`glyphfox ${VERSION}: HTTP ${res.status}`);
const all = await res.json();
const out = {};
for (const [name, source] of Object.entries(NAMES)) {
  if (!all[source]) throw new Error(`glyphfox ${VERSION} has no icon "${source}"`);
  out[name] = all[source].body;
}
const body = Object.entries(out)
  .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
  .join('\n');
writeFileSync(
  new URL('../site/glyphs.mjs', import.meta.url),
  `// UI icons from glyphfox ${VERSION} (https://github.com/kwy404/glyphfox, MIT).
// Written by scripts/glyphs.mjs: edit that script, not this file.
// Key: the name used on the site. Value: the icon body on the 24 grid.
export const GLYPHFOX_VERSION = '${VERSION}';
export const GLYPHS = {
${body}
};
`,
);
console.log(`wrote ${Object.keys(out).length} icons from glyphfox ${VERSION}`);
