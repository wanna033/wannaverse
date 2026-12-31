const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

const root = path.resolve(__dirname, '..');
const exe = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean).find(p => fs.existsSync(p));

(async () => {
  const browser = await chromium.launch({ executablePath: exe, headless: true, args: ['--no-sandbox'] });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
    await ctx.setOffline(true);
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.goto(pathToFileURL(path.join(root, 'offline.html')).href);
    await page.locator('#app-main').waitFor({ state: 'visible' });
    await page.locator('[data-tab="library"]').last().click();
    const covers = page.locator('.wv-book img');
    assert.equal(await covers.count(), 33);
    await covers.first().evaluate(i => i.decode());
    assert.ok(await covers.first().evaluate(i => i.naturalWidth >= 600));
    await page.locator('[data-action="select-book"][data-book="habitos-atomicos"]').click();
    await page.locator('[data-action="open-chapter"][data-book="habitos-atomicos"]').first().click();
    const sc = page.locator('.wv-editorial-plate img').first();
    await sc.evaluate(i => i.decode());
    assert.ok(await sc.evaluate(i => i.naturalWidth >= 1000));
    assert.equal(await page.locator('.wv-scene-controls button').count(), 4);
    assert.deepEqual(errs, []);
    console.log('OK OFFLINE: 33 portadas originales, 4 escenas/cap y 0 errores completamente sin WiFi.');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
