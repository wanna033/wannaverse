const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { createServer } = require('../scripts/serve.cjs');
const candidates = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'].filter(Boolean);
const executablePath = candidates.find(p => fs.existsSync(p));
if (!executablePath) throw new Error('Define CHROME_PATH con la ruta de Chrome o Chromium.');
const root = path.resolve(__dirname, '..');
global.window = global;
require('../assets/narration/manifest.js');
const tracks = Object.values(WannaNarrationManifest);
const expected = JSON.parse(require('node:child_process').execFileSync('node', ['scripts/export-narration.cjs'],
  {cwd:root, maxBuffer:10 * 1024 * 1024}));
assert.equal(tracks.length, expected.length);
for (const track of expected) {
  assert.deepEqual(WannaNarrationManifest[track.key]?.segments, track.segments, 'Texto desactualizado: ' + track.key);
}
for (const track of tracks) {
  assert.ok(fs.statSync(path.join(root, track.src)).size > 1000);
  assert.equal(track.cues.length, track.segments.length);
  assert.equal(track.cues[0], 0);
  assert.ok(track.cues.every((n, i) => Number.isFinite(n) && (!i || n > track.cues[i-1])));
}
(async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({ executablePath, headless:true, args:['--no-sandbox'] });
    const page = await browser.newPage({viewport:{width:1280,height:800}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/assets/firebase.js', r => r.fulfill({contentType:'text/javascript',body:fs.readFileSync(__dirname+'/cloud-mock.js','utf8')}));
    await page.goto('http://127.0.0.1:' + server.address().port);
    await page.locator('#auth-gate').waitFor({state:'visible'});
    const invalid = await page.evaluate(async () => {
      const tracks = Object.entries(WannaNarrationManifest);
      const invalid = [];
      for (let i = 0; i < tracks.length; i += 8) {
        await Promise.all(tracks.slice(i, i + 8).map(([key, track]) => new Promise(resolve => {
          const audio = new Audio();
          const finish = valid => {
            if (!valid) invalid.push({key, duration:String(audio.duration), cue:track.cues.at(-1), error:audio.error?.message});
            clearTimeout(timer);
            audio.onloadedmetadata = audio.onerror = null;
            audio.removeAttribute('src'); audio.load(); resolve();
          };
          const timer = setTimeout(() => finish(false), 20000);
          audio.preload = 'metadata';
          audio.onloadedmetadata = () => finish(Number.isFinite(audio.duration) && audio.duration > track.cues.at(-1));
          audio.onerror = () => finish(false);
          audio.src = track.src;
        })));
      }
      return invalid;
    });
    assert.deepEqual(invalid.slice(0, 5), [], 'Pistas con duración o formato incorrectos: ' + invalid.length);
    await page.locator('#auth-gate [data-cloud="login"]').click();
    await page.locator('#app-main').waitFor({state:'visible'});
    await page.locator('[data-tab="library"]').last().click();
    await page.locator('[data-action="select-book"][data-book="principito"]').click();
    await page.locator('[data-action="open-chapter"][data-book="principito"]').first().click();
    await page.locator('[data-action="toggle-play"]').click();
    await page.waitForFunction(() => state.isPlaying && narrationPlayer.audio && narrationPlayer.audio.currentTime > 0.3);
    await page.waitForFunction(() => state.currentSentenceIdx > 0, null, {timeout:30000});
    assert.equal(await page.locator('.sentence-active').count(), 1);
    assert.equal(await page.locator('.sentence-active').getAttribute('id'), 'sentence-' + await page.evaluate(() => state.currentSentenceIdx));
    await page.locator('[data-action="toggle-play"]').click();
    const paused = await page.evaluate(() => ({time:narrationPlayer.audio.currentTime, playing:state.isPlaying}));
    assert.equal(paused.playing, false);
    await page.waitForTimeout(400);
    assert.ok(Math.abs(await page.evaluate(() => narrationPlayer.audio.currentTime) - paused.time) < 0.1);
    await page.locator('#reader-progress').evaluate(el => { el.value = Math.min(2, Number(el.max)); el.dispatchEvent(new Event('change', {bubbles:true})); });
    const idx = await page.evaluate(() => state.currentSentenceIdx);
    await page.locator('[data-action="toggle-play"]').click();
    await page.waitForFunction(() => narrationPlayer.audio && !narrationPlayer.audio.paused);
    assert.ok(await page.evaluate(() => narrationPlayer.audio.currentTime >= WannaNarrationManifest[narrationPlayer.key].cues[state.currentSentenceIdx] - 0.3));
    assert.equal(idx, Math.min(2, await page.locator('#reader-progress').getAttribute('max') * 1));
    await page.locator('[data-action="set-reader-mode"][data-mode="guide"]').first().click();
    await page.locator('[data-action="toggle-play-guide"]').click();
    await page.waitForFunction(() => state.isPlayingGuide && narrationPlayer.audio && narrationPlayer.audio.currentTime > 0.3);
    await page.locator('[data-action="play-guide-section"][data-sec="2"]').click();
    assert.equal(await page.evaluate(() => state.guideSectionIdx), 2);
    await page.locator('[data-action="toggle-play-guide"]').click();
    assert.equal(await page.evaluate(() => state.isPlayingGuide), false);
    await page.locator('[data-action="back-to-path"]').click();
    assert.equal(await page.evaluate(() => narrationPlayer.audio), null);
    assert.deepEqual(errors, []);
    console.log('OK: ' + tracks.length + ' pistas, marcas, reproducción real, pausa, salto, guía y cierre.');
  } finally { if (browser) await browser.close(); server.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
