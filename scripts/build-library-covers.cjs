// Portadas editoriales propias a partir de las láminas acreditadas del proyecto.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = path.resolve(__dirname, '..');
global.window = global;
require('../catalog-v5.js');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const m of html.matchAll(/<script src="content\/([^"]+\.js)"/g))
  if (m[1] !== 'reading-companion.js') require('../content/' + m[1]);
require('../original-books.js');
require('../editorial-scenes.js');
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome']
  .filter(Boolean).find(p => fs.existsSync(p));
const out = path.join(root, 'assets', 'library-covers');
fs.mkdirSync(out, {recursive:true});
const palettes = [['#112a3e','#0a1728','#79e4cb'],['#26354f','#111b2d','#edc58a'],
  ['#17403e','#0b222c','#8fe0b9'],['#3c2845','#191a32','#e5b4d6'],['#3d3029','#1c202d','#efca89']];
const data = (file, type) => 'data:' + type + ';base64,' + fs.readFileSync(path.join(root,file)).toString('base64');
(async () => {
  const browser = await chromium.launch({executablePath,headless:true,args:['--no-sandbox']});
  const page = await browser.newPage();
  const covers = {}, credits = {};
  try {
    for (const book of [...WannaOriginalBooks, ...WannaVerseCatalog]) {
      const scene = WannaEditorialScenes[book.id][book.chapters[0].id][0];
      const palette = palettes[Array.from(book.id).reduce((a,c) => a+c.charCodeAt(0),0) % palettes.length];
      const image = await page.evaluate(async ({art, logo, title, author, label, palette}) => {
        const load = src => new Promise((resolve,reject) => {const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src;});
        const [picture, mark] = await Promise.all([load(art),load(logo)]);
        const c=document.createElement('canvas');c.width=600;c.height=840;
        const x=c.getContext('2d');
        const bg=x.createLinearGradient(0,0,600,840);bg.addColorStop(0,palette[0]);bg.addColorStop(1,palette[1]);
        x.fillStyle=bg;x.fillRect(0,0,600,840);
        x.strokeStyle=palette[2]+'55';x.lineWidth=1;x.strokeRect(20,20,560,800);
        x.drawImage(mark,42,40,46,46);
        x.fillStyle=palette[2];x.font='700 15px Arial';x.fillText('WANNAVERSE',100,61);
        x.fillStyle='#c4d4df';x.font='14px Arial';x.fillText(label.toUpperCase(),100,80);
        const wrap=(text,font,max) => {x.font=font;let lines=[],line='';for(const word of text.split(/\s+/)){const next=line?line+' '+word:word;if(line&&x.measureText(next).width>max){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);return lines;};
        let size=52, lines;
        do {lines=wrap(title,size+'px Georgia',510);if(lines.length<=3)break;size-=3;} while(size>32);
        x.fillStyle='#fff7e8';x.font=size+'px Georgia';
        const top=128;lines.forEach((line,i)=>x.fillText(line,44,top+i*(size+5)));
        const artTop=Math.max(220,top+(lines.length-1)*(size+5)+40), artH=690-artTop;
        const w=512,h=artH,scale=Math.max(w/picture.width,h/picture.height);
        const sw=w/scale,sh=h/scale;
        x.save();x.beginPath();x.rect(44,artTop,w,h);x.clip();
        x.drawImage(picture,(picture.width-sw)/2,(picture.height-sh)/2,sw,sh,44,artTop,w,h);x.restore();
        x.strokeStyle=palette[2]+'88';x.strokeRect(43.5,artTop-.5,w+1,h+1);
        x.fillStyle=palette[2];x.fillRect(44,716,52,3);
        x.fillStyle='#d9e4e9';x.font='23px Georgia';
        const authors=wrap(author||'WannaVerse','23px Georgia',505);
        authors.slice(0,2).forEach((line,i)=>x.fillText(line,44,755+i*26));
        return c.toDataURL('image/webp',.9).split(',')[1];
      }, {art:data(scene.src,'image/webp'),logo:data('assets/mark.svg','image/svg+xml'),
        title:(book.id==='principito'?'El Principito':book.title).replace(/\s+\((?:Guía|Libro completo).*$/i,''),
        author:book.author,
        label:book.id==='faro-preguntas'?'Relato original':['principito','alicia','esopo'].includes(book.id)?'Lectura adaptada':'Guía de ideas',palette});
      const file='assets/library-covers/'+book.id+'.webp';
      fs.writeFileSync(path.join(root,file),Buffer.from(image,'base64'));
      covers[book.id]=file;
      credits[book.id]={artwork:scene.credit, source:scene.creditUrl || 'Acuarela del proyecto'};
    }
    fs.writeFileSync(path.join(root,'library-covers.js'),'window.WannaLibraryCovers = '+JSON.stringify(covers)+';\n');
    fs.writeFileSync(path.join(out,'credits.json'),JSON.stringify(credits,null,2)+'\n');
    console.log(Object.keys(covers).length+' portadas creadas.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
