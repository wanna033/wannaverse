/* Capa de interfaz. Se carga después del script de index.html y reemplaza sus vistas.
   El estado, el audio, el historial y la lógica de exámenes siguen en index.html. */
(() => {
  'use strict';
  const esc = v => escapeHtml(String(v ?? ''));
  const DAY = 86400000;
  const STEPS = [1, 3, 7, 14, 30]; // días entre repasos de un capítulo

  // ---------- Persistencia del repaso de capítulos ----------
  state.chapterReviews = {};
  const baseSnapshot = getSnapshot;
  getSnapshot = () => ({ ...baseSnapshot(), chapterReviews: state.chapterReviews });
  window.WannaVerseApp.snapshot = getSnapshot;
  const readReviews = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(activeStorageKey) || '{}').chapterReviews;
      state.chapterReviews = saved && typeof saved === 'object' ? saved : {};
    } catch { state.chapterReviews = {}; }
  };
  const baseLoad = loadState;
  loadState = () => { state.chapterReviews = {}; baseLoad(); readReviews(); };

  function dueReviews() {
    const found = [];
    getAllBooks().forEach(book => book.chapters.forEach(chapter => {
      const review = state.chapterReviews[chapter.id];
      if (review && review.due <= Date.now()) found.push({ book, chapter, due: review.due });
    }));
    return found.sort((a, b) => a.due - b.due);
  }

  // ---------- Tipo de contenido (no presentar resúmenes como textos íntegros) ----------
  const KINDS = {
    'faro-preguntas': 'Relato original',
    principito: 'Resumen adaptado',
    alicia: 'Adaptación abreviada',
    esopo: 'Selección adaptada'
  };
  const kindOf = book => KINDS[book.id] || (/^(json|custom)-/.test(book.id) ? 'Tu texto' : 'Guía de ideas');
  const titleOf = book => book.id === 'principito' ? 'El Principito' : book.title.replace(/\s+\((?:Guía|Libro completo).*$/i, '');
  const principito = DEFAULT_BOOKS.find(b => b.id === 'principito');
  if (principito) principito.description = 'Resumen adaptado de los 27 capítulos, en 5 etapas. No es el texto íntegro.';

  // ---------- Ilustraciones (propias del capítulo o del manifiesto opcional) ----------
  const safeSrc = src => typeof src === 'string' && !src.includes('..') &&
    /^(data:image\/|assets\/[\w\/.-]+\.(svg|jpg|png|webp)$)/.test(src);
  // Reader scenes are intentionally omitted; covers remain in the library.
  renderScenePanel = () => '';

  function chapterScenes(chapter) {
    const book = getBook(state.selectedBookId);
    const list = window.WannaEditorialScenes?.[book?.id]?.[chapter?.id] || [];
    return list.filter(s => s && safeSrc(s.src));
  }
  function activeSceneIndex(scenes, sentenceIdx) {
    let idx = 0;
    scenes.forEach((sc, i) => { if (sentenceIdx >= (Number(sc.fromSentence) || 0)) idx = i; });
    return idx;
  }
  renderScenePanel = chapter => {
    const scenes = chapterScenes(chapter);
    if (!scenes.length) return '';
    const idx = activeSceneIndex(scenes, state.currentSentenceIdx || 0);
    const scene = scenes[idx];
    const creditHtml = scene.credit
      ? (scene.creditUrl
        ? `<a class="wv-art-credit" href="${esc(scene.creditUrl)}" target="_blank" rel="noopener noreferrer">${esc(scene.credit)}</a>`
        : `<span class="wv-art-credit">${esc(scene.credit)}</span>`)
      : '';
    return `<figure id="wv-chapter-scene" class="wv-scene wv-editorial-plate" data-scene-idx="${idx}">
      <img id="wv-scene-img" src="${esc(scene.src)}" alt="${esc(scene.caption || chapter.title)}" loading="eager" />
      <figcaption>
        <span><span id="wv-scene-caption">${esc(scene.caption || 'Escena ilustrada')}</span>${creditHtml ? ' · ' + creditHtml : ''}</span>
        <span id="wv-scene-counter">${idx + 1} / ${scenes.length}</span>
      </figcaption>
      <div class="wv-scene-controls" role="group" aria-label="Ilustraciones del capítulo">${scenes.map((sc, i) => `<button type="button" data-action="jump-sentence" data-idx="${Number(sc.fromSentence) || 0}" aria-label="Ilustración ${i + 1} de ${scenes.length}" aria-pressed="${i === idx}">${i + 1}</button>`).join('')}</div>
    </figure>`;
  };
  window.syncEditorialScene = (chapter, sentenceIdx) => {
    const fig = document.getElementById('wv-chapter-scene');
    if (!fig) return;
    const scenes = chapterScenes(chapter);
    if (!scenes.length) return;
    const idx = activeSceneIndex(scenes, sentenceIdx);
    if (String(idx) === fig.dataset.sceneIdx) return;
    fig.dataset.sceneIdx = String(idx);
    const scene = scenes[idx];
    const img = document.getElementById('wv-scene-img');
    if (img && safeSrc(scene.src)) { img.src = scene.src; img.alt = scene.caption || chapter.title; }
    const cap = document.getElementById('wv-scene-caption');
    if (cap) cap.textContent = scene.caption || 'Escena ilustrada';
    const ctr = document.getElementById('wv-scene-counter');
    if (ctr) ctr.textContent = `${idx + 1} / ${scenes.length}`;
    const creditEl = fig.querySelector('.wv-art-credit');
    if (creditEl && scene.credit) {
      creditEl.textContent = scene.credit;
      if (creditEl.tagName === 'A' && scene.creditUrl) creditEl.href = scene.creditUrl;
    }
    fig.querySelectorAll('.wv-scene-controls button').forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === idx)));
  };

  function coverOf(book) {
    const src = window.WannaBookCovers?.[book.id]?.src || window.WannaLibraryCovers?.[book.id] || book.cover;
    return src && safeSrc(src)
      ? `<img class="wv-cover" src="${esc(src)}" alt="Portada de ${esc(titleOf(book))}" />`
      : `<span class="wv-cover" aria-hidden="true">${esc(book.emoji || '📘')}</span>`;
  }
  const progressOf = book => {
    const done = book.chapters.filter(c => state.completedChapters.includes(c.id)).length;
    return { done, pct: Math.round(done / book.chapters.length * 100) };
  };
  const bar = pct => `<div class="wv-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`;
  const openAttrs = (bookId, chapterId) => `data-action="open-chapter" data-book="${esc(bookId)}" data-chapter="${esc(chapterId)}"`;

  // ---------- Cabecera y navegación ----------
  updateHeaderAndNav = () => {
    document.getElementById('bottom-nav').classList.toggle('hidden', state.tab === 'quiz');
    const current = { reader: 'path', create: 'library' }[state.tab] || state.tab;
    document.querySelectorAll('.nav-btn').forEach(btn => {
      const active = btn.dataset.tab === current;
      btn.style.color = active ? 'var(--brand)' : 'var(--muted)';
      if (active) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });
  };
  applyTheme = () => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    const theme = document.getElementById('btn-theme');
    const sound = document.getElementById('btn-sound');
    if (theme) theme.textContent = state.theme === 'dark' ? 'Usar tema claro' : 'Usar tema oscuro';
    if (sound) sound.textContent = state.soundEnabled ? 'Silenciar efectos' : 'Activar efectos';
  };

  // ---------- Ruta ----------
  renderPathView = () => {
    const book = getBook(state.selectedBookId);
    const { done, pct } = progressOf(book);
    const next = book.chapters.find(c => !state.completedChapters.includes(c.id));
    const target = next || book.chapters[0];
    const review = dueReviews()[0];

    const row = (chapter, idx) => {
      const completed = state.completedChapters.includes(chapter.id);
      const unlocked = completed || isChapterUnlocked(book, idx);
      const current = next && next.id === chapter.id;
      return `<button type="button" class="wv-row ${completed ? 'is-done' : current ? 'is-current' : unlocked ? '' : 'is-locked'}"
        ${unlocked ? openAttrs(book.id, chapter.id) : 'data-action="locked-msg"'}>
        <b>${completed ? '✓' : chapter.number}</b>
        <span>${esc(chapter.title)}<small>${completed ? 'Completado' : current ? 'Siguiente' : unlocked ? 'Disponible' : 'Se abre al terminar el anterior'} · ${esc(chapter.duration)}</small></span>
      </button>`;
    };
    const groups = [];
    book.chapters.forEach((chapter, idx) => {
      const name = chapter.stageTitle || '';
      if (!groups.length || groups[groups.length - 1].name !== name) groups.push({ name, rows: '', current: false });
      const group = groups[groups.length - 1];
      group.rows += row(chapter, idx);
      if (chapter.id === target.id) group.current = true;
    });

    return `<div class="wv-narrow wv-stack">
      <section class="wv-card wv-stack">
        <div class="wv-hero">${coverOf(book)}<div>
          <span class="wv-chip">${esc(kindOf(book))}</span>
          <h1 class="wv-title">${esc(titleOf(book))}</h1>
          <p class="wv-muted">${esc(book.author)}</p>
        </div></div>
        <div>${bar(pct)}<p class="wv-muted">${done} de ${book.chapters.length} capítulos</p></div>
        <button type="button" class="wv-btn" ${openAttrs(book.id, target.id)}>${next ? (done ? 'Continuar' : 'Empezar') : 'Volver a leer'}: capítulo ${target.number}</button>
      </section>
      ${review ? `<section class="wv-card">
        <div class="wv-eyebrow">Repaso pendiente</div>
        <p class="wv-muted">${esc(review.chapter.title)} · ${esc(titleOf(review.book))}</p>
        <button type="button" class="wv-btn is-secondary is-inline" ${openAttrs(review.book.id, review.chapter.id)}>Repasar ahora</button>
      </section>` : ''}
      <section aria-label="Capítulos">
        ${groups.map(g => g.name
          ? `<details class="wv-fold" ${g.current ? 'open' : ''}><summary>${esc(g.name)}</summary>${g.rows}</details>`
          : g.rows).join('')}
      </section>
      <button type="button" class="wv-link" data-action="nav" data-tab="library">Cambiar de libro</button>
    </div>`;
  };

  // ---------- Biblioteca ----------
  const CATEGORIES = { all: 'Todos los temas', clasicos: 'Clásicos', desarrollo: 'Hábitos y desarrollo', finanzas: 'Finanzas', comunicacion: 'Comunicación', custom: 'Mis textos' };
  renderLibraryView = () => {
    const query = (state.librarySearch || '').toLowerCase().trim();
    const books = getAllBooks().filter(b =>
      (state.libraryCategory === 'all' || (b.category || 'custom') === state.libraryCategory) &&
      (!query || (b.title + ' ' + b.author).toLowerCase().includes(query)));
    return `<div class="wv-stack">
      <div><div class="wv-eyebrow">Biblioteca</div><h1 class="wv-title">¿Qué quieres comprender hoy?</h1></div>
      <div class="wv-toolbar">
        <input id="lib-search-inp" type="search" class="wv-field" data-action="library-search" aria-label="Buscar libro o autor" placeholder="Buscar libro o autor" value="${esc(state.librarySearch)}" />
        <select class="wv-field" style="flex:0 1 220px" data-action="filter-category" aria-label="Tema">
          ${Object.entries(CATEGORIES).filter(([id]) => id !== 'custom' || state.customBooks.length).map(([id, label]) => `<option value="${id}" ${state.libraryCategory === id ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
      </div>
      <div class="wv-grid">${books.map(book => {
        const { pct } = progressOf(book);
        return `<button type="button" class="wv-card wv-book" data-action="select-book" data-book="${esc(book.id)}" aria-current="${book.id === state.selectedBookId}">
          ${coverOf(book)}
          <span><span class="wv-chip">${esc(kindOf(book))}</span><strong>${esc(titleOf(book))}</strong>
          <span class="wv-muted" style="display:block">${esc(book.author)} · ${book.chapters.length} cap.</span>
          ${pct ? bar(pct) : ''}</span>
        </button>`;
      }).join('') || '<p class="wv-muted">No encontramos libros con esa búsqueda.</p>'}</div>
    </div>`;
  };

  // ---------- Lector y guía ----------
  function settingsPanel() {
    if (!state.showAudioSettings) return '';
    return `<div class="wv-stack" style="margin-top:14px">
      <div class="wv-toolbar">
        <label class="wv-label" for="sel-speed" style="margin:0">Velocidad</label>
        <select id="sel-speed" class="wv-field" data-action="set-speed">
          ${[0.8, 0.9, 1, 1.2, 1.4].map(v => `<option value="${v}" ${state.speechRate === v ? 'selected' : ''}>${v}x</option>`).join('')}
        </select>
      </div>
      <div class="wv-toolbar">
        <button type="button" class="wv-btn is-secondary is-inline" data-action="font-dec" aria-label="Reducir letra">A−</button>
        <button type="button" class="wv-btn is-secondary is-inline" data-action="font-inc" aria-label="Aumentar letra">A+</button>
        <button type="button" class="wv-btn is-secondary is-inline" data-action="toggle-serif" aria-pressed="${state.serifFont}">Letra de libro</button>
      </div>
      ${renderHeadphoneStudioPanel()}
    </div>`;
  }
  const settingsButton = () => `<button type="button" class="wv-link" data-action="toggle-audio-settings" aria-expanded="${state.showAudioSettings}">Ajustes</button>`;

  function readingSection(book, chapter) {
    const saved = new Set(state.savedQuotes.map(q => q.text));
    const track = window.WannaNarrationManifest?.[chapter.id + '|read'];
    const hasTrack = Boolean(track && track.segments.length === chapter.sentences.length &&
      track.segments.every((s, i) => s === chapter.sentences[i]));
    const sentences = chapter.sentences.map((s, idx) => {
      const active = idx === state.currentSentenceIdx && state.isPlaying;
      const text = decorateGlossary(s, chapter.glossary).replace(/<span class="glossary-word/g, '<span tabindex="0" role="button" class="glossary-word');
      return `${idx === chapter.companionStart ? '<h2 class="wv-companion-title">Pausa para comprender</h2>' : ''}<div id="sentence-${idx}" class="wv-sentence ${active ? 'sentence-active' : ''}">
        <p data-action="jump-sentence" data-idx="${idx}" tabindex="0" class="${state.serifFont ? 'font-serif' : 'font-sans'}" style="font-size:${state.fontSize}px">${text}</p>
        <button type="button" class="wv-save" data-action="toggle-quote" data-idx="${idx}" aria-label="Guardar frase" aria-pressed="${saved.has(s)}"><i data-lucide="bookmark" class="w-3.5 h-3.5"></i></button>
      </div>`;
    }).join('');
    return `<section class="wv-card wv-reader-player">
        <div class="wv-player">
          <button type="button" class="wv-play" data-action="toggle-play" aria-label="${state.isPlaying ? 'Pausar' : 'Escuchar'}"><i data-lucide="${state.isPlaying ? 'pause' : 'play'}" class="w-5 h-5"></i></button>
          <div style="flex:1;min-width:0">
            <strong>${state.isPlaying ? 'Escuchando' : 'Lee o escucha'}</strong>
            <div id="reader-position" class="wv-muted">Frase ${state.currentSentenceIdx + 1} de ${chapter.sentences.length}</div>
          </div>
          ${settingsButton()}
        </div>
        <input id="reader-progress" type="range" class="wv-narration-range w-full" data-action="seek-narration" aria-label="Posición de la narración" min="0" max="${chapter.sentences.length - 1}" value="${state.currentSentenceIdx}" />
        ${hasTrack ? '' : '<p class="wv-muted">Este texto no tiene pista de Luis todavía: sonará con la voz de tu navegador.</p>'}
        ${settingsPanel()}
      </section>
      <article>${renderScenePanel(chapter)}${sentences}</article>
      <button type="button" class="wv-btn" data-action="set-reader-mode" data-mode="guide">Entender y escuchar</button>
      <button type="button" class="wv-btn is-secondary" data-action="continue-reading">Siguiente capítulo</button>`;
  }

  function guideSection(chapter) {
    const guide = chapter.guide[state.ageMode] || chapter.guide.kids;
    const note = state.chapterNotes[chapter.id] || '';
    const blocks = [['De qué trata', guide.summary], ['Qué significa', guide.meaning], ['Personajes e ideas', guide.characters]];
    return `<section class="wv-card wv-reader-player">
        <div class="wv-player">
          <button type="button" class="wv-play" data-action="toggle-play-guide" aria-label="${state.isPlayingGuide ? 'Pausar explicación' : 'Escuchar explicación'}"><i data-lucide="${state.isPlayingGuide ? 'pause' : 'volume-2'}" class="w-5 h-5"></i></button>
          <div style="flex:1"><strong>Explicación</strong><div class="wv-muted">Léela o escúchala</div></div>
          ${settingsButton()}
        </div>
        ${settingsPanel()}
      </section>
      <div class="wv-tabs" role="group" aria-label="Nivel de la explicación">
        <button type="button" data-action="set-age-mode" data-age="kids" aria-pressed="${state.ageMode === 'kids'}">Sencilla</button>
        <button type="button" data-action="set-age-mode" data-age="teens" aria-pressed="${state.ageMode === 'teens'}">A fondo</button>
      </div>
      ${blocks.map(([heading, text], i) => `<section id="guide-sec-${i}" class="wv-card ${state.guideSectionIdx === i ? 'guide-section-active' : ''}" data-action="play-guide-section" data-sec="${i}" tabindex="0" style="cursor:pointer">
        <h2 class="wv-h2">${heading}</h2><p style="line-height:1.7">${esc(text)}</p></section>`).join('')}
      <details class="wv-fold" ${note ? 'open' : ''}><summary>Mi nota personal</summary>
        <label class="wv-label" for="chapter-note-input">¿Qué te hizo pensar?</label>
        <textarea id="chapter-note-input" class="wv-field" rows="3">${esc(note)}</textarea>
        <button type="button" class="wv-link" data-action="save-chapter-note">Guardar nota</button>
      </details>
      <button type="button" class="wv-btn" data-action="continue-reading">Siguiente capítulo</button>
      <button type="button" class="wv-btn is-secondary" data-action="start-quiz">Practicar con preguntas</button>`;
  }

  renderReaderView = () => {
    const book = getBook(state.selectedBookId);
    const chapter = getChapter(state.selectedBookId, state.activeChapterId);
    const guideMode = state.readerMode === 'guide';
    return `<div class="wv-narrow wv-stack">
      <button type="button" class="wv-link" data-action="back-to-path">← Capítulos</button>
      <header><div class="wv-eyebrow">${esc(titleOf(book))} · ${esc(kindOf(book))}</div><h1 class="wv-title">${esc(chapter.title)}</h1></header>
      <ol class="wv-steps"><li ${guideMode ? '' : 'aria-current="step"'}>1. Leer</li><li ${guideMode ? 'aria-current="step"' : ''}>2. Entender</li><li>3. Practicar</li></ol>
      <div class="wv-tabs" role="group" aria-label="Modo">
        <button type="button" data-action="set-reader-mode" data-mode="read" aria-pressed="${!guideMode}">Texto</button>
        <button type="button" data-action="set-reader-mode" data-mode="guide" aria-pressed="${guideMode}">Entender y escuchar</button>
      </div>
      ${guideMode ? guideSection(chapter) : readingSection(book, chapter)}
    </div>`;
  };

  // ---------- Práctica ----------
  renderQuizView = () => {
    const quiz = state.quiz;
    if (!quiz) return '';
    const chapter = quiz.isLightning ? { id: 'lightning', quiz: quiz.customQuestions } : getChapter(state.selectedBookId, state.activeChapterId);
    if (quiz.finished) {
      const won = quiz.hearts > 0;
      const guide = chapter.guide?.[state.ageMode] || chapter.guide?.kids;
      const review = state.chapterReviews[chapter.id];
      const action = won ? 'back-to-path' : quiz.isLightning ? 'start-lightning' : 'start-quiz';
      return `<div class="wv-narrow wv-stack">
        <div><div class="wv-eyebrow">${won ? 'Sesión terminada' : 'Vamos otra vez'}</div>
          <h1 class="wv-title">${quiz.correctCount} de ${chapter.quiz.length} respuestas correctas</h1>
          ${won ? `<p class="wv-muted">+${quiz.earnedXp} XP</p>` : ''}</div>
        ${guide ? `<section class="wv-card"><h2 class="wv-h2">Lo que conviene recordar</h2><p style="line-height:1.7">${esc(guide.meaning)}</p>
          <p class="wv-muted">Antes de seguir, dilo en voz alta con tus palabras.</p></section>` : ''}
        ${review ? `<p class="wv-muted">Repaso programado en ${review.interval} ${review.interval === 1 ? 'día' : 'días'}.</p>` : ''}
        <button type="button" class="wv-btn" data-action="${action}">${won ? 'Continuar mi ruta' : 'Intentar de nuevo'}</button>
        ${!won && !quiz.isLightning ? '<button type="button" class="wv-link" data-action="back-to-guide">Repasar la explicación</button>' : ''}
      </div>`;
    }
    const question = chapter.quiz[quiz.index];
    const order = quiz.orders[quiz.index] || question.options.map((_, i) => i);
    return `<div class="wv-narrow wv-stack">
      <button type="button" class="wv-link" data-action="exit-quiz">← Salir</button>
      ${bar(Math.round(quiz.index / chapter.quiz.length * 100))}
      <div><div class="wv-eyebrow">Pregunta ${quiz.index + 1} de ${chapter.quiz.length}</div><h1 class="wv-h2">${esc(question.question)}</h1></div>
      ${order.map(i => {
        const mark = !quiz.checked ? '' : i === question.correct ? 'is-right' : i === quiz.selected ? 'is-wrong' : '';
        return `<button type="button" class="wv-option ${mark}" data-action="select-option" data-idx="${i}" aria-pressed="${quiz.selected === i}" ${quiz.checked ? 'disabled' : ''}>${esc(question.options[i])}${mark === 'is-right' ? ' ✓' : mark === 'is-wrong' ? ' ✗' : ''}</button>`;
      }).join('')}
      ${quiz.checked
        ? `<section class="wv-card" role="status"><strong>${quiz.isCorrect ? 'Correcto' : 'Casi. Mira por qué'}</strong><p class="wv-muted">${esc(question.explanation)}</p></section>
           <button type="button" class="wv-btn" data-action="next-question">Continuar</button>`
        : `<button type="button" class="wv-btn" data-action="check-answer" ${quiz.selected === null ? 'disabled' : ''}>Comprobar</button>`}
    </div>`;
  };

  // ---------- Repaso, crear y perfil ----------
  const baseNotebook = renderNotebookView;
  renderNotebookView = () => {
    const due = dueReviews().slice(0, 3);
    return `<div class="wv-narrow wv-stack">
      ${due.length ? `<section class="wv-card"><h2 class="wv-h2">Capítulos para repasar hoy</h2>
        ${due.map(d => `<button type="button" class="wv-row" ${openAttrs(d.book.id, d.chapter.id)}><span>${esc(d.chapter.title)}<small>${esc(titleOf(d.book))}</small></span></button>`).join('')}</section>` : ''}
      <div>${baseNotebook().replace('<div data-action="flip-flashcard"', '<div tabindex="0" role="button" data-action="flip-flashcard"')}</div>
      <button type="button" class="wv-link" data-action="start-lightning">Practicar 4 preguntas mezcladas</button>
    </div>`;
  };

  // Los usuarios no agregan libros. Los que ya tuvieran guardados siguen visibles.
  renderCreateView = () => renderLibraryView();

  renderProfileView = () => {
    const level = getLevelInfo(state.xp);
    return `<div class="wv-narrow wv-stack">
      ${window.WannaCloud?.panel() || ''}
      <section class="wv-card">
        <div class="wv-eyebrow">Nivel ${level.level}</div><h1 class="wv-title">${esc(level.title)}</h1>
        <p class="wv-muted">${state.completedChapters.length} capítulos completados · ${state.xp} XP · ${state.streak} días seguidos</p>
      </section>
      <section class="wv-card">
        <h2 class="wv-h2">Historial de lectura</h2>
        ${state.history.slice(0, 12).map(h => `<button type="button" class="wv-row" ${openAttrs(h.bookId, h.chapterId)}>
          <span>${esc(h.chapterTitle)}<small>${esc(h.bookTitle)} · ${h.kind === 'completed' ? 'Completado' : 'Abierto'} · ${esc(new Date(h.at).toLocaleDateString('es'))}</small></span></button>`).join('')
          || '<p class="wv-muted">Abre un capítulo para empezar.</p>'}
      </section>
      <details class="wv-fold"><summary>Opciones avanzadas</summary>
        <button type="button" class="wv-link" data-action="reset-progress">Reiniciar mi progreso</button></details>
    </div>`;
  };

  // ---------- Eventos adicionales (corren después de los de index.html) ----------
  document.addEventListener('click', e => {
    document.querySelectorAll('.wv-menu[open]').forEach(menu => { if (!menu.contains(e.target)) menu.open = false; });
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (action === 'next-question') {
      const quiz = state.quiz;
      if (!quiz?.finished || quiz.isLightning || quiz.scheduled || quiz.hearts <= 0) return;
      quiz.scheduled = true;
      const chapter = getChapter(state.selectedBookId, state.activeChapterId);
      const previous = state.chapterReviews[chapter.id];
      const perfect = quiz.correctCount === chapter.quiz.length;
      // Repetir el examen antes de la fecha prevista no adelanta el intervalo.
      let step = previous ? previous.step : 0;
      if (!perfect) step = 0;
      else if (previous && previous.due <= Date.now()) step = Math.min(STEPS.length - 1, step + 1);
      state.chapterReviews[chapter.id] = { step, interval: STEPS[step], due: Date.now() + STEPS[step] * DAY };
      saveState(); render();
    } else if (action === 'reset-progress' && !state.history.length && !state.completedChapters.length) {
      state.chapterReviews = {};
      saveState(); render();
    }
  });
  document.addEventListener('change', e => {
    const action = e.target?.dataset?.action;
    if (action === 'filter-category') { state.libraryCategory = e.target.value; render(); }
    else if (action === 'set-speed') {
      state.speechRate = Number(e.target.value) || 1.2;
      saveState();
      if (state.isPlaying) speakSentenceAt(state.currentSentenceIdx);
      else if (state.isPlayingGuide) speakGuideAt(Math.max(0, state.guideSectionIdx));
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.wv-menu[open]').forEach(menu => { menu.open = false; });
      document.querySelector('#glossary-modal.flex [data-action="close-glossary"]')?.click();
    } else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-action]:not(button):not(input):not(select):not(textarea)')) {
      e.preventDefault();
      e.target.click();
    }
  });

  readReviews();
  applyTheme();
  render();
})();
