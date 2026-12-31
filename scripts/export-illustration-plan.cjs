global.window = global;
require('../catalog-v5.js');
const fs = require('node:fs');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const files = [...html.matchAll(/<script src="content\/([^"]+\.js)"/g)].map(m => m[1]);
for (const file of files) require('../content/' + file);
require('../original-books.js');
const books = [...WannaVerseCatalog, ...WannaOriginalBooks].map(book => ({
  id:book.id, title:book.title,
  chapters:book.chapters.map(chapter => ({
    id:chapter.id, title:chapter.title,
    description:chapter.sentences.slice(0, 2).join(' '),
    sentenceCount:chapter.sentences.length,
    captions:(chapter.illustrations || []).map(scene => scene.caption)
  }))
}));
process.stdout.write(JSON.stringify(books));
