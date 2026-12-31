'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
global.window = global;
require(path.join(ROOT, 'catalog-v5.js'));
const CONTENT_IDS = [
  'alicia',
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
for (const id of CONTENT_IDS) {
  require(path.join(ROOT, 'content', id + '.js'));
}

let totCh = 0;
let totIll = 0;
const missing = [];
const badQuiz = [];

for (const b of window.WannaVerseCatalog) {
  const chs = b.chapters || [];
  let ill = 0;
  for (const c of chs) {
    const arr = c.illustrations || [];
    ill += arr.length;
    for (const it of arr) {
      if (it.src && !it.src.startsWith('data:')) {
        const p = path.join(ROOT, it.src);
        if (!fs.existsSync(p)) missing.push(it.src);
      }
    }
    for (const q of (c.quiz || [])) {
      if (!Array.isArray(q.options) || q.correct < 0 || q.correct >= q.options.length) {
        badQuiz.push(b.id + '/' + c.id);
      }
    }
  }
  totCh += chs.length;
  totIll += ill;
  console.log(`${b.id.padEnd(18)} | caps=${String(chs.length).padStart(2)} | ilus=${String(ill).padStart(2)} | ${b.title}`);
}
console.log(`TOTAL: books=${window.WannaVerseCatalog.length} chapters=${totCh} illustrations=${totIll} missingFiles=${missing.length} badQuiz=${badQuiz.length}`);
if (missing.length) {
  console.error('Missing files:', missing.slice(0, 10));
  process.exit(1);
}
if (badQuiz.length) {
  console.error('Invalid quiz entries:', badQuiz.slice(0, 10));
  process.exit(1);
}
