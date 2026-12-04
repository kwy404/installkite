// The home page: the airmail post office, in every site language. The hero
// is an airmail envelope with the before and after phone on it: the bakery
// site in a browser tab, the install prompt, the icon landing on the home
// screen, the splash screen and the app in its own window, on a loop. Then
// the stamp sheet lays out every generated part with its real code, and
// "cut the wire" takes the network away while the app keeps working.
import { GITHUB, GUIDES, SITE, VERSION, chevrons, esc, fill } from './layout.mjs';
import { icon, scene, stamp } from './ui.mjs';

/** A string inside a quoted JavaScript expression in an attribute. */
const js = (s) => esc(s).replace(/'/g, "\\'");

/** The FAQ of a language, as [question, answer html] pairs. */
export const faqOf = (T) => T.faq.items;

/** The Acme Bakery page, drawn small: the page inside the browser and the app. */
function miniSite(T) {
  const b = T.ba.breads;
  return `<div class="mini"><div class="mini-bar"><span class="mini-logo"></span><b>Acme Bakery</b><span class="mini-nav"><i></i><i></i><i></i></span></div><div class="mini-hero"><b>${esc(T.ba.fresh)}</b><i></i><i class="short"></i><span class="mini-btn">${esc(T.ba.order)}</span></div><div class="mini-cards"><span style="--b:#e9b872"><em>${esc(b[0])}</em></span><span style="--b:#f2c36b"><em>${esc(b[1])}</em></span><span style="--b:#b9845a"><em>${esc(b[2])}</em></span></div></div>`;
}

/** The before and after: one phone, five screens; site.js moves data-phase. */
function beforeAfter(T, R) {
  const tiles = ['#c9d8f0', '#f3c6cd', '#cfe6d9', '#f6dfa8', '#d9d2ec', '#c9d8f0', '#f3c6cd', '#f6dfa8', '#cfe6d9', '#d9d2ec', '#c9d8f0', '#f3c6cd']
    .map((c, i) => (i === 5 ? '<span class="ba-tile ba-slot"><span class="acme-ic"></span><b>Acme</b><i class="ba-tap"></i></span>' : `<span class="ba-tile" style="--t:${c}"></span>`))
    .join('');
  const status = (cls = '') => `<div class="ba-status ${cls}"><span>9:41</span><span class="ba-sig">${icon('signal')}${icon('battery')}</span></div>`;
  const a = T.ba;
  return `<div class="ba" id="ba" data-phase="site">
  <div class="ba-stage">
    <span class="ba-skye" aria-hidden="true"><img class="art-light" src="${R}assets/mascot.svg" width="240" height="240" alt="" data-season-art="skye"><img class="art-dark" src="${R}assets/mascot-dark.svg" width="240" height="240" alt="" loading="lazy" data-season-art="skye-dark"></span>
    <div class="ba-phone" role="img" aria-label="${esc(a.aria)}">
      <div class="ba-screen" aria-hidden="true">
        <div class="ba-browser">
          ${status()}
          <div class="ba-url"><span class="ba-lock"></span><span>acme-bakery.example</span>${icon('refresh')}</div>
          <div class="ba-page">${miniSite(T)}</div>
          <div class="ba-tools"><i></i><i></i>${icon('upload')}<i class="sq"></i><i class="dots"></i></div>
          <div class="ba-sheet"><span class="acme-ic"></span><b>${esc(a.installQ)}</b><small>acme-bakery.example</small><span class="ba-sheet-btns"><span>${esc(a.cancel)}</span><span class="ba-go">${esc(a.install)}<i class="ba-tap"></i></span></span></div>
        </div>
        <div class="ba-home">
          ${status('ba-status-dark')}
          <div class="ba-grid">${tiles}</div>
          <div class="ba-dock"><i></i><i></i><i></i><i></i></div>
        </div>
        <div class="ba-splash"><span class="acme-ic"></span><b>Acme Bakery</b></div>
        <div class="ba-app">
          ${status('ba-status-app')}
          <div class="ba-appbar"><span class="acme-ic sm"></span><b>Acme Bakery</b></div>
          <div class="ba-page">${miniSite(T)}</div>
          <div class="ba-pill">${icon('check')}${esc(a.opensOffline)}</div>
          <div class="ba-tabs"><span class="on">${esc(a.tabs[0])}</span><span>${esc(a.tabs[1])}</span><span>${esc(a.tabs[2])}</span></div>
        </div>
      </div>
    </div>
  </div>
  <div class="ba-side">
    <button type="button" class="ba-note ba-before" @click="baShow('before')" :aria-pressed="H.ba === 'before' ? 'true' : 'false'" aria-pressed="true">
      <span class="ba-label">${esc(a.beforeLabel)}</span>
      <b>${esc(a.beforeTitle)}</b>
      <small>${esc(a.beforeText)}</small>
    </button>
    <button type="button" class="ba-note ba-after" @click="baShow('after')" :aria-pressed="H.ba === 'after' ? 'true' : 'false'" aria-pressed="false">
      <span class="ba-label">${esc(a.afterLabel)}</span>
      <b>${esc(a.afterTitle)}</b>
      <small>${esc(a.afterText)}</small>
    </button>
    <button type="button" class="ik-btn-ghost ba-play" @click="baToggle()" :aria-label="H.baPlay ? '${js(a.pauseAria)}' : '${js(a.playAria)}'" aria-label="${esc(a.pauseAria)}"><span class="ba-pause" v-show="H.baPlay">${icon('pause')}</span><span class="ba-resume" v-show="!H.baPlay" style="display:none">${icon('play')}</span><span v-text="H.baPlay ? '${js(a.pause)}' : '${js(a.play)}'">${esc(a.pause)}</span></button>
  </div>
</div>`;
}

/** The postage label with the install command and its copy button. */
export function label(T, id) {
  return `<div class="ik-label"><span class="ik-label-tag" aria-hidden="true">$</span><code id="${id}">npx installkite init</code><button type="button" class="ik-label-copy" v-copy-from="#${id}" v-copy-label="${esc(T.chrome.copied)}" aria-label="${esc(T.chrome.copyCmd)}">${icon('copy')}<span>${esc(T.chrome.copy)}</span></button><span class="ik-barcode" aria-hidden="true"></span></div>`;
}

/** A rubber postmark: a ring with a word and a cancellation wave. */
const postmark = (text, cls = '') => `<p class="ik-eyebrow ${cls}"><span class="ik-eyebrow-ring" aria-hidden="true"></span><span>${esc(text)}</span><span class="ik-eyebrow-wave" aria-hidden="true"></span></p>`;

// ---------- The stamp sheet ----------

const PART_SHAPES = {
  sail: '<path class="cut" d="M60 8 L102 44 L60 82 L18 44 Z"/><path class="crease" d="M60 8 V82 M18 44 H102"/>',
  bows: '<rect class="cut" x="14" y="16" width="40" height="28" rx="3"/><rect class="cut" x="66" y="16" width="40" height="28" rx="3"/><rect class="cut" x="40" y="50" width="40" height="28" rx="3"/><path class="crease" d="M14 16 L34 32 L54 16 M66 16 L86 32 L106 16 M40 50 L60 66 L80 50"/>',
  spars: '<circle class="cut" cx="60" cy="30" r="14"/><path class="cut" d="M36 84 Q38 52 60 50 Q82 52 84 84 Z"/><rect class="knot" x="76" y="58" width="26" height="18" rx="3"/><path class="string" d="M76 58 L89 68 L102 58"/>',
  patch: '<rect class="cut" x="22" y="10" width="76" height="70" rx="4"/><path class="crease" d="M34 30 H86 M34 44 H76 M34 58 H66"/><circle class="knot" cx="60" cy="10" r="5"/>',
  bridle: '<rect class="cut" x="14" y="18" width="92" height="56" rx="4"/><path class="crease" d="M14 18 L60 52 L106 18"/><circle class="knot" cx="60" cy="56" r="11"/><path class="string" d="M54 56 h12 M60 50 v12"/>',
  handle: '<circle class="cut" cx="60" cy="46" r="30"/><circle class="knot" cx="60" cy="46" r="12"/><path class="string" d="M60 10 V16 M60 76 V82"/>',
  windsock: '<rect class="cut" x="14" y="14" width="92" height="62" rx="3"/><path class="crease" d="M26 32 H94 M26 46 H94 M26 60 H70"/><path class="string" d="M80 60 l6 6 l12 -14"/>',
};
const PART_TONES = ['blue', 'red', 'green', 'gold', 'red', 'blue', 'green'];

export function partsOf(ctx, T) {
  const size = (path) => (ctx.initFiles.find((f) => f.path === path) || {}).size || '';
  const iconFiles = ctx.initFiles.filter((f) => /icon|favicon|screenshot/.test(f.note) || /^icons\//.test(f.path));
  const P = T.what.parts;
  const n = iconFiles.length;
  return [
    { id: 'manifest', shape: 'sail', file: 'manifest.webmanifest', size: size('manifest.webmanifest') },
    { id: 'icons', shape: 'bows', file: fill(P.icons.file, { n }), size: P.icons.size },
    { id: 'sw', shape: 'spars', file: 'sw.js', size: size('sw.js') },
    { id: 'offline', shape: 'patch', file: 'offline.html', size: size('offline.html') },
    { id: 'head', shape: 'bridle', file: P.head.file, size: P.head.size },
    { id: 'install', shape: 'handle', file: 'installkite.js', size: size('installkite.js') },
    { id: 'update', shape: 'windsock', file: P.update.file, size: P.update.size },
  ].map((p, i) => ({ ...p, name: P[p.id].name, what: P[p.id].what, tone: PART_TONES[i] }));
}

function sheet(ctx, T) {
  const parts = partsOf(ctx, T);
  const W = T.what;
  const pieces = parts
    .map(
      (p, i) => `<button type="button" class="ik-pstamp ik-pstamp-${p.tone}" id="part-btn-${p.id}" @click="pick(${i})" :aria-pressed="H.part === ${i} ? 'true' : 'false'" aria-pressed="${i === 0}" aria-controls="part-panel">
        <span class="ik-pstamp-face">
          <span class="ik-pstamp-top"><span class="ik-pstamp-no">${i + 1}</span><span class="ik-pstamp-val">${esc(p.size)}</span></span>
          <svg class="ik-pstamp-art" viewBox="0 0 120 90" aria-hidden="true" focusable="false">${PART_SHAPES[p.shape]}</svg>
          <span class="ik-pstamp-name">${esc(p.name)}</span>
          <span class="ik-pstamp-file">${esc(p.file)}</span>
        </span>
      </button>`,
    )
    .join('');
  const panels = parts
    .map(
      (p, i) => `<div class="ik-form-detail" v-show="H.part === ${i}"${i ? ' style="display:none"' : ''}>
        <p class="ik-form-head"><span class="ik-pstamp-no">${i + 1}</span><span><b>${esc(p.name)}</b><small>${esc(p.file)}<span aria-hidden="true">, </span>${esc(p.size)}</small></span></p>
        <p class="ik-form-what">${esc(p.what)}</p>
        ${ctx.partFrames[p.id]}
      </div>`,
    )
    .join('');
  const files = ctx.initFiles.map((f) => `<li><span class="ft-name">${esc(f.path)}</span><span class="ft-dots" aria-hidden="true"></span><span class="ft-size">${esc(f.size)}</span></li>`).join('');
  return `<div class="ik-sheet-wrap">
    <div class="ik-stampsheet">
      <div class="ik-stampsheet-head"><p class="ik-stampsheet-title">${esc(W.sheetTitle)}<span>${esc(W.sheetSub)}</span></p><p class="ik-stampsheet-note">${esc(W.sheetNote)}</p></div>
      <div class="ik-pstamps" role="group" aria-label="${esc(W.groupAria)}">${pieces}<p class="ik-postage"><b>${esc(W.postageLabel)}</b>${esc(W.postage)}</p></div>
      <details class="ik-bom"><summary>${icon('inbox')}${esc(fill(W.bom, { n: ctx.initFiles.length }))}${icon('down', 'ic ik-bom-chev')}</summary><ul class="ik-bom-list">${files}</ul></details>
    </div>
    <div class="ik-form" id="part-panel" aria-live="polite"><p class="ik-form-label" aria-hidden="true">${esc(W.formLabel)}</p>${panels}
      <div class="ik-form-nav"><button type="button" class="ik-btn-ghost" @click="pick((H.part + ${parts.length - 1}) % ${parts.length})">${icon('back')}${esc(W.prev)}</button><button type="button" class="ik-btn-ghost" @click="pick((H.part + 1) % ${parts.length})">${esc(W.next)}${icon('arrow')}</button></div>
    </div>
  </div>`;
}

// ---------- Cut the wire ----------

function cutScene(T) {
  const O = T.offline;
  return `<div class="cut-stage" :class="{ 'is-cut': H.cut }">
  <span class="cut-pole cut-pole-l" aria-hidden="true"></span><span class="cut-pole cut-pole-r" aria-hidden="true"></span>
  <svg class="cut-cloud" viewBox="0 0 120 76" aria-hidden="true" focusable="false"><path d="M14 66 a20 20 0 0 1 6 -38 a28 28 0 0 1 52 -6 a22 22 0 0 1 34 22 a16 16 0 0 1 -4 22 Z"/><path class="wifi" d="M46 44 a20 20 0 0 1 28 0 M38 36 a31 31 0 0 1 44 0"/><circle class="wifi-dot" cx="60" cy="52" r="3.5"/></svg>
  <p class="cut-label" aria-hidden="true"><span class="on-label">${esc(O.network)}</span><span class="off-label">${esc(O.noNetwork)}</span></p>
  <svg class="cut-string" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="s-left" pathLength="100" d="M21 41 C22 58 30 64 40 62"/><path class="s-right" pathLength="100" d="M56.5 34 C53 50 47 60 40 62"/></svg>
  <span class="cut-scissors" aria-hidden="true">${icon('scissors')}</span>
  <div class="app-phone">
    <div class="ap-status"><span>9:41</span><span class="ap-net"><span class="net-on">${icon('signal')}${icon('wifi')}</span><span class="net-off">${icon('wifi-off')}</span>${icon('battery')}</span></div>
    <div class="ap-bar"><span class="acme-ic sm"></span><b>Acme Bakery</b></div>
    <div class="ap-tabs" role="tablist" aria-label="${esc(O.pagesAria)}">
      <button type="button" role="tab" :aria-selected="H.page === 'home' ? 'true' : 'false'" aria-selected="true" @click="H.page = 'home'">${esc(O.home)}</button>
      <button type="button" role="tab" :aria-selected="H.page === 'specials' ? 'true' : 'false'" aria-selected="false" @click="H.page = 'specials'">${esc(O.specials)}</button>
    </div>
    <div class="ap-page" v-show="H.page === 'home' || !H.cut">
      <p class="ap-pill" v-show="H.cut" style="display:none">${icon('check')}${esc(O.fromCache)}</p>
      <b class="ap-h" v-text="H.page === 'home' ? '${js(O.fresh)}' : '${js(O.specialsTitle)}'">${esc(O.fresh)}</b>
      <i></i><i></i><i class="short"></i>
      <div class="ap-cards"><span style="--b:#e9b872"></span><span style="--b:#f2c36b"></span></div>
    </div>
    <div class="ap-off" v-show="H.page === 'specials' && H.cut" style="display:none">
      <span class="off-ic"><span class="acme-ic"></span><span class="off-badge">${icon('wifi-off')}</span></span>
      <b>${esc(O.youOffline)}</b>
      <small>${esc(O.offlineText)}</small>
      <span class="off-btn">${icon('refresh')}${esc(O.retry)}</span>
      <span class="off-saved">${esc(O.saved)}</span>
      <span class="off-links"><span>${esc(O.home)}</span><span>${esc(O.menu)}</span></span>
    </div>
  </div>
</div>`;
}

/** The custom switch (a button with role switch) that cuts the wire. */
function cutSwitch(T) {
  const O = T.offline;
  return `<button type="button" class="ik-switch" role="switch" :aria-checked="H.cut ? 'true' : 'false'" aria-checked="false" aria-label="${esc(O.switchAria)}" @click="H.cut = !H.cut; cutChanged()"><span class="ik-switch-track" aria-hidden="true"><span class="ik-switch-thumb">${icon('scissors')}</span></span><span class="ik-switch-text" v-text="H.cut ? '${js(O.switchOff)}' : '${js(O.switchOn)}'">${esc(O.switchOn)}</span></button>`;
}

export function homeBody(ctx, T, R = '') {
  const strategies = T.offline.strategies
    .map(
      (s, i) => `<li class="ik-route"><span class="ik-route-no" aria-hidden="true">${i + 1}</span><div><h3>${esc(s.t)} <span class="ik-route-tag">${esc(s.s)}</span></h3><p>${esc(s.d)}</p><ol class="ik-flow" aria-label="${esc(T.offline.stepsAria)}">${s.flow.map((f) => `<li>${esc(f)}</li>`).join('')}</ol></div></li>`,
    )
    .join('');
  const guides = GUIDES.map((g, i) => {
    const m = ctx.guides.find((x) => x.meta.slug === g.slug).meta;
    const title = T.lang === 'en' ? m.h1 : T.guides.items[g.slug].title;
    const desc = T.lang === 'en' ? m.description : T.guides.items[g.slug].desc;
    const min = /\d+/.exec(m.readTime)[0];
    const en = T.lang === 'en' ? '' : `<span class="ik-en-tag">${esc(T.chrome.englishOnly)}</span>`;
    return `<a href="${R}${g.slug}.html" class="ik-letter"${T.lang !== 'en' ? ' hreflang="en"' : ''}>${stamp(g.icon, { tone: ['red', 'blue', 'green', 'gold'][i % 4], cls: 'ik-letter-stamp' })}<span class="ik-letter-body"><b>${esc(title)}</b><small>${esc(desc)}</small><em>${esc(fill(T.guides.minutes, { n: min }))}${en}</em></span></a>`;
  }).join('');
  const faq = faqOf(T)
    .map(([q, a], i) => `<details class="ik-postcard" name="faq"${i === 0 ? ' open' : ''}><summary><span>${esc(q)}</span>${icon('down', 'ic ik-postcard-chev')}</summary><div class="ik-postcard-body"><p>${a}</p></div></details>`)
    .join('');
  const recipes = ['Plain HTML', 'Vite', 'Next.js', 'Astro', 'WordPress', 'Laravel', 'GitHub Pages', 'Netlify']
    .map((n) => `<li><a class="ik-hole" href="${R}docs.html#recipe-${n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}"><span class="ik-hole-env" aria-hidden="true"></span><span class="ik-hole-label">${n}</span></a></li>`)
    .join('');
  const toolLinks = [['doctor', 'app/', 'red'], ['palette', 'generator.html', 'blue'], ['download', 'docs.html#runtime', 'green']];
  const tools = T.tools.items
    .map((t, i) => {
      const [ic, href, tone] = toolLinks[i];
      const en = T.lang === 'en' ? '' : ` <span class="ik-en-tag">${esc(T.chrome.englishOnly)}</span>`;
      return `<a class="ik-parcel" href="${R}${href}">${stamp(ic, { tone, cls: 'ik-parcel-stamp' })}<span class="ik-parcel-body"><b>${esc(t.t)}</b><small>${t.d}</small><em>${esc(t.cta)}${icon('arrow')}${en}</em></span></a>`;
    })
    .join('');
  const H = T.hero;
  const facts = H.facts.map((f) => `<li>${fill(f, { runtime: esc(ctx.sizes.runtime), tests: ctx.tests })}</li>`).join('');
  return `<section class="ik-hero" id="demo" v-data>
  <div class="ik-hero-sky" aria-hidden="true">
    <svg class="ik-hero-route" viewBox="0 0 1440 600" preserveAspectRatio="none" focusable="false"><path d="M-20 520 C260 380 520 140 900 120 S1340 220 1470 80"/></svg>
    <span class="ik-cloud c1"></span><span class="ik-cloud c2"></span><span class="ik-cloud c3"></span>
    <span class="ik-stars"></span>
  </div>
  <div class="wrap ik-hero-grid">
    <div class="ik-hero-copy">
      ${postmark(H.eyebrow)}
      <h1>${H.h1}</h1>
      <p class="lead">${esc(H.lead)}</p>
      ${label(T, 'hero-cmd')}
      <div class="ik-cta"><a href="#what" class="ik-btn ik-btn-red">${esc(H.ctaWhat)}${icon('arrow')}</a><a href="${R}app/" class="ik-btn ik-btn-line">${icon('doctor')}${esc(H.ctaCheck)}</a></div>
      <ul class="ik-facts">${facts}</ul>
    </div>
    <div class="ik-hero-demo">
      <div class="ik-env" aria-hidden="true">
        <span class="ik-env-avion">${icon('plane')}${esc(H.byAirmail)}</span>
        <span class="ik-env-stamps">${stamp('mail', { tone: 'red' })}${stamp('phone', { tone: 'blue' })}${stamp('wifi-off', { tone: 'green' })}</span>
        <span class="ik-env-postmark"><span>${esc(H.postmark)}</span><span>v${VERSION}</span></span>
      </div>
      ${beforeAfter(T, R)}
    </div>
  </div>
</section>
${chevrons('ik-chevrons-thick')}

<section class="ik-band" id="what">
  <div class="wrap">
    <div class="ik-head ik-head-split">
      <div>
        ${postmark(T.what.eyebrow)}
        <h2>${esc(T.what.h2)}</h2>
        <p class="lead">${T.what.lead}</p>
      </div>
      ${scene('counter', { cls: 'ik-scene ik-scene-head', alt: '', root: R })}
    </div>
    ${sheet(ctx, T)}
    <div class="ik-run">
      <div>
        <h3 class="ik-mini-title">${icon('terminal')}${esc(T.what.runTitle)}</h3>
        <ul class="ik-checks">${T.what.checks.map((c) => `<li>${icon('check')}<span>${c}</span></li>`).join('')}</ul>
      </div>
      ${ctx.frames.init}
    </div>
  </div>
</section>

<section class="ik-band ik-band-night" id="offline">
  <div class="wrap">
    <div class="ik-head">
      ${postmark(T.offline.eyebrow)}
      <h2>${esc(T.offline.h2)}</h2>
      <p class="lead">${esc(T.offline.lead)}</p>
    </div>
    <div class="ik-cut-grid">
      <div class="ik-cut-demo">
        ${cutScene(T)}
        ${cutSwitch(T)}
        <p class="sr-only" aria-live="polite" v-text="H.say"></p>
      </div>
      <ol class="ik-routes">${strategies}</ol>
    </div>
  </div>
</section>

<section class="ik-band" id="tools">
  <div class="wrap">
    <div class="ik-head">
      ${postmark(T.tools.eyebrow)}
      <h2>${esc(T.tools.h2)}</h2>
    </div>
    <div class="ik-parcels">${tools}</div>
  </div>
</section>

<section class="ik-band ik-band-env" id="recipes">
  ${chevrons()}
  <div class="wrap">
    <div class="ik-head ik-head-center">
      ${postmark(T.recipes.eyebrow, 'ik-eyebrow-center')}
      <h2>${esc(T.recipes.h2)}</h2>
      <p class="lead">${esc(T.recipes.lead)}</p>
    </div>
    <ul class="ik-rack">${recipes}</ul>
  </div>
  ${chevrons()}
</section>

<section class="ik-band" id="guides">
  <div class="wrap">
    <div class="ik-head ik-head-split">
      <div>
        ${postmark(T.guides.eyebrow)}
        <h2>${esc(T.guides.h2)}</h2>
        <p class="lead">${esc(T.guides.lead)}</p>
      </div>
      ${scene('pigeonholes', { cls: 'ik-scene ik-scene-head', alt: '', root: R })}
    </div>
    <div class="ik-letters">${guides}</div>
  </div>
</section>

<section class="ik-band ik-band-desk" id="faq">
  <div class="wrap ik-narrow">
    <div class="ik-head ik-head-center">
      ${postmark(T.faq.eyebrow, 'ik-eyebrow-center')}
      <h2>${esc(T.faq.h2)}</h2>
    </div>
    <div class="ik-postcards">${faq}</div>
  </div>
</section>

<section class="ik-band ik-telegram-band">
  <div class="wrap ik-telegram">
    ${scene('airmail', { cls: 'ik-scene ik-telegram-art', alt: '', root: R })}
    <div class="ik-telegram-form">
      <p class="ik-telegram-label">${esc(T.takeoff.label)}</p>
      <h2>${esc(T.takeoff.h2)}</h2>
      <p class="lead">${esc(T.takeoff.lead)}</p>
      ${label(T, 'cta-cmd')}
      <a href="${GITHUB}" class="ik-btn ik-btn-line">${icon('github')}${esc(T.takeoff.star)}</a>
    </div>
  </div>
</section>`;
}

export function homeJsonLd(T, path) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'installkite',
        url: SITE + path,
        inLanguage: T.htmlLang,
        publisher: { '@type': 'Person', name: 'Alexandre Kohler', url: 'https://github.com/kwy404' },
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'installkite',
        description: T.meta.description,
        url: SITE + path,
        codeRepository: GITHUB,
        programmingLanguage: ['TypeScript', 'JavaScript'],
        runtimePlatform: 'Node.js 18 or newer',
        license: 'https://opensource.org/licenses/MIT',
        version: VERSION,
        author: { '@type': 'Person', name: 'Alexandre Kohler', url: 'https://github.com/kwy404', sameAs: ['https://github.com/kwy404', 'https://www.linkedin.com/in/alexandre-silva-173687256/'] },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'installkite',
        description: T.meta.description,
        url: SITE + path,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Windows, macOS, Linux',
        softwareVersion: VERSION,
        license: 'https://opensource.org/licenses/MIT',
        downloadUrl: 'https://www.npmjs.com/package/installkite',
        image: `${SITE}og.png`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'FAQPage',
        inLanguage: T.htmlLang,
        mainEntity: faqOf(T).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
      },
    ],
  };
}
