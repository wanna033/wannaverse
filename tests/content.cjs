// Valida el catálogo sin navegador e imprime el inventario por libro.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

global.window = global;
require('../catalog-v5.js');
require('../content/alicia.js');
require('../content/esopo.js');
require('../content/inspira-negocios.js');
require('../content/inspira-mente.js');
require('../content/inspira-negocios-ext.js');
require('../content/inspira-mente-ext.js');
require('../content/habitos-atomicos.js');
require('../content/monje-ferrari.js');
require('../content/padre-rico.js');
require('../content/ganar-amigos.js');
require('../content/hombre-sentido.js');
require('../content/el-alquimista.js');
require('../content/piense-rico.js');
require('../content/siete-habitos.js');
require('../original-books.js');
require('../content/reading-companion.js');

const root = path.resolve(__dirname, '..');
const ids = new Set();
for (const book of [...WannaOriginalBooks, ...WannaVerseCatalog]) {
  let total = 0;
  for (const chapter of book.chapters) {
    assert.ok(!ids.has(chapter.id), 'Id de capítulo repetido: ' + chapter.id);
    ids.add(chapter.id);
    assert.ok(chapter.sentences.length >= 2, chapter.id + ': faltan frases');
    total += chapter.sentences.length;
    for (const mode of ['kids', 'teens']) {
      for (const key of ['summary', 'meaning', 'characters']) assert.ok(chapter.guide[mode][key], chapter.id + ': guía incompleta');
    }
    for (const q of chapter.quiz) assert.ok(q.correct >= 0 && q.correct < q.options.length, chapter.id + ': respuesta fuera de rango');
    for (const scene of chapter.illustrations || []) {
      if (scene.src.startsWith('assets/')) assert.ok(fs.existsSync(path.join(root, scene.src)), 'Falta ' + scene.src);
    }
    if (book.id === 'alicia' || book.id === 'esopo' || book.badge === 'Guía de ideas') {
      const text = chapter.sentences.join(' ').toLowerCase();
      for (const word of Object.keys(chapter.glossary)) assert.ok(text.includes(word.toLowerCase()), chapter.id + ': «' + word + '» no aparece en el texto');
    }
  }
  console.log(book.id.padEnd(18), book.chapters.length + ' capítulos', total + ' frases');
}
assert.equal(WannaVerseCatalog.find(b => b.id === 'alicia').chapters.length, 12);
assert.equal(WannaVerseCatalog.find(b => b.id === 'principito').chapters.length, 27);
assert.equal(WannaVerseCatalog.find(b => b.id === 'esopo').chapters.length, 12);
assert.equal(WannaOriginalBooks.length + WannaVerseCatalog.length, 33);
console.log('OK: contenido válido.');
