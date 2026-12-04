// The airmail post office scenes for the site (480 x 320 each), drawn by
// hand in SVG: a day counter (light) and the night mail sorting office
// under green banker's lamps (dark). scripts/build-art.mjs writes them to
// assets/art/light/ and assets/art/dark/.
import { skye } from './art.mjs';

const PAL = {
  light: {
    dark: false,
    sky1: '#d7e3f3',
    sky2: '#f4efe4',
    wall: '#e4ebf4',
    paper: '#fbfcfe',
    paper2: '#eef2f8',
    kraft: '#e6d6b8',
    kraftDeep: '#c9ad80',
    wood: '#c99d6e',
    woodDeep: '#9a6f47',
    ink: '#18213a',
    line: '#18213a',
    inkSoft: '#56607a',
    red: '#c62a3f',
    redSoft: '#e0455a',
    blue: '#2350a8',
    blueSoft: '#7fa6ee',
    green: '#2c7a56',
    greenSoft: '#7fbf9c',
    gold: '#e3a72b',
    glass: '#ffffff',
    shade: '24 33 58',
    shadeO: 0.2,
    lampOn: false,
  },
  dark: {
    dark: true,
    sky1: '#0b111c',
    sky2: '#18233a',
    wall: '#141e2e',
    paper: '#e3e8f1',
    paper2: '#c9d2e0',
    kraft: '#8a7556',
    kraftDeep: '#6b583e',
    wood: '#5b4433',
    woodDeep: '#3d2c20',
    ink: '#0a101c',
    line: '#b8c2d6',
    inkSoft: '#8792ab',
    red: '#e2475c',
    redSoft: '#ff7183',
    blue: '#4f7fe0',
    blueSoft: '#8fb0ff',
    green: '#3f9a72',
    greenSoft: '#69c39b',
    gold: '#f4c45a',
    glass: '#cfe0ff',
    shade: '0 0 0',
    shadeO: 0.45,
    lampOn: true,
  },
};

let uid = 0;
const nid = (n) => `${n}${++uid}`;

/** The frame every scene is drawn in: defs for shadows, chevrons and glow. */
function plate(p, title, draw) {
  const c = { s: nid('s'), t: nid('t'), chev: nid('c'), bg: nid('g'), glow: nid('l'), grain: nid('n') };
  const defs = `<defs>
    <filter id="${c.s}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="rgb(${p.shade})" flood-opacity="${p.shadeO}"/></filter>
    <filter id="${c.t}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.2" flood-color="rgb(${p.shade})" flood-opacity="${p.shadeO + 0.05}"/></filter>
    <pattern id="${c.chev}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="${p.paper}"/><rect width="4.5" height="14" fill="${p.red}"/><rect x="7" width="4.5" height="14" fill="${p.blue}"/></pattern>
    <linearGradient id="${c.bg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient>
    <radialGradient id="${c.glow}"><stop offset="0" stop-color="${p.gold}" stop-opacity=".55"/><stop offset="1" stop-color="${p.gold}" stop-opacity="0"/></radialGradient>
  </defs>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="${title}">
  <title>${title}</title>
  ${defs}
  <rect width="480" height="320" rx="22" fill="url(#${c.bg})"/>
  ${draw(c)}
</svg>
`;
}

/** An airmail envelope, w by h, with its chevron border, centered at (x, y). */
function envelope(p, c, x, y, w, h, { rot = 0, stamp = p.red, flap = true, postmark = true, lines = true, filter = c.s } = {}) {
  const b = Math.max(4, w * 0.035);
  const sw = w * 0.17;
  return `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#${filter})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3" fill="url(#${c.chev})"/>
    <rect x="${-w / 2 + b}" y="${-h / 2 + b}" width="${w - 2 * b}" height="${h - 2 * b}" rx="2" fill="${p.paper}"/>
    ${flap ? `<path d="M${-w / 2 + b} ${-h / 2 + b} L0 ${h * 0.08} L${w / 2 - b} ${-h / 2 + b}" fill="none" stroke="${p.inkSoft}" stroke-opacity=".35" stroke-width="1.4"/>` : ''}
    ${stampShape(p, w / 2 - b - sw * 0.62, -h / 2 + b + sw * 0.7, sw, sw * 1.18, stamp)}
    ${postmark ? `<g transform="translate(${w / 2 - b - sw * 1.45} ${-h / 2 + b + sw * 0.78})" fill="none" stroke="${p.ink}" stroke-opacity=".55" stroke-width="1.3"><circle r="${sw * 0.48}"/><circle r="${sw * 0.34}" stroke-dasharray="2 2"/><path d="M${sw * 0.55} ${-sw * 0.2} q${sw * 0.15} -${sw * 0.12} ${sw * 0.3} 0 t${sw * 0.3} 0 t${sw * 0.3} 0 M${sw * 0.55} 0 q${sw * 0.15} -${sw * 0.12} ${sw * 0.3} 0 t${sw * 0.3} 0 t${sw * 0.3} 0 M${sw * 0.55} ${sw * 0.2} q${sw * 0.15} -${sw * 0.12} ${sw * 0.3} 0 t${sw * 0.3} 0 t${sw * 0.3} 0"/></g>` : ''}
    ${lines ? `<path d="M${-w * 0.14} ${h * 0.12} h${w * 0.4} M${-w * 0.14} ${h * 0.24} h${w * 0.34} M${-w * 0.14} ${h * 0.36} h${w * 0.24}" stroke="${p.ink}" stroke-opacity=".55" stroke-width="${Math.max(1.6, w * 0.014)}" stroke-linecap="round"/>` : ''}
  </g>`;
}

/** A perforated postage stamp centered at (x, y), with a tiny kite in it. */
function stampShape(p, x, y, w, h, color, { glyph = 'kite' } = {}) {
  const r = Math.max(1, w * 0.06);
  const inner = glyph === 'kite'
    ? `<path d="M0 ${-h * 0.22} L${w * 0.2} 0 L0 ${h * 0.22} L${-w * 0.2} 0 Z" fill="${p.paper}" fill-opacity=".92"/><path d="M0 ${h * 0.22} q${w * 0.06} ${h * 0.08} 0 ${h * 0.14}" stroke="${p.paper}" stroke-width="${Math.max(0.8, w * 0.03)}" fill="none"/>`
    : glyph;
  return `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${p.paper}"/>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="none" stroke="${p.paper2}" stroke-width="${r * 1.6}" stroke-dasharray="0.01 ${r * 2.6}" stroke-linecap="round"/>
    <rect x="${-w / 2 + w * 0.12}" y="${-h / 2 + w * 0.12}" width="${w * 0.76}" height="${h - w * 0.24}" fill="${color}"/>
    ${inner}
  </g>`;
}

/** A banker's lamp: brass stem, green shade, and a pool of light at night. */
function lamp(p, c, x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${p.lampOn ? `<ellipse cx="0" cy="56" rx="120" ry="60" fill="url(#${c.glow})"/>` : ''}
    <rect x="-3" y="10" width="6" height="40" fill="${p.gold}"/>
    <ellipse cx="0" cy="52" rx="20" ry="5" fill="${p.woodDeep}"/>
    <path d="M-34 14 Q-30 -4 0 -6 Q30 -4 34 14 Z" fill="${p.green}"/>
    <path d="M-28 6 Q-22 -2 -6 -4" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="-34" y="12" width="68" height="4" rx="2" fill="${p.gold}"/>
    ${p.lampOn ? `<path d="M-30 16 L-60 60 H60 L30 16 Z" fill="${p.gold}" fill-opacity=".12"/>` : ''}
  </g>`;
}

/** Rubber stamp on its handle. */
function rubberStamp(p, x, y, s = 1, color = p.red) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-34" rx="9" ry="9" fill="${p.woodDeep}"/>
    <rect x="-4" y="-28" width="8" height="18" fill="${p.wood}"/>
    <rect x="-16" y="-12" width="32" height="10" rx="2" fill="${p.wood}"/>
    <rect x="-16" y="-2" width="32" height="5" fill="${color}"/>
  </g>`;
}

function stars(p, list) {
  if (!p.dark) return '';
  return list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff4dc" fill-opacity=".8"/>`).join('');
}

function cloud(p, x, y, s, o = 0.9) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${p.dark ? '#24324a' : '#ffffff'}" fill-opacity="${o}"><ellipse cx="0" cy="0" rx="34" ry="12"/><circle cx="-10" cy="-8" r="13"/><circle cx="10" cy="-10" r="16"/></g>`;
}

/** Rooftops of a small town, for the flight and the telegraph. */
function roofs(p, y) {
  const fill = p.dark ? '#1c2840' : '#b9c8de';
  const fill2 = p.dark ? '#243352' : '#a3b5d0';
  const win = p.dark ? p.gold : '#e8eef7';
  return `<path d="M0 ${y} V${y - 24} L22 ${y - 44} L44 ${y - 24} V${y - 30} H70 V${y - 58} L92 ${y - 76} L114 ${y - 58} V${y - 20} H138 V${y - 40} H176 V${y - 64} L196 ${y - 80} L216 ${y - 64} V${y - 28} H250 V${y - 50} L274 ${y - 68} L298 ${y - 50} V${y - 26} H330 V${y - 46} H372 V${y - 70} L392 ${y - 86} L412 ${y - 70} V${y - 30} H440 V${y - 52} L460 ${y - 66} L480 ${y - 52} V${y} Z" fill="${fill}"/>
    <path d="M0 ${y} V${y - 12} H60 V${y - 22} H120 V${y - 14} H200 V${y - 26} H300 V${y - 12} H400 V${y - 20} H480 V${y} Z" fill="${fill2}"/>
    ${[[86, y - 52], [190, y - 54], [268, y - 42], [386, y - 58], [454, y - 42], [150, y - 30], [342, y - 36]].map(([wx, wy]) => `<rect x="${wx}" y="${wy}" width="8" height="10" rx="1" fill="${win}" fill-opacity="${p.dark ? 0.85 : 0.9}"/>`).join('')}`;
}

const SCENES = {
  counter: {
    title: 'The post office counter: Skye stamps a stack of airmail letters under a desk lamp',
    draw: (p, c) => `
      <rect x="0" y="0" width="480" height="200" rx="22" fill="${p.wall}"/>
      ${[0, 1, 2, 3, 4].map((i) => `<rect x="${300 + (i % 3) * 52}" y="${28 + Math.floor(i / 3) * 44}" width="46" height="38" rx="2" fill="${p.dark ? '#1b2639' : '#d4deeb'}"/>`).join('')}
      ${envelope(p, c, 324, 46, 34, 22, { postmark: false, lines: false, filter: c.t })}
      ${envelope(p, c, 428, 50, 30, 20, { stamp: p.green, postmark: false, lines: false, filter: c.t })}
      ${envelope(p, c, 378, 92, 32, 21, { stamp: p.blue, postmark: false, lines: false, filter: c.t })}
      <rect x="0" y="196" width="480" height="124" fill="${p.wood}"/>
      <rect x="0" y="196" width="480" height="10" fill="${p.woodDeep}"/>
      <path d="M0 236 H480 M0 272 H480" stroke="${p.woodDeep}" stroke-opacity=".35" stroke-width="2"/>
      ${lamp(p, c, 90, 128, 1.15)}
      ${envelope(p, c, 250, 238, 170, 104, { rot: -6 })}
      ${envelope(p, c, 236, 222, 170, 104, { rot: 3, stamp: p.blue })}
      ${envelope(p, c, 246, 206, 170, 104, { rot: -2, stamp: p.green })}
      ${rubberStamp(p, 400, 238, 1.4)}
      <g transform="translate(380 270) rotate(-8)" fill="none" stroke="${p.red}" stroke-width="2.4" stroke-opacity=".8"><circle r="22"/><circle r="15"/><path d="M-12 0 H12"/></g>
      ${skye(132, 214, 0.42)}
      <path d="M150 238 C170 262 192 252 206 240" fill="none" stroke="${p.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>`,
  },
  pigeonholes: {
    title: 'A wooden pigeonhole rack, each slot holding a letter, with Skye reading the labels',
    draw: (p, c) => {
      const cells = [];
      const colors = [p.red, p.blue, p.green, p.gold];
      for (let r = 0; r < 3; r++) {
        for (let k = 0; k < 5; k++) {
          const x = 56 + k * 74;
          const y = 40 + r * 72;
          const has = (r * 5 + k) % 3 !== 1;
          cells.push(`<rect x="${x}" y="${y}" width="66" height="62" fill="${p.dark ? '#0d1420' : '#efe4cf'}"/>
            <rect x="${x}" y="${y}" width="66" height="8" fill="${p.woodDeep}" fill-opacity=".35"/>
            ${has ? envelope(p, c, x + 33, y + 40, 52, 32, { rot: ((r + k) % 3) - 1, stamp: colors[(r + k) % 4], postmark: false, lines: false, filter: c.t }) : ''}
            <rect x="${x + 18}" y="${y + 64}" width="30" height="9" rx="1.5" fill="${p.paper}" stroke="${p.woodDeep}" stroke-width="1"/>`);
        }
      }
      return `
      ${p.lampOn ? `<ellipse cx="240" cy="150" rx="260" ry="150" fill="url(#${c.glow})" opacity=".5"/>` : ''}
      <rect x="44" y="28" width="392" height="234" rx="6" fill="${p.wood}" filter="url(#${c.s})"/>
      ${cells.join('')}
      <rect x="30" y="262" width="420" height="14" rx="3" fill="${p.woodDeep}"/>
      <rect x="0" y="276" width="480" height="44" fill="${p.dark ? '#101827' : '#d6dfeb'}"/>
      ${skye(402, 250, 0.36)}
      <path d="M418 268 C430 290 446 296 460 300" fill="none" stroke="${p.inkSoft}" stroke-width="1.5"/>`;
    },
  },
  airmail: {
    title: 'Skye flies an airmail letter over the rooftops toward a phone home screen',
    draw: (p, c) => `
      ${stars(p, [[40, 40, 1.4], [120, 26, 1], [210, 54, 1.2], [330, 30, 1.6], [430, 60, 1.1], [270, 90, 1]])}
      ${p.dark ? `<circle cx="402" cy="64" r="26" fill="#fff4dc"/><circle cx="414" cy="56" r="24" fill="${p.sky1}"/>` : `<circle cx="402" cy="64" r="28" fill="#ffd98a"/><circle cx="402" cy="64" r="40" fill="#ffd98a" fill-opacity=".3"/>`}
      ${cloud(p, 96, 70, 1.1)}
      ${cloud(p, 300, 120, 0.8, 0.8)}
      <path d="M40 250 C120 150 220 120 330 96" fill="none" stroke="${p.inkSoft}" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>
      ${roofs(p, 320)}
      <g transform="translate(420 236) rotate(8)" filter="url(#${c.s})"><rect x="-30" y="-56" width="60" height="112" rx="10" fill="${p.ink}"/><rect x="-26" y="-50" width="52" height="100" rx="7" fill="${p.dark ? '#22304a' : '#e8eef7'}"/>${[0, 1, 2].map((r) => [0, 1, 2].map((k) => `<rect x="${-20 + k * 15}" y="${-40 + r * 18}" width="11" height="11" rx="3" fill="${[p.red, p.blue, p.green, p.gold][(r + k) % 4]}" fill-opacity="${r === 1 && k === 1 ? 0 : 0.85}"/>`).join('')).join('')}<rect x="-5" y="-22" width="11" height="11" rx="3" fill="none" stroke="${p.inkSoft}" stroke-dasharray="2 2"/></g>
      ${skye(250, 124, 0.62)}
      <path d="M264 154 C282 172 300 176 316 182" fill="none" stroke="${p.inkSoft}" stroke-width="1.6" stroke-linecap="round"/>
      ${envelope(p, c, 330, 186, 60, 38, { rot: 10, postmark: false })}`,
  },
  loupe: {
    title: 'A sheet of app icon stamps in every size, looked at through a brass loupe',
    draw: (p, c) => {
      const sizes = [[60, 60, 56], [128, 60, 44], [184, 60, 36], [232, 60, 30], [60, 132, 44], [116, 132, 36], [164, 132, 30], [206, 132, 24]];
      const colors = [p.blue, p.red, p.green, p.gold];
      return `
      ${lamp(p, c, 400, 36, 0.8)}
      <rect x="30" y="26" width="270" height="250" rx="3" fill="${p.paper}" filter="url(#${c.s})" transform="rotate(-3 165 150)"/>
      <g transform="rotate(-3 165 150)">
        ${sizes.map(([x, y, s], i) => stampShape(p, x + s / 2, y + s / 2, s, s * 1.15, colors[i % 4])).join('')}
        <text x="54" y="250" font-family="Courier New, monospace" font-size="13" fill="${p.inkSoft}">48 72 96 128 192 512 px</text>
        <path d="M44 218 H286" stroke="${p.inkSoft}" stroke-opacity=".4" stroke-dasharray="4 4"/>
      </g>
      <g transform="translate(316 198) rotate(-28)" filter="url(#${c.s})">
        <rect x="-10" y="54" width="20" height="78" rx="7" fill="${p.woodDeep}"/>
        <circle r="62" fill="${p.gold}"/>
        <circle r="52" fill="${p.glass}" fill-opacity="${p.dark ? 0.3 : 0.55}"/>
        <g transform="rotate(28) scale(1.7)">${stampShape(p, 0, 0, 34, 40, p.red)}</g>
        <path d="M-34 -22 A42 42 0 0 1 -6 -44" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>`;
    },
  },
  telegraph: {
    title: 'Telegraph poles with a cut wire, while the post office still hands out the saved letters',
    draw: (p, c) => `
      ${stars(p, [[30, 30, 1.2], [180, 40, 1], [300, 22, 1.4], [440, 36, 1]])}
      ${cloud(p, 140, 60, 0.9, 0.7)}
      <rect x="0" y="236" width="480" height="84" fill="${p.dark ? '#152033' : '#cbd8e8'}"/>
      ${[40, 200].map((x) => `<rect x="${x - 4}" y="70" width="8" height="170" fill="${p.woodDeep}"/><rect x="${x - 26}" y="82" width="52" height="7" rx="2" fill="${p.wood}"/>${[-20, 0, 20].map((d) => `<circle cx="${x + d}" cy="80" r="3.4" fill="${p.glass}" stroke="${p.inkSoft}"/>`).join('')}`).join('')}
      <path d="M40 80 Q120 104 196 80" fill="none" stroke="${p.line}" stroke-width="1.8"/>
      <path d="M200 80 Q226 88 240 104 Q246 116 238 130" fill="none" stroke="${p.line}" stroke-width="1.8"/>
      <path d="M232 138 l10 -4 M236 128 l8 6" stroke="${p.red}" stroke-width="2.6" stroke-linecap="round"/>
      <g filter="url(#${c.s})">
        <rect x="280" y="120" width="170" height="130" fill="${p.dark ? '#1f2c44' : '#f3e7d1'}"/>
        <path d="M268 124 L365 74 L462 124 Z" fill="${p.red}"/>
        <rect x="274" y="120" width="182" height="10" fill="${p.redSoft}"/>
        <rect x="300" y="146" width="56" height="104" fill="${p.ink}" fill-opacity=".85"/>
        <rect x="372" y="146" width="60" height="44" fill="${p.lampOn ? p.gold : p.glass}" fill-opacity="${p.lampOn ? 0.85 : 0.7}"/>
        <path d="M402 146 V190 M372 168 H432" stroke="${p.woodDeep}" stroke-width="3"/>
        <rect x="320" y="98" width="90" height="16" rx="2" fill="${p.paper}"/>
        <text x="365" y="110" text-anchor="middle" font-family="Courier New, monospace" font-size="10" font-weight="700" fill="${p.ink}">POSTE RESTANTE</text>
      </g>
      ${envelope(p, c, 328, 268, 70, 44, { rot: -8 })}
      ${envelope(p, c, 400, 270, 70, 44, { rot: 6, stamp: p.green })}
      ${skye(120, 170, 0.4)}`,
  },
  mailbox: {
    title: 'A red pillar box with a phone sized slot, and an iPhone letter on its way in',
    draw: (p, c) => `
      ${p.lampOn ? `<ellipse cx="190" cy="140" rx="200" ry="140" fill="url(#${c.glow})" opacity=".55"/>` : ''}
      <rect x="0" y="262" width="480" height="58" fill="${p.dark ? '#141f31' : '#d2dcea'}"/>
      <g filter="url(#${c.s})">
        <rect x="140" y="104" width="110" height="160" fill="${p.red}"/>
        <path d="M140 108 Q195 40 250 108 Z" fill="${p.red}"/>
        <rect x="132" y="100" width="126" height="14" rx="4" fill="${p.redSoft}"/>
        <rect x="160" y="128" width="70" height="10" rx="5" fill="${p.ink}"/>
        <rect x="164" y="152" width="62" height="40" rx="3" fill="${p.paper}" fill-opacity=".92"/>
        <text x="195" y="168" text-anchor="middle" font-family="Courier New, monospace" font-size="9" font-weight="700" fill="${p.ink}">ADD TO</text>
        <text x="195" y="181" text-anchor="middle" font-family="Courier New, monospace" font-size="9" font-weight="700" fill="${p.ink}">HOME SCREEN</text>
        <rect x="132" y="256" width="126" height="12" rx="3" fill="${p.redSoft}"/>
        <path d="M160 104 V256" stroke="#fff" stroke-opacity=".18" stroke-width="8"/>
      </g>
      <g transform="translate(330 150) rotate(-14)" filter="url(#${c.s})"><rect x="-34" y="-62" width="68" height="124" rx="12" fill="${p.ink}"/><rect x="-29" y="-56" width="58" height="112" rx="8" fill="${p.dark ? '#22304a' : '#e8eef7'}"/><rect x="-10" y="-50" width="20" height="5" rx="2.5" fill="${p.ink}"/><g transform="translate(0 -6)"><rect x="-12" y="-12" width="24" height="24" rx="6" fill="${p.blue}"/><path d="M-6 2 L0 -6 L6 2 M0 -6 V8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="-18" y="24" width="36" height="6" rx="3" fill="${p.inkSoft}" fill-opacity=".5"/></g>
      <path d="M296 120 C270 110 252 122 236 132" fill="none" stroke="${p.inkSoft}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>
      ${skye(398, 70, 0.36)}
      ${cloud(p, 70, 60, 0.8, 0.7)}`,
  },
  lost: {
    title: 'A lost letter stamped return to sender, caught on a weathervane while Skye looks for it',
    draw: (p, c) => `
      ${stars(p, [[60, 40, 1.3], [150, 90, 1], [280, 30, 1.2], [420, 80, 1.5]])}
      ${cloud(p, 380, 70, 1, 0.85)}
      ${cloud(p, 90, 120, 0.7, 0.7)}
      ${roofs(p, 320)}
      <path d="M196 240 V96" stroke="${p.line}" stroke-width="4"/>
      <path d="M160 112 H236 M196 96 l-10 -10 h20 Z" stroke="${p.line}" stroke-width="3" fill="${p.line}"/>
      <text x="152" y="128" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${p.line}">W</text><text x="232" y="128" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${p.line}">E</text>
      <path d="M166 150 L226 150 L234 142 L226 134 H176 L166 142 Z" fill="${p.gold}" stroke="${p.ink}" stroke-width="2"/>
      ${envelope(p, c, 214, 176, 96, 60, { rot: 18 })}
      <g transform="translate(214 186) rotate(18)" fill="none" stroke="${p.red}" stroke-width="2.4" stroke-opacity=".85"><rect x="-38" y="-6" width="76" height="22" rx="3"/></g>
      <text transform="translate(214 186) rotate(18)" x="0" y="9" text-anchor="middle" font-family="Courier New, monospace" font-size="9" font-weight="700" fill="${p.red}">RETURN TO SENDER</text>
      ${skye(370, 190, 0.5)}
      <path d="M384 222 C396 252 420 262 452 268" fill="none" stroke="${p.inkSoft}" stroke-width="1.6"/>
      <text x="306" y="150" font-family="Georgia, serif" font-size="28" font-weight="700" fill="${p.inkSoft}">?</text>`,
  },
};

export const SCENE_NAMES = Object.keys(SCENES);
export const SCENE_TITLES = Object.fromEntries(Object.entries(SCENES).map(([k, v]) => [k, v.title]));

/** One scene, 480 x 320, for the day counter (light) or the night office (dark). */
export function scene(name, { dark = false } = {}) {
  const s = SCENES[name];
  if (!s) throw new Error(`unknown scene ${name}`);
  const p = dark ? PAL.dark : PAL.light;
  return plate(p, s.title, (c) => s.draw(p, c));
}
