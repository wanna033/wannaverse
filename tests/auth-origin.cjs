const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '..');
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome']
  .filter(Boolean).find(p => fs.existsSync(p));
(async () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /property="og:image" content="https:\/\/wanna033\.github\.io\/wannaverse\/assets\/share-card-v2\.jpg"/);
  assert.ok(fs.statSync(path.join(root, 'assets/share-card-v2.jpg')).size > 10000);
  const browser = await chromium.launch({executablePath, headless:true, args:['--no-sandbox']});
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
    await page.locator('#gate-web-link').waitFor({state:'visible'});
    assert.equal(await page.locator('#gate-web-link').getAttribute('href'), 'https://wanna033.github.io/wannaverse/');
    assert.ok(await page.locator('#auth-gate [data-cloud="login"]').isDisabled());
    assert.equal(await page.locator('#app-main').isVisible(), false);
    console.log('OK: acceso local guiado y metadatos para compartir.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
