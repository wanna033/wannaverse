const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { createServer } = require('../scripts/serve.cjs');
const root = path.resolve(__dirname, '..');
global.window = global;
require('../catalog-v5.js');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const match of html.matchAll(/<script src="content\/([^"]+\.js)"/g)) require('../content/' + match[1]);
require('../original-books.js');
require('../editorial-scenes.js');
require('../book-covers.js');
if (fs.existsSync(path.join(root, 'library-covers.js'))) require('../library-covers.js');
for (const book of [...WannaVerseCatalog, ...WannaOriginalBooks]) {
  const coverSrc = WannaBookCovers[book.id]?.src || global.WannaLibraryCovers?.[book.id];
  assert.ok(coverSrc && fs.existsSync(path.join(root, coverSrc)), 'Falta portada original de ' + book.id);
  for (const chapter of book.chapters) {
    const scenes = WannaEditorialScenes[book.id]?.[chapter.id];
    assert.equal(scenes?.length, 4, 'Faltan 4 láminas en ' + chapter.id);
    const uniqueSrcs = new Set(scenes.map(s => s.src));
    assert.equal(uniqueSrcs.size, 4, 'Láminas repetidas en el mismo capítulo ' + chapter.id);
    for (const scene of scenes) {
      assert.match(scene.src, /^assets\/illustrations\/editorial\/[a-f0-9]+\.webp$/);
      assert.ok(fs.existsSync(path.join(root, scene.src)), 'Falta ' + scene.src);
      assert.ok(scene.fromSentence < chapter.sentences.length);
      assert.ok(scene.credit);
    }
  }
}
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome']
  .filter(Boolean).find(p => fs.existsSync(p));
(async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({ executablePath, headless:true, args:['--no-sandbox'] });
    for (const viewport of [{width:390,height:844},{width:1440,height:900}]) {
      const page = await browser.newPage({viewport});
      await page.route('**/assets/firebase.js', r => r.fulfill({contentType:'text/javascript',body:fs.readFileSync(__dirname+'/cloud-mock.js','utf8')}));
      await page.goto('http://127.0.0.1:' + server.address().port);
      if (process.env.ART_SCREENSHOTS) await page.screenshot({path:process.env.ART_SCREENSHOTS + '/login-' + viewport.width + '.png'});
      await page.locator('#auth-gate [data-cloud="login"]').click();
      await page.locator('[data-tab="library"]').last().click();
      const cover = page.locator('.wv-book img').first();
      await cover.evaluate(img => img.decode());
      assert.ok(await cover.evaluate(img => img.naturalWidth >= 600));
      if (process.env.ART_SCREENSHOTS) await page.screenshot({path:process.env.ART_SCREENSHOTS + '/library-' + viewport.width + '.png'});
      await page.locator('[data-action="select-book"][data-book="principito"]').click();
      await page.locator('[data-action="open-chapter"][data-book="principito"]').first().click();
      const sceneImg = page.locator('.wv-editorial-plate img').first();
      await sceneImg.evaluate(img => img.decode());
      assert.ok(await sceneImg.evaluate(img => img.naturalWidth >= 1000));
      assert.equal(await page.locator('.wv-scene-controls button').count(), 4);
      assert.ok(await page.locator('.wv-sentence').count() > 5);
      if (process.env.ART_SCREENSHOTS) await page.screenshot({path:process.env.ART_SCREENSHOTS + '/reader-' + viewport.width + '.png'});
      await page.locator('[data-action="set-reader-mode"][data-mode="guide"]').first().click();
      await page.waitForFunction(() => state.isPlayingGuide);
      await page.locator('[data-action="continue-reading"]').click();
      assert.equal(await page.evaluate(() => state.activeChapterId), await page.evaluate(() => getBook(state.selectedBookId).chapters[1].id));
      assert.equal(await page.locator('[data-action="start-quiz"]').count(), 0);
      await page.close();
    }
    console.log('OK: portadas originales (33), 4 ilustraciones únicas por capítulo, explicación automática y navegación.');
  } finally { if (browser) await browser.close(); server.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
