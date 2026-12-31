// Renderiza la tarjeta de marca que usan WhatsApp y otros servicios.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '..');
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome']
  .filter(Boolean).find(p => fs.existsSync(p));
const data = (file, type) => 'data:' + type + ';base64,' + fs.readFileSync(path.join(root, file)).toString('base64');
(async () => {
  const browser = await chromium.launch({executablePath, headless:true, args:['--no-sandbox']});
  try {
    const page = await browser.newPage({viewport:{width:1200,height:630}, deviceScaleFactor:1});
    await page.setContent(`<!doctype html><html><head><style>
      *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;background:#091727;color:#f7f4eb;font-family:Arial,sans-serif}
      .art{position:absolute;inset:0;background-image:linear-gradient(90deg,#091727 0%,#091727f5 30%,#091727a8 57%,#09172724 100%),url('${data('assets/login-world.webp','image/webp')}');background-size:cover;background-position:center}
      .frame{position:absolute;inset:22px;border:1px solid #9edbc343;border-radius:22px}
      .content{position:absolute;left:74px;top:64px;width:670px}
      .brand{display:flex;align-items:center;gap:15px;font-size:29px;font-weight:700;letter-spacing:-1.3px}
      .brand img{width:62px;height:62px}
      .tag{color:#7de7cc;text-transform:uppercase;letter-spacing:3px;font-size:14px;font-weight:700;margin-top:63px}
      h1{font-family:Georgia,serif;font-size:76px;line-height:1.04;font-weight:400;letter-spacing:-3px;margin:18px 0}
      p{font-size:23px;line-height:1.4;color:#d1e0e9;width:540px;margin:0}
      .line{position:absolute;bottom:52px;left:74px;width:1052px;height:1px;background:linear-gradient(90deg,#75d5be88,transparent)}
      .foot{position:absolute;bottom:32px;left:74px;font-size:13px;letter-spacing:2px;color:#9bb9c7;text-transform:uppercase}
      </style></head><body><div class="art"></div><div class="frame"></div><div class="content">
      <div class="brand"><img src="${data('assets/mark.svg','image/svg+xml')}">WannaVerse</div>
      <div class="tag">Biblioteca de lectura y audio</div><h1>Lee, escucha<br>y comprende.</h1>
      <p>Historias y explicaciones para aprender a tu ritmo.</p></div><div class="line"></div>
      <div class="foot">WannaVerse · Tu espacio de lectura</div></body></html>`);
    await page.screenshot({path:path.join(root,'assets/share-card-v2.jpg'), type:'jpeg', quality:90});
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
