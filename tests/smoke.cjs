const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright-core');
const { createServer } = require('../scripts/serve.cjs');
const candidates = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'].filter(Boolean);
const executablePath = candidates.find(p => fs.existsSync(p));
if (!executablePath) throw new Error('Define CHROME_PATH con la ruta de Chrome o Chromium.');
(async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({ executablePath, headless:true, args:['--no-sandbox'] });
    const page = await browser.newPage({ viewport:{width:390,height:844} });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/assets/firebase.js', r => r.fulfill({contentType:'text/javascript',body:fs.readFileSync(__dirname+'/cloud-mock.js','utf8')}));
    await page.goto('http://127.0.0.1:' + server.address().port);
    assert.equal(await page.locator('#auth-gate').isVisible(), true);
    assert.equal(await page.locator('#app-main').isVisible(), false);
    await page.locator('#auth-gate [data-cloud="login"]').click();
    await page.locator('#app-main').waitFor({state:'visible'});
    await page.locator('[data-action="open-chapter"]').first().click();
    await page.locator('[data-action="set-reader-mode"][data-mode="guide"]').first().click();
    await page.locator('#chapter-note-input').fill('Una reflexión de prueba.');
    await page.locator('[data-action="save-chapter-note"]').click();
    await page.locator('[data-action="start-quiz"]').click();
    for (let i=0; i<20; i++) {
      if (await page.locator('[data-action="back-to-path"]').count()) break;
      const correct = await page.evaluate(() => getChapter(state.selectedBookId, state.activeChapterId).quiz[state.quiz.index].correct);
      await page.locator('[data-action="select-option"][data-idx="' + correct + '"]').click();
      await page.locator('[data-action="check-answer"]').click();
      await page.locator('[data-action="next-question"]').click();
    }
    await page.locator('[data-action="back-to-path"]').click();
    await page.locator('[data-tab="profile"]').last().click();
    assert.equal(await page.getByText('Historial de lectura').count(), 1);
    const snap = await page.evaluate(() => WannaVerseApp.snapshot());
    assert.ok(snap.completedChapters.length >= 1 && snap.xp > 0);
    assert.ok(snap.history.some(h => h.kind === 'completed'));
    assert.ok(Object.values(snap.chapterNotes).includes('Una reflexión de prueba.'));
    await page.reload();
    await page.locator('#app-main').waitFor({state:'visible'});
    assert.equal(await page.evaluate(() => WannaVerseApp.snapshot().xp), snap.xp);
    await page.locator('[data-tab="notebook"]').last().click();
    await page.locator('[data-sub="flashcards"]').click();
    await page.locator('[data-action="flip-flashcard"]').click();
    await page.locator('[data-action="review-known"]').click();
    assert.ok(Object.keys(await page.evaluate(() => WannaVerseApp.snapshot().reviewSchedule)).length);
    await page.locator('[data-tab="create"]').last().click();
    await page.locator('#inp-title').fill('Libro de prueba');
    await page.locator('#inp-chapter').fill('Inicio');
    await page.locator('#inp-text').fill('Era una mañana tranquila. El sol iluminaba la plaza.');
    await page.locator('#inp-meaning').fill('Observar el entorno.');
    await page.locator('#create-book-form button[type="submit"]').click();
    assert.equal(await page.evaluate(() => WannaVerseApp.snapshot().customBooks.length), 1);
    await page.locator('[data-tab="library"]').last().click();
    await page.locator('#lib-search-inp').fill('Principito');
    await page.locator('[data-action="select-book"][data-book="principito"]').click();
    assert.equal(await page.evaluate(() => getBook('principito').chapters.length), 27);
    await page.locator('[data-action="open-chapter"][data-book="principito"]').first().click();
    assert.equal(await page.locator('.wv-scene').count(), 1);
    await page.locator('[data-action="back-to-path"]').click();
    await page.locator('[data-action="start-lightning"]').click();
    assert.equal(await page.evaluate(() => state.quiz.customQuestions.length), 4);
    await page.locator('[data-action="exit-quiz"]').click();
    await page.locator('[data-tab="create"]').last().click();
    await page.locator('[data-action="toggle-json-import"]').click();
    await page.locator('#json-book').fill(JSON.stringify({title:'Libro JSON',chapters:[{
      title:'Inicio',sentences:['Una frase.','Otra frase.'],
      quiz:[{question:'¿Cuál?',options:['Una','Otra'],correct:0,explanation:'La primera.'}]
    }]}));
    await page.locator('[data-action="import-json-book"]').click();
    assert.equal(await page.evaluate(() => WannaVerseApp.snapshot().customBooks.length), 2);
    assert.deepEqual(errors, []);
    console.log('OK: lectura, guía, notas, examen, historial, persistencia, repaso y creación en móvil.');
  } finally { if (browser) await browser.close(); server.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
