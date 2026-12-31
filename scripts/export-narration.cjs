// Export only the public catalog text for the narration build.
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
const labels = ['¿De qué trata este capítulo? ', 'El significado oculto. ', 'Personajes y por qué actúan así. '];
const tracks = [];
for (const book of [...WannaOriginalBooks, ...WannaVerseCatalog]) {
  for (const chapter of book.chapters) {
    tracks.push({key:chapter.id + '|read', segments:chapter.sentences});
    for (const mode of ['kids','teens']) {
      const guide = chapter.guide[mode] || chapter.guide.kids;
      tracks.push({key:chapter.id + '|' + mode, segments:[guide.summary,guide.meaning,guide.characters].map((t,i) => labels[i] + t)});
    }
  }
}
process.stdout.write(JSON.stringify(tracks));
