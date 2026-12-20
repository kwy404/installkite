// Shared page chrome for the installkite site, the airmail post office: the
// head, the counter top bar with its airmail chevron edge, the language
// switcher, the search dialog, Skye flying her letter in the margin and the
// post office footer. Pages in pt, es and ja live one folder down, so every
// relative URL goes through `p.root`. Used by scripts/build-docs.mjs.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { icon, sprite } from './ui.mjs';

export const SITE = 'https://kwy404.github.io/installkite/';

// Pages ask for their scripts and stylesheets with ?v=<hash of the asset sources>, so a browser
// never mixes a cached old site.js with a new page. The runtime (installkite.js) and the checker in
// docs/app/ are part of it. Stamps and CRLF line endings do not change the hash.
const ASSET_SOURCES = ['site/static/site.css', 'site/static/site.js', 'site/static/seasons.js', 'site/static/generator.js', 'dist/installkite.min.js', 'docs/app/app.css', 'docs/app/app.js', 'docs/app/checker.js'];
let version;
export function assetVersion() {
  if (version) return version;
  const root = new URL('../', import.meta.url);
  const h = createHash('sha256');
  for (const rel of ASSET_SOURCES) {
    const file = new URL(rel, root);
    if (existsSync(file)) h.update(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'));
  }
  version = h.digest('hex').slice(0, 10);
  return version;
}
export const VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
export const MONSOON_CSS = 'https://cdn.jsdelivr.net/npm/monsooncss@0.2.0/dist/monsoon.min.css';
export const VOODOO_JS = 'https://cdn.jsdelivr.net/npm/voodoojs@1.1.0/dist/voodoo.full.min.js';
export const FONTS = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500..800;1,6..96,500..700&family=Courier+Prime:wght@400;700&family=Schibsted+Grotesk:wght@400..800&display=swap';
export const GITHUB = 'https://github.com/kwy404/installkite';
export const NPM = 'https://www.npmjs.com/package/installkite';
export const AUTHOR_GH = 'https://github.com/kwy404';
export const AUTHOR_IN = 'https://www.linkedin.com/in/alexandre-silva-173687256/';
export const LANGS = ['en', 'pt', 'es', 'ja'];
/** The home page of each language, relative to the site root. */
export const HOMES = { en: '', pt: 'pt/', es: 'es/', ja: 'ja/' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The strings of one language (site/i18n/<lang>.json). */
export function strings(lang) {
  return JSON.parse(readFileSync(new URL(`./i18n/${lang}.json`, import.meta.url), 'utf8'));
}
/** Fills $name placeholders. */
export const fill = (s, vars) => String(s).replace(/\$([a-z]+)/g, (m, k) => (k in vars ? vars[k] : m));

/** The guides, in reading order. `icon` names a glyph, `art` a post office scene. */
export const GUIDES = [
  { slug: 'make-website-installable', short: 'Making a site installable', icon: 'phone', art: 'airmail', topic: 'install' },
  { slug: 'add-to-home-screen-ios', short: 'iPhone and iPad', icon: 'mail-open', art: 'mailbox', topic: 'install' },
  { slug: 'service-worker-offline-page', short: 'Offline page', icon: 'wifi-off', art: 'telegraph', topic: 'offline' },
  { slug: 'pwa-icon-sizes', short: 'Icon sizes', icon: 'image', art: 'loupe', topic: 'basics' },
];

export const MORE = [
  ['Monsoon', 'https://kwy404.github.io/monsoon/'],
  ['Voodoo.js', 'https://kwy404.github.io/Voodoo.js/'],
  ['glyphfox', 'https://kwy404.github.io/glyphfox/'],
  ['breakhound', 'https://kwy404.github.io/breakhound/'],
  ['vueleap', 'https://kwy404.github.io/vueleap/'],
  ['graphemely', 'https://kwy404.github.io/graphemely/'],
  ['numberparrot', 'https://kwy404.github.io/numberparrot/'],
  ['edgegoat', 'https://kwy404.github.io/edgegoat/'],
  ['cookieowl', 'https://kwy404.github.io/cookieowl/'],
  ['a11ymedic', 'https://kwy404.github.io/a11ymedic/'],
  ['fontsketch', 'https://kwy404.github.io/fontsketch/'],
  ['kastor', 'https://kwy404.github.io/kastor/'],
];

// Forced dark browsers (Opera GX, Chromium auto dark, Samsung Internet) repaint
// light pages unless the page says "only light" or "only dark". This keeps the
// meta tag and the inline color-scheme in step with the resolved theme.
export const CS_FORCE = `<script>/*cs-force*/(function(){var r=document.documentElement,q=matchMedia('(prefers-color-scheme: light)');function t(){var a=r.getAttribute('data-theme');if(a==='light'||a==='dark')return a;return q.matches?'light':'dark'}function p(){var c='only '+t(),m=document.querySelectorAll('meta[name=color-scheme]'),i;if(r.style.colorScheme!==c)r.style.colorScheme=c;if(!m.length&&document.head){var n=document.createElement('meta');n.name='color-scheme';document.head.appendChild(n);m=[n]}for(i=0;i<m.length;i++)if(m[i].content!==c)m[i].content=c}var z=document.createElement('style');z.textContent=':root[data-theme=light],:root.light{color-scheme:only light!important}:root[data-theme=dark],:root.dark{color-scheme:only dark!important}';(document.head||r).appendChild(z);p();new MutationObserver(p).observe(r,{attributes:true,attributeFilter:['data-theme','style']});if(q.addEventListener)q.addEventListener('change',p);document.addEventListener('DOMContentLoaded',p)})();</script>`;

// The theme-color metas carry media queries for the system theme; this makes
// them follow the theme picked with the toggle as well.
export const THEME_COLOR_SYNC = `<script>(function(){var r=document.documentElement,m=document.querySelectorAll('meta[name="theme-color"]'),c=[],d,l,i;for(i=0;i<m.length;i++){c.push(m[i].content);var q=m[i].media||"";if(/dark/.test(q))d=m[i].content;else if(/light/.test(q))l=m[i].content}function s(){var t=r.getAttribute("data-theme");for(var j=0;j<m.length;j++)m[j].content=t==="dark"&&d?d:t==="light"&&l?l:c[j]}s();new MutationObserver(s).observe(r,{attributes:true,attributeFilter:["data-theme"]})})();</script>`;

const THEME_SNIPPET = `<script>(function(){try{var t=localStorage.getItem('voodoo:theme');if(t&&t.charAt(0)==='"')t=JSON.parse(t);var r=document.documentElement;if(t==='light'||t==='dark'){r.setAttribute('data-theme',t);r.style.colorScheme='only '+t}else{r.removeAttribute('data-theme')}}catch(e){}})();</script>`;

// First visit to the English home: go to the visitor's language if the site
// has it. A choice made with the switcher is remembered and always wins.
const LANG_REDIRECT = `<script>(function(){try{if(localStorage.getItem('ik:lang'))return;var l=(navigator.languages&&navigator.languages[0]||navigator.language||'').toLowerCase().slice(0,2);localStorage.setItem('ik:lang',l==='pt'||l==='es'||l==='ja'?l:'en');if(l==='pt'||l==='es'||l==='ja')location.replace(l+'/'+location.hash)}catch(e){}})();</script>`;

/** The document head. The installkite block is injected later (the site installs itself). */
export function head(p) {
  const T = p.T;
  const R = p.root || '';
  const url = SITE + (p.path || '');
  const ld = p.jsonld ? `\n<script type="application/ld+json">\n${JSON.stringify(p.jsonld, null, 2)}\n</script>` : '';
  // Page modules that register Voodoo globals start Voodoo themselves (data-start-later).
  const extra = (p.scripts || []).map((s) => `\n<script type="module" src="${R}${s}?v=${assetVersion()}" data-start-later></script>`).join('');
  const alts = p.alternates
    ? `${Object.entries(p.alternates)
        .map(([l, path]) => `\n<link rel="alternate" hreflang="${strings(l).htmlLang}" href="${SITE}${path}">`)
        .join('')}\n<link rel="alternate" hreflang="x-default" href="${SITE}${p.alternates.en}">`
    : '';
  const ogAlts = p.alternates
    ? Object.keys(p.alternates)
        .filter((l) => l !== T.lang)
        .map((l) => `\n<meta property="og:locale:alternate" content="${strings(l).ogLocale}">`)
        .join('')
    : '';
  return `<!doctype html>
<html lang="${T.htmlLang}">
<head>${CS_FORCE}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
${THEME_SNIPPET}${p.redirect ? `\n${LANG_REDIRECT}` : ''}
<script src="${R}seasons.js?v=${assetVersion()}"></script>
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}${alts}
<meta name="author" content="Alexandre Kohler">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="installkite">
<meta property="og:locale" content="${T.ogLocale}">${ogAlts}
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(T.meta.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${SITE}og.png">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${MONSOON_CSS}">
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${R}site.css?v=${assetVersion()}">
<script src="${VOODOO_JS}" data-manual defer></script>
<script type="module" src="${R}site.js?v=${assetVersion()}"></script>${extra}${ld}
</head>`;
}

/** Strings the browser scripts need, as a JSON island read by site.js. */
function clientStrings(T) {
  const c = T.chrome;
  const data = {
    lang: T.lang,
    kinds: c.kinds,
    copied: c.copied,
    season: c.season,
    seasonOn: c.seasonOn,
    seasonOff: c.seasonOff,
    seasonNames: c.seasonNames,
    ba: { sayBefore: T.ba.sayBefore, sayAfter: T.ba.sayAfter },
    offline: { sayCut: T.offline.sayCut, sayTied: T.offline.sayTied, saySpecials: T.offline.saySpecials },
  };
  return `<script type="application/json" id="ik-strings">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

const NAV = [
  ['demo', '#demo'],
  ['app', 'app/'],
  ['generator', 'generator.html'],
  ['docs', 'docs.html'],
  ['guides', 'guides.html'],
];

/** A link to the home of the current language, with an anchor. */
const homeLink = (p, hash = '') => `${p.home ?? './'}${hash}`;

/** The language switcher: a button and a listbox (Voodoo state, keyboard per WAI-ARIA). */
function langSwitch(p) {
  const T = p.T;
  // Pages that exist only in English switch to the home page of each language.
  const to = p.alternates || HOMES;
  const opts = LANGS.map((l, i) => {
    const S = l === T.lang ? T : strings(l);
    const href = `${p.root || ''}${to[l]}` || './';
    return `<li role="option" id="lang-${l}" class="ik-lang-opt" data-href="${href}" data-lang="${l}" lang="${S.htmlLang}" aria-selected="${l === T.lang}" :class="{ 'is-active': L.active === ${i} }" @click="langGo(${i})" @mousemove="L.active = ${i}"><span class="ik-lang-code">${l.toUpperCase()}</span><span class="ik-lang-name">${esc(S.langName)}</span>${l === T.lang ? icon('check', 'ic ik-lang-check') : ''}</li>`;
  }).join('');
  return `<div class="ik-lang" @keydown.escape="langClose(true)" v-click-outside="langClose()">
      <button type="button" class="ik-icon-btn ik-lang-btn" id="lang-btn" aria-haspopup="listbox" aria-controls="lang-list" :aria-expanded="L.open ? 'true' : 'false'" aria-expanded="false" aria-label="${esc(T.chrome.langAria)}" @click="langToggle()" @keydown.down.prevent="langOpen()" @keydown.up.prevent="langOpen()">${icon('globe')}<span class="ik-lang-now">${T.lang.toUpperCase()}</span></button>
      <ul class="ik-lang-list" id="lang-list" role="listbox" tabindex="-1" aria-label="${esc(T.chrome.lang)}" :aria-activedescendant="'lang-' + ['en', 'pt', 'es', 'ja'][L.active]" v-show="L.open" style="display:none" @keydown.down.prevent="L.active = (L.active + 1) % 4" @keydown.up.prevent="L.active = (L.active + 3) % 4" @keydown.home.prevent="L.active = 0" @keydown.end.prevent="L.active = 3" @keydown.enter.prevent="langGo(L.active)" @keydown.space.prevent="langGo(L.active)" @keydown.tab="langClose()">${opts}</ul>
    </div>`;
}

/** The sticky counter bar with the airmail chevron edge. */
export function topbar(p) {
  const T = p.T;
  const R = p.root || '';
  const links = NAV.map(([key, href]) => `<a href="${key === 'demo' ? homeLink(p, href) : R + href}" class="ik-top-link"${key === p.nav ? ' aria-current="page"' : ''}>${esc(T.chrome.nav[key])}</a>`).join('');
  return `<a href="#main" class="ik-skip">${esc(T.chrome.skip)}</a>
<header class="ik-top" v-data="{ open: false }" @keydown.escape="open = false">
  <div class="wrap ik-top-in">
    <a href="${homeLink(p)}" class="ik-brand" aria-label="${esc(T.chrome.home)}"><img src="${R}assets/mascot-head.svg" width="36" height="36" alt=""><span class="ik-brand-name">install<b>kite</b></span></a>
    <nav id="topnav" class="ik-topnav" :class="{ 'is-open': open }" aria-label="${esc(T.chrome.navAria)}" @click="open = false">${links}</nav>
    <div class="ik-top-right">
      <button type="button" class="ik-install-site" data-installkite-install hidden>${icon('download')}<span>${esc(T.chrome.install)}</span></button>
      <button type="button" class="ik-search-btn" data-search-open v-hotkey="mod+k" aria-haspopup="dialog" aria-label="${esc(T.chrome.searchAria)}">${icon('search')}<span class="ik-search-label">${esc(T.chrome.search)}</span><kbd class="kbd kbd-sm">Ctrl K</kbd></button>
      ${langSwitch(p)}
      <a class="ik-icon-btn ik-hide-sm" href="https://github.com/sponsors/kwy404" rel="noopener" aria-label="Sponsor" title="Sponsor"><svg class="ic" viewBox="0 0 24 24" style="fill:#ea4aaa;stroke:none" aria-hidden="true" focusable="false"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.2 0 4 1.2 5.4 3.1 1.4-1.9 3.2-3.1 5.4-3.1 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></a><a href="${GITHUB}" class="ik-icon-btn ik-hide-sm" aria-label="${esc(T.chrome.github)}">${icon('github')}</a>
      <button type="button" class="ik-icon-btn ik-theme-btn" v-theme-toggle aria-label="${esc(T.chrome.theme)}" title="${esc(T.chrome.theme)}">${icon('sun', 'ic ti-light')}${icon('moon', 'ic ti-dark')}</button>
      <button type="button" class="ik-icon-btn ik-nav-btn" aria-controls="topnav" :aria-expanded="open ? 'true' : 'false'" aria-expanded="false" @click="open = !open" aria-label="${esc(T.chrome.menu)}">${icon('menu')}</button>
    </div>
  </div>
</header>`;
}

/** The Ctrl K search dialog, filled by site.js from search.json (or search-<lang>.json). */
export function searchDialog(T) {
  const c = T.chrome;
  return `<dialog id="search" class="modal modal-top ik-search-dlg" aria-label="${esc(c.searchAria)}">
  <div class="command-palette" v-data="{ q: '', sel: 0 }" @keydown.down.prevent="sel = Math.min(sel + 1, hits(q, S.ready).length - 1)" @keydown.up.prevent="sel = Math.max(sel - 1, 0)" @keydown.enter.prevent="go(q, sel)">
    <label class="command-palette-search">${icon('search')}<input id="search-input" class="command-palette-input" v-model="q" @input="sel = 0" placeholder="${esc(c.searchPlaceholder)}" autocomplete="off" spellcheck="false" aria-label="${esc(c.search)}" aria-controls="search-results"></label>
    <div id="search-results" class="command-palette-list" role="listbox" aria-label="${esc(c.searchResults)}">
      <p class="command-palette-heading" v-if="!q">${esc(c.searchSuggest)}</p>
      <a v-for="(r, i) in hits(q, S.ready)" :key="r.url" :href="link(r.url)" class="command-palette-item" role="option" :aria-selected="i === sel ? 'true' : 'false'" @mouseenter="sel = i"><span class="ik-hit-kind" v-text="kind(r.kind)"></span><span class="ik-hit-text"><span class="ik-hit-title" v-text="r.title"></span><span class="ik-hit-sub" v-text="r.sub"></span></span></a>
      <p class="command-palette-empty" v-if="q && !hits(q, S.ready).length">${esc(c.searchEmpty)}</p>
    </div>
    <div class="command-palette-footer"><span><kbd class="kbd kbd-xs">Enter</kbd> ${esc(c.searchOpen)}</span><span><kbd class="kbd kbd-xs">Esc</kbd> ${esc(c.searchClose)}</span></div>
  </div>
  <form method="dialog" class="modal-backdrop"><button aria-label="${esc(c.closeSearch)}">${esc(c.searchClose)}</button></form>
</dialog>`;
}

/** The airmail chevron strip used as a section edge. */
export const chevrons = (cls = '') => `<div class="ik-chevrons ${cls}" aria-hidden="true"></div>`;

/** Skye carrying her letter in the margin of wide screens; site.js flies her. */
function skyeLayer(R) {
  return `<div class="ik-fly" aria-hidden="true"><svg class="ik-fly-path" width="100%" height="100%" focusable="false"><path d="M0 0"/></svg><img class="ik-fly-kite" src="${R}assets/mascot-head.svg" width="60" height="60" alt=""></div>`;
}

/** The footer: the post office counter, the same on every page. */
export function footer(p) {
  const T = p.T;
  const R = p.root || '';
  const f = T.foot;
  const en = T.lang !== 'en' ? ` <small class="ik-en-tag">${esc(T.chrome.englishOnly)}</small>` : '';
  const guides = GUIDES.map((g) => `<li><a href="${R}${g.slug}.html"${T.lang !== 'en' ? ' hreflang="en"' : ''}>${esc(T.lang === 'en' ? g.short : T.guides.items[g.slug].title)}</a></li>`).join('');
  const more = MORE.map(([n, u]) => `<li><a href="${u}">${n}</a><small>${esc(f.moreDesc[n])}</small></li>`).join('');
  const built = esc(f.built)
    .replace('$monsoon', '<a href="https://github.com/kwy404/monsoon">Monsoon</a>')
    .replace('$voodoo', '<a href="https://github.com/kwy404/Voodoo.js">Voodoo.js</a>')
    .replace('$glyphfox', '<a href="https://github.com/kwy404/glyphfox">glyphfox</a>');
  return `<footer class="ik-foot">
  ${chevrons()}
  <div class="wrap">
    <div class="ik-foot-grid">
      <div class="ik-foot-about">
        <a href="${homeLink(p)}" class="ik-brand"><img src="${R}assets/mascot-head.svg" width="44" height="44" alt="" loading="lazy"><span class="ik-brand-name">install<b>kite</b></span></a>
        <p>${esc(f.about)}</p>
        <p class="ik-foot-links"><a href="${GITHUB}">${icon('github')}GitHub</a><a href="${NPM}">${icon('npm')}npm</a><a href="${GITHUB}/blob/main/CHANGELOG.md">${icon('book')}${esc(f.changelog)}</a></p>
      </div>
      <nav aria-labelledby="f-tool"><h2 id="f-tool" class="ik-foot-title">${esc(f.tool)}</h2><ul>
        <li><a href="${homeLink(p, '#demo')}">${esc(f.links.demo)}</a></li><li><a href="${R}app/">${esc(f.links.app)}</a>${en}</li><li><a href="${homeLink(p, '#what')}">${esc(f.links.what)}</a></li><li><a href="${R}generator.html">${esc(f.links.generator)}</a>${en}</li><li><a href="${R}docs.html">${esc(f.links.docs)}</a>${en}</li><li><a href="${R}docs.html#recipes">${esc(f.links.recipes)}</a>${en}</li><li><a href="${R}docs.html#doctor">${esc(f.links.doctor)}</a></li><li><a href="${homeLink(p, '#faq')}">${esc(f.links.faq)}</a></li>
      </ul></nav>
      <nav aria-labelledby="f-guides"><h2 id="f-guides" class="ik-foot-title">${esc(f.guides)}${en}</h2><ul>${guides}</ul></nav>
      <nav aria-labelledby="f-more"><h2 id="f-more" class="ik-foot-title">${esc(f.more)}</h2><ul class="ik-foot-more">${more}</ul></nav>
    </div>
    <div class="ik-foot-bottom">
      <p class="ik-foot-made">${esc(f.madeBy)} <a href="${AUTHOR_GH}" rel="me noopener">Alexandre Kohler</a><a href="${AUTHOR_GH}" class="ik-foot-ic" rel="me noopener" aria-label="${esc(f.ghAria)}">${icon('github')}</a><a href="${AUTHOR_IN}" class="ik-foot-ic" rel="me noopener" aria-label="${esc(f.inAria)}">${icon('linkedin')}</a></p>
      <p>${built}</p>
    </div>
  </div>
</footer>`;
}

/** Wraps a page body with the shared chrome. */
export function page(p, body) {
  const T = p.T || strings('en');
  const q = { ...p, T };
  return `${head(q)}
<body class="antialiased page-${p.kind} lang-${T.lang}">
${sprite()}
${clientStrings(T)}
${topbar(q)}
${skyeLayer(q.root || '')}
<main id="main">
${body}
</main>
${footer(q)}
${searchDialog(T)}
</body>
</html>
`;
}
