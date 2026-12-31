/* Genera ilustraciones SVG editoriales ligeras (800x450) para todos los capítulos
   de los libros en content/*.js (sin sobreescribir assets/illustrations/alicia). */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BOOK_IDS = [
  'esopo',
  'habitos-atomicos',
  'monje-ferrari',
  'padre-rico',
  'ganar-amigos',
  'hombre-sentido',
  'el-alquimista',
  'piense-rico',
  'siete-habitos'
];

// Cargar catálogo base + todos los módulos de libros
global.window = {};
require(path.join(ROOT, 'catalog-v5.js'));
for (const id of BOOK_IDS) {
  require(path.join(ROOT, 'content', id + '.js'));
}

const THEMES = {
  'esopo': {
    palettes: [
      ['#0f2922', '#1d4d3e', '#d4a359', '#f6e7c1'],
      ['#1a2b44', '#2e5273', '#e09f5a', '#f9ecd2'],
      ['#2d2318', '#5c4226', '#d88c4a', '#fae5c3'],
      ['#1c3128', '#335c47', '#c9b458', '#f4f0d8']
    ],
    style: 'forest'
  },
  'habitos-atomicos': {
    palettes: [
      ['#0b132b', '#1c2541', '#3a86ff', '#8ecae6'],
      ['#0d1b2a', '#1b263b', '#00b4d8', '#90e0ef'],
      ['#101935', '#28386b', '#4cc9f0', '#b8f2e6'],
      ['#0f172a', '#1e293b', '#38bdf8', '#bae6fd'],
      ['#111827', '#1f2937', '#10b981', '#a7f3d0']
    ],
    style: 'atomic'
  },
  'monje-ferrari': {
    palettes: [
      ['#2a1215', '#5c2026', '#f4a261', '#fde4cf'],
      ['#1d1e38', '#3d346b', '#e9c46a', '#fef3c7'],
      ['#162a2c', '#2a5a5c', '#f4a261', '#ffe8d6'],
      ['#24162b', '#522b5b', '#f2b880', '#fff1e6']
    ],
    style: 'himalaya'
  },
  'padre-rico': {
    palettes: [
      ['#0b2219', '#144532', '#d4af37', '#f7e7a9'],
      ['#102330', '#1d4359', '#e2b74a', '#faecc8'],
      ['#14261c', '#234c34', '#34d399', '#d1fae5']
    ],
    style: 'finance'
  },
  'ganar-amigos': {
    palettes: [
      ['#2b1b2e', '#59335e', '#f4845f', '#fde2d2'],
      ['#1d2a42', '#334e75', '#f7a072', '#ffedd5'],
      ['#2c1e26', '#61384c', '#f5b700', '#fef0c7'],
      ['#1b2e35', '#2f5763', '#f4978e', '#ffe5d9']
    ],
    style: 'connection'
  },
  'hombre-sentido': {
    palettes: [
      ['#111827', '#27364f', '#f59e0b', '#fef3c7'],
      ['#181c2e', '#343c5e', '#fbbf24', '#fde68a'],
      ['#13222e', '#28455c', '#f97316', '#ffedd5']
    ],
    style: 'dawn'
  },
  'el-alquimista': {
    palettes: [
      ['#24150e', '#693418', '#f59e0b', '#fde68a'],
      ['#1a1b3a', '#3b2e66', '#e9b44c', '#fef3c7'],
      ['#2c1910', '#7c3f1d', '#fb923c', '#ffedd5'],
      ['#192038', '#33436e', '#f6c453', '#fff7d6']
    ],
    style: 'desert'
  },
  'piense-rico': {
    palettes: [
      ['#161224', '#312352', '#eab308', '#fef08a'],
      ['#0f1b2e', '#1e3a5f', '#f59e0b', '#fde68a'],
      ['#1f1629', '#452b5e', '#fbbf24', '#fef3c7'],
      ['#10212b', '#204559', '#facc15', '#fef9c3']
    ],
    style: 'vision'
  },
  'siete-habitos': {
    palettes: [
      ['#0f2429', '#1d4b54', '#2dd4bf', '#ccfbf1'],
      ['#132136', '#25426b', '#60a5fa', '#dbeafe'],
      ['#1a261f', '#2f523e', '#4ade80', '#dcfce7'],
      ['#1f1b33', '#3e3566', '#a78bfa', '#ede9fe']
    ],
    style: 'compass'
  }
};

function escXml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function buildStars(seed, accentLight, count) {
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = ((seed * (i + 7) * 73) % 760) + 20;
    const y = ((seed * (i + 13) * 41) % 210) + 18;
    const r = ((seed + i) % 3) * 0.7 + 0.9;
    const op = (0.28 + ((seed + i * 17) % 55) / 100).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${accentLight}" opacity="${op}"/>`;
  }
  return out;
}

function buildStyleMotif(style, seed, c0, c1, acc, light, sceneIdx) {
  const cx = sceneIdx === 0 ? 560 : 250;
  const cy = sceneIdx === 0 ? 155 : 145;
  const altX = sceneIdx === 0 ? 220 : 570;

  if (style === 'forest') {
    return `
      <circle cx="${cx}" cy="${cy}" r="66" fill="url(#glow)"/>
      <circle cx="${cx}" cy="${cy}" r="30" fill="${light}" opacity="0.9"/>
      <path d="M0 330 Q200 250 420 315 T800 295 L800 450 L0 450 Z" fill="${c1}" opacity="0.82"/>
      <path d="M0 375 Q260 320 520 365 T800 350 L800 450 L0 450 Z" fill="${c0}" opacity="0.95"/>
      <g fill="${c0}" opacity="0.88">
        <path d="M${altX - 70} 365 L${altX - 40} 230 L${altX - 10} 365 Z"/>
        <path d="M${altX - 15} 375 L${altX + 25} 205 L${altX + 65} 375 Z"/>
        <path d="M${altX + 45} 370 L${altX + 75} 250 L${altX + 105} 370 Z"/>
      </g>
      <path d="M80 410 Q380 355 720 405" fill="none" stroke="${acc}" stroke-width="3" opacity="0.55" stroke-dasharray="10 8"/>
    `;
  }
  if (style === 'atomic') {
    const rot = (seed % 60) + 15;
    return `
      <circle cx="${cx}" cy="215" r="145" fill="url(#glow)"/>
      <g transform="translate(${cx},215)" fill="none" stroke="${acc}" opacity="0.72">
        <ellipse rx="115" ry="42" stroke-width="2.2" transform="rotate(${rot})"/>
        <ellipse rx="115" ry="42" stroke-width="2.2" transform="rotate(${rot + 60})"/>
        <ellipse rx="115" ry="42" stroke-width="2.2" transform="rotate(${rot + 120})"/>
        <circle r="16" fill="${light}" stroke="none"/>
        <circle cx="95" cy="-22" r="6" fill="${light}" stroke="none"/>
        <circle cx="-78" cy="48" r="5" fill="${acc}" stroke="none"/>
      </g>
      <path d="M70 360 L190 330 L310 300 L430 255 L560 190 L710 110" fill="none" stroke="${light}" stroke-width="3.2" opacity="0.65"/>
      <path d="M70 360 L190 330 L310 300 L430 255 L560 190 L710 110 L710 410 L70 410 Z" fill="url(#area)" opacity="0.22"/>
    `;
  }
  if (style === 'himalaya') {
    return `
      <circle cx="${cx}" cy="${cy}" r="88" fill="url(#glow)"/>
      <circle cx="${cx}" cy="${cy}" r="34" fill="${light}" opacity="0.92"/>
      <path d="M0 355 L145 215 L275 320 L425 165 L595 315 L710 215 L800 300 L800 450 L0 450 Z" fill="${c1}" opacity="0.88"/>
      <path d="M425 165 L468 232 L435 218 L412 238 L392 215 Z" fill="${light}" opacity="0.45"/>
      <path d="M0 375 Q220 335 420 372 T800 360 L800 450 L0 450 Z" fill="${c0}"/>
      <g transform="translate(${altX},290)" opacity="0.88">
        <rect x="-14" y="-50" width="28" height="82" rx="4" fill="${acc}"/>
        <polygon points="-22,-50 0,-74 22,-50" fill="${light}"/>
        <circle cx="0" cy="-42" r="7" fill="${c0}"/>
      </g>
    `;
  }
  if (style === 'finance') {
    return `
      <circle cx="${cx}" cy="160" r="110" fill="url(#glow)"/>
      <g opacity="0.85">
        <rect x="120" y="295" width="46" height="95" rx="6" fill="${c1}"/>
        <rect x="190" y="260" width="46" height="130" rx="6" fill="${c1}"/>
        <rect x="260" y="220" width="46" height="170" rx="6" fill="${acc}" opacity="0.72"/>
        <rect x="330" y="175" width="46" height="215" rx="6" fill="${acc}" opacity="0.9"/>
        <rect x="400" y="135" width="46" height="255" rx="6" fill="${light}" opacity="0.92"/>
      </g>
      <circle cx="${cx + 45}" cy="195" r="54" fill="none" stroke="${acc}" stroke-width="4" opacity="0.75"/>
      <circle cx="${cx + 45}" cy="195" r="38" fill="none" stroke="${light}" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.75"/>
      <path d="M90 392 L710 392" stroke="${light}" stroke-width="2" opacity="0.35"/>
    `;
  }
  if (style === 'connection') {
    return `
      <circle cx="400" cy="215" r="160" fill="url(#glow)"/>
      <g stroke="${light}" stroke-width="2" opacity="0.45">
        <line x1="230" y1="215" x2="400" y2="145"/>
        <line x1="400" y1="145" x2="570" y2="215"/>
        <line x1="230" y1="215" x2="400" y2="295"/>
        <line x1="570" y1="215" x2="400" y2="295"/>
        <line x1="230" y1="215" x2="570" y2="215"/>
      </g>
      <circle cx="230" cy="215" r="34" fill="${acc}" opacity="0.88"/>
      <circle cx="570" cy="215" r="34" fill="${light}" opacity="0.88"/>
      <circle cx="400" cy="145" r="24" fill="${c1}" stroke="${light}" stroke-width="3"/>
      <circle cx="400" cy="295" r="24" fill="${c1}" stroke="${acc}" stroke-width="3"/>
      <circle cx="400" cy="215" r="14" fill="${light}"/>
    `;
  }
  if (style === 'dawn') {
    return `
      <circle cx="400" cy="295" r="155" fill="url(#glow)"/>
      <circle cx="400" cy="295" r="56" fill="${light}" opacity="0.92"/>
      <g stroke="${acc}" stroke-width="2" opacity="0.42">
        <line x1="400" y1="120" x2="400" y2="215"/>
        <line x1="265" y1="165" x2="340" y2="235"/>
        <line x1="535" y1="165" x2="460" y2="235"/>
        <line x1="200" y1="255" x2="310" y2="275"/>
        <line x1="600" y1="255" x2="490" y2="275"/>
      </g>
      <path d="M0 325 Q210 278 400 315 T800 305 L800 450 L0 450 Z" fill="${c1}" opacity="0.9"/>
      <path d="M0 368 Q260 335 510 368 T800 355 L800 450 L0 450 Z" fill="${c0}"/>
    `;
  }
  if (style === 'desert') {
    return `
      <circle cx="${cx}" cy="${cy}" r="96" fill="url(#glow)"/>
      <circle cx="${cx}" cy="${cy}" r="38" fill="${light}" opacity="0.94"/>
      <polygon points="445,335 555,195 665,335" fill="${c1}" opacity="0.92"/>
      <polygon points="555,195 665,335 595,335" fill="${acc}" opacity="0.32"/>
      <polygon points="285,340 370,235 455,340" fill="${c1}" opacity="0.78"/>
      <path d="M0 338 Q190 292 385 332 T800 318 L800 450 L0 450 Z" fill="${acc}" opacity="0.45"/>
      <path d="M0 370 Q240 338 490 374 T800 362 L800 450 L0 450 Z" fill="${c0}"/>
    `;
  }
  if (style === 'vision') {
    return `
      <circle cx="400" cy="210" r="155" fill="url(#glow)"/>
      <polygon points="400,82 432,175 530,175 452,232 482,324 400,268 318,324 348,232 270,175 368,175" fill="none" stroke="${acc}" stroke-width="3" opacity="0.82"/>
      <circle cx="400" cy="210" r="56" fill="${c1}" stroke="${light}" stroke-width="2.5" opacity="0.9"/>
      <circle cx="400" cy="210" r="18" fill="${light}"/>
      <path d="M120 372 Q400 312 680 372" fill="none" stroke="${light}" stroke-width="2.5" opacity="0.4"/>
    `;
  }
  // compass (siete-habitos)
  return `
    <circle cx="400" cy="215" r="155" fill="url(#glow)"/>
    <circle cx="400" cy="215" r="108" fill="none" stroke="${acc}" stroke-width="3" opacity="0.75"/>
    <circle cx="400" cy="215" r="82" fill="none" stroke="${light}" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.65"/>
    <polygon points="400,118 422,215 400,235 378,215" fill="${light}" opacity="0.92"/>
    <polygon points="400,312 422,215 400,195 378,215" fill="${acc}" opacity="0.55"/>
    <circle cx="400" cy="215" r="12" fill="${c0}" stroke="${light}" stroke-width="3"/>
  `;
}

function makeSvg(book, ch, illus, sceneIdx) {
  const theme = THEMES[book.id] || THEMES.esopo;
  const pal = theme.palettes[(ch.stage - 1) % theme.palettes.length];
  const [c0, c1, acc, light] = pal;
  const seed = hash(book.id + '-' + ch.number + '-' + sceneIdx);
  const stars = buildStars(seed, light, 22);
  const motif = buildStyleMotif(theme.style, seed, c0, c1, acc, light, sceneIdx);
  const caption = escXml((illus.caption || '').replace(/^Escena \d+\s*·\s*/i, ''));
  const badge = escXml('CAP. ' + ch.number + ' · ESCENA ' + (sceneIdx + 1));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-label="${caption}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c0}"/>
      <stop offset="100%" stop-color="${c1}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${acc}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${acc}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${acc}" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="${c0}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#bg)"/>
  ${stars}
  ${motif}
  <rect x="28" y="24" width="184" height="30" rx="15" fill="${c0}" fill-opacity="0.58" stroke="${light}" stroke-opacity="0.3"/>
  <text x="120" y="44" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="700" letter-spacing="1.2" fill="${light}">${badge}</text>
  <rect x="0" y="388" width="800" height="62" fill="${c0}" fill-opacity="0.62"/>
  <text x="400" y="425" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="18" font-weight="600" fill="${light}">${caption}</text>
</svg>
`;
}

let generated = 0;
for (const id of BOOK_IDS) {
  const book = window.WannaVerseCatalog.find(b => b.id === id);
  if (!book) continue;
  const outDir = path.join(ROOT, 'assets', 'illustrations', id);
  fs.mkdirSync(outDir, { recursive: true });
  for (const ch of book.chapters) {
    (ch.illustrations || []).forEach((illus, idx) => {
      const target = path.join(ROOT, illus.src);
      fs.writeFileSync(target, makeSvg(book, ch, illus, idx).replace(/[ \t]+$/gm, ''), 'utf8');
      generated++;
    });
  }
}

console.log('Generated SVG illustrations:', generated);
