/* Comentario educativo independiente de la narración adaptada de cada obra. */
(() => {
  'use strict';
  const clean = value => String(value || '').trim().replace(/[.!?]+$/, '');
  const sentence = value => {
    const s = String(value || '').trim();
    return s && !/[.!?…]$/.test(s) ? s + '.' : s;
  };
  for (const book of [...(window.WannaOriginalBooks || []), ...window.WannaVerseCatalog]) {
    for (const chapter of book.chapters) {
      if (chapter.companionStart != null) continue;
      const entries = Object.entries(chapter.glossary || {});
      const [word, definition] = entries[0] || [];
      const explanation = chapter.guide?.teens?.meaning || chapter.guide?.kids?.meaning;
      const feedback = chapter.quiz?.find(q => q.explanation && q.explanation !== explanation)?.explanation;
      const additions = ['Pausa para comprender.'];
      if (explanation) additions.push(sentence(explanation));
      if (word && definition?.meaning) additions.push('En este contexto, «' + word + '» significa ' + clean(definition.meaning).replace(/^./, c => c.toLowerCase()) + '.');
      if (definition?.example) additions.push('Un ejemplo para recordarlo es el siguiente. ' + sentence(definition.example));
      if (feedback) additions.push(sentence(feedback));
      additions.push('Detente un momento y explica con tus propias palabras cómo se relacionan estas ideas con «' + clean(chapter.title) + '».');
      chapter.companionStart = chapter.sentences.length;
      chapter.sentences.push(...new Set(additions));
      const words = chapter.sentences.join(' ').split(/\s+/).length;
      chapter.duration = Math.max(1, Math.ceil(words / 155)) + ' min';
    }
  }
})();
