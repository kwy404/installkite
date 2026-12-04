// UI icons for the site, one inline SVG sprite built from glyphfox
// (site/glyphs.mjs), plus helpers that set a glyph in a postage stamp tile
// and place the post office scenes (scripts/post-art.mjs, written to
// assets/art/ by npm run art and copied to docs/ by the docs build).
import { SCENE_TITLES } from '../scripts/post-art.mjs';
import { GLYPHS } from './glyphs.mjs';

/** The sprite, inlined once per page. */
export function sprite() {
  const symbols = Object.entries(GLYPHS)
    .map(([name, body]) => `<symbol id="i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`)
    .join('');
  return `<svg class="sprite" aria-hidden="true" focusable="false">${symbols}</svg>`;
}

/** A sprite icon reference. */
export function icon(name, cls = 'ic') {
  if (!GLYPHS[name]) throw new Error(`unknown icon ${name}`);
  return `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

/**
 * A glyph on a perforated postage stamp. `tone` picks the stamp ink:
 * red, blue, green or gold.
 */
export function stamp(name, { tone = 'blue', cls = '' } = {}) {
  return `<span class="ik-stamp ik-stamp-${tone} ${cls}" aria-hidden="true"><span class="ik-stamp-in">${icon(name, 'ic ik-stamp-ic')}</span></span>`;
}

/**
 * A post office scene, day and night files, swapped by CSS. Both are lazy
 * unless eager, so the hidden one is not fetched. alt "" marks it decorative.
 */
export function scene(name, { cls = 'ik-scene', eager = false, alt = SCENE_TITLES[name], root = '' } = {}) {
  if (!SCENE_TITLES[name]) throw new Error(`unknown scene ${name}`);
  const load = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  const hide = alt ? '' : ' aria-hidden="true"';
  return `<span class="${cls}"${hide}><img class="art-light" src="${root}assets/art/light/${name}.svg" width="480" height="320" alt="${alt}" ${load} decoding="async"><img class="art-dark" src="${root}assets/art/dark/${name}.svg" width="480" height="320" alt="${alt}" loading="lazy" decoding="async"></span>`;
}
