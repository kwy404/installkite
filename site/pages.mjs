// Guide pages, the guides index and the 404 page, in the post office
// language: letters in pigeonholes, a routing slip table of contents and
// postcards for the questions.
import { GUIDES, SITE, esc } from './layout.mjs';
import { label } from './home.mjs';
import { icon, scene, stamp } from './ui.mjs';

const TONES = ['red', 'blue', 'green', 'gold'];
const eyebrow = (text) => `<p class="ik-eyebrow"><span class="ik-eyebrow-ring" aria-hidden="true"></span><span>${text}</span><span class="ik-eyebrow-wave" aria-hidden="true"></span></p>`;
/** A guide as an airmail letter. */
function letter(g, m) {
  const i = GUIDES.indexOf(g);
  return `<a href="${g.slug}.html" class="ik-letter">${stamp(g.icon, { tone: TONES[i % 4], cls: 'ik-letter-stamp' })}<span class="ik-letter-body"><b>${esc(m.h1)}</b><small>${esc(m.description)}</small><em>${esc(m.readTime)}</em></span></a>`;
}

export const UPDATED = '2026-12-04';
const UPDATED_LABEL = 'December 4, 2026';

export const TOPICS = { install: 'Install', offline: 'Offline', basics: 'Icons' };

function crumbs(items) {
  const lis = items.map(([label, href], i) => (i === items.length - 1 ? `<li><span aria-current="page">${label}</span></li>` : `<li><a href="${href}">${label}</a></li>`)).join('');
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol class="breadcrumbs">${lis}</ol></nav>`;
}

/** Renders one guide from its source: meta and body html. */
export function guideBody(guide, all, T) {
  const { meta } = guide;
  const g = GUIDES.find((x) => x.slug === meta.slug);
  const sections = [...guide.body.matchAll(/<section id="([^"]+)"><h2>([\s\S]*?)<\/h2>/g)].map((m) => [m[1], m[2]]);
  const body = guide.body.replace(/<section id="([^"]+)"><h2>([\s\S]*?)<\/h2>/g, (_, id, h) => `<section id="${id}" class="chapter"><h2><a href="#${id}" class="anchor" aria-hidden="true" tabindex="-1">#</a>${h}</h2>`);
  const toc = [...sections, ['faq', 'Questions'], ['related', 'Keep reading']].map(([id, h]) => `<li><a href="#${id}">${h.replace(/<[^>]+>/g, '')}</a></li>`).join('');
  const faq = meta.faq
    .map((f, i) => `<details class="ik-postcard" name="gfaq"${i === 0 ? ' open' : ''}><summary><span>${f.q}</span>${icon('down', 'ic ik-postcard-chev')}</summary><div class="ik-postcard-body"><p>${f.a}</p></div></details>`)
    .join('');
  const related = meta.related
    .map((slug) => {
      const r = all.find((x) => x.meta.slug === slug);
      return letter(GUIDES.find((x) => x.slug === slug), r.meta);
    })
    .join('');
  const n = GUIDES.findIndex((x) => x.slug === meta.slug) + 1;
  return `<div class="read-progress" aria-hidden="true"></div>
<div class="page-head guide-top">
  <div class="wrap">
    ${crumbs([['installkite', './'], ['Guides', 'guides.html'], [meta.crumb, '']])}
    <header class="guide-head">
      <div>
        ${eyebrow(`${TOPICS[g.topic]} guide, letter ${n} of ${GUIDES.length}`)}
        <h1>${esc(meta.h1)}</h1>
        <p class="lead">${meta.lead}</p>
        <p class="byline"><span>By <a href="https://github.com/kwy404" rel="author">Alexandre Kohler</a></span><span>Updated <time datetime="${UPDATED}">${UPDATED_LABEL}</time></span><span>${meta.readTime}</span></p>
      </div>
      ${scene(g.art, { cls: 'ik-scene guide-art', eager: true })}
    </header>
  </div>
</div>
<div class="wrap read">
  <aside class="read-toc ik-slip" aria-labelledby="toc-title"><p class="side-title" id="toc-title">${stamp(g.icon, { tone: TONES[n - 1], cls: 'side-ic' })}In this letter</p><ol>${toc}</ol></aside>
  <article class="read-main prose-ik">
${body}
    <section id="faq" class="chapter"><h2><a href="#faq" class="anchor" aria-hidden="true" tabindex="-1">#</a>Questions</h2><div class="ik-postcards">${faq}</div></section>
    <aside class="guide-cta" aria-label="Get started" v-data>
      <img src="assets/mascot.svg" width="104" height="104" alt="" loading="lazy">
      <div><h2>Let Skye do the setup</h2><p>Manifest, every icon size, service worker, offline page and head tags, in one command. Free and open source.</p>
      ${label(T, 'cta-cmd')}</div>
    </aside>
    <section id="related" class="chapter"><h2><a href="#related" class="anchor" aria-hidden="true" tabindex="-1">#</a>Keep reading</h2><div class="ik-letters">${related}</div></section>
  </article>
</div>`;
}

/** JSON-LD for a guide: TechArticle, FAQPage and BreadcrumbList. */
export function guideJsonLd(meta) {
  const url = `${SITE}${meta.slug}.html`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: meta.h1,
        description: meta.description,
        url,
        mainEntityOfPage: url,
        image: `${SITE}og.png`,
        datePublished: UPDATED,
        dateModified: UPDATED,
        inLanguage: 'en',
        proficiencyLevel: 'Beginner',
        author: { '@type': 'Person', name: 'Alexandre Kohler', url: 'https://github.com/kwy404', sameAs: ['https://github.com/kwy404', 'https://www.linkedin.com/in/alexandre-silva-173687256/'] },
        publisher: { '@type': 'Person', name: 'Alexandre Kohler', url: 'https://github.com/kwy404' },
        about: { '@type': 'SoftwareApplication', name: 'installkite', url: SITE, applicationCategory: 'DeveloperApplication', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      },
      {
        '@type': 'FAQPage',
        mainEntity: meta.faq.map((f) => ({ '@type': 'Question', name: f.q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'installkite', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}guides.html` },
          { '@type': 'ListItem', position: 3, name: meta.crumb, item: url },
        ],
      },
    ],
  };
}

/** The guides index: a home screen of guides, grouped by topic. */
export function indexBody(guides) {
  const groups = Object.entries(TOPICS)
    .map(([key, name]) => {
      const items = GUIDES.filter((g) => g.topic === key)
        .map((g) => {
          return letter(g, guides.find((x) => x.meta.slug === g.slug).meta);
        })
        .join('');
      return items ? `<section class="ik-rack-row" aria-labelledby="t-${key}"><h2 id="t-${key}"><span class="ik-rack-label">${name}</span></h2><div class="ik-letters">${items}</div></section>` : '';
    })
    .join('');
  return `<div class="page-head">
  <div class="wrap page-head-in">
    <div>
      ${crumbs([['installkite', './'], ['Guides', '']])}
      ${eyebrow('The pigeonholes')}
      <h1>Guides to installable, offline websites</h1>
      <p class="lead">Short reads on how installing works: the checklist browsers use, iPhone and iPad, offline pages and icons. Each one shows the code and what installkite does for you.</p>
    </div>
    ${scene('pigeonholes', { cls: 'ik-scene head-art', eager: true })}
  </div>
</div>
<div class="wrap guides-page">${groups}</div>`;
}

export function indexJsonLd(guides) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'installkite guides',
        url: `${SITE}guides.html`,
        hasPart: guides.map((g) => ({ '@type': 'TechArticle', headline: g.meta.h1, url: `${SITE}${g.meta.slug}.html` })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'installkite', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}guides.html` },
        ],
      },
    ],
  };
}

export function notFoundBody() {
  return `<section class="nf">
  <div class="wrap nf-in">
    ${scene('lost', { cls: 'ik-scene nf-art', eager: true })}
    <div>
      ${eyebrow('Error 404, return to sender')}
      <h1>This letter lost its address</h1>
      <p class="lead">There is no page at this address. It may have moved, or the link has a typo. Skye will fly you back.</p>
      <div class="ik-cta"><a href="./" class="ik-btn ik-btn-red">${icon('back')}Back home</a><a href="guides.html" class="ik-btn ik-btn-line">${icon('book')}Browse the guides</a><button type="button" class="ik-btn ik-btn-ghostline" data-search-open>${icon('search')}Search</button></div>
    </div>
  </div>
</section>`;
}
