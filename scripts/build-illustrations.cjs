// Original, deterministic storybook illustrations for WannaVerse.
// Run: node scripts/build-illustrations.cjs
const fs = require('node:fs');
const path = require('node:path');
global.window = global;
require('../catalog-v5.js');
require('../content/alicia.js');
require('../original-books.js');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'assets/illustrations/wannaverse');
fs.mkdirSync(out, {recursive:true});
const motifs = {
  principito: [
    ['boa','hat'],['box','sheep'],['planet','plane'],['planet','stars'],['baobab','sprout'],
    ['sunset','sunset'],['rose','thorns'],['rose','glassrose'],['planet','flight'],
    ['crown','throne'],['mirror','crown'],['bottle','glass'],['coins','stars'],
    ['lamp','planet'],['map','mountain'],['earth','stars'],['snake','desert'],
    ['flower','desert'],['mountain','echo'],['roses','rose'],['fox','wheat'],
    ['train','tracks'],['clock','flower'],['well','desert'],['bucket','well'],
    ['stars','flight'],['stars','desert']
  ],
  alicia: [
    ['rabbit','door'],['tears','mouse'],['tracks','mouse'],['house','door'],
    ['mushroom','sprout'],['cat','teapot'],['teapot','clock'],['roses','flamingo'],
    ['turtle','sea'],['lobster','sea'],['crown','court'],['door','river']
  ],
  esopo: [['crow','pitcher']],
  'habitos-atomicos': [['sprout','steps'],['desk','clock'],['chain','sprout'],['steps','target']],
  'monje-ferrari': [['garden','flower'],['lamp','mountain']],
  'padre-rico': [['ledger','balance'],['wheel','coins']],
  'ganar-amigos': [['conversation','ear'],['bridge','conversation']],
  'hombre-sentido': [['compass','mountain'],['candle','window']],
  'el-alquimista': [['compass','desert'],['stars','map']],
  'piense-rico': [['target','steps'],['chain','conversation']],
  'siete-habitos': [['compass','steps'],['balance','bridge']],
  'faro-preguntas': [['lighthouse','sea'],['telescope','stars'],['book','candle']]
};
const palettes = [
  ['#152344','#40577c','#efaa75','#f8d99a','#407b83','#183c50'],
  ['#172747','#495c91','#e5a5a7','#ffe1a0','#548c84','#234e5b'],
  ['#172d42','#497b83','#f3b780','#ffe2a3','#628c78','#284d54'],
  ['#251f47','#654d83','#e8a189','#f8d69c','#51828a','#303e62'],
  ['#253047','#776087','#e9a282','#ffe3aa','#528181','#334759'],
  ['#4b657e','#83a7ae','#f4c699','#fff0c4','#7c9d82','#476c6a'],
  ['#674b67','#ae7779','#f4b37b','#ffe5b0','#a08270','#665769'],
  ['#496478','#8db4be','#e9cbaa','#fff0bd','#789b85','#4a716f']
];
const motifLabel = {
  boa:'La boa y el sombrero',hat:'La mirada de los adultos',box:'La caja del cordero',sheep:'El cordero imaginado',
  planet:'El pequeño planeta',plane:'El avión en el desierto',baobab:'Las raíces del baobab',sprout:'Un brote',
  sunset:'El horizonte al atardecer',rose:'Una rosa especial',thorns:'Las espinas de la rosa',
  glassrose:'La rosa bajo el cristal',flight:'El viaje entre estrellas',crown:'La corona',throne:'El trono',
  mirror:'El espejo',bottle:'La botella',glass:'El vaso',coins:'Las monedas',lamp:'El farol',
  map:'El mapa',mountain:'Las montañas',earth:'El planeta Tierra',snake:'La serpiente',
  flower:'La flor',desert:'Las dunas',echo:'El eco de las montañas',roses:'El jardín de rosas',
  fox:'El encuentro con el zorro',wheat:'El campo de trigo',train:'El tren',tracks:'Las vías',
  clock:'El reloj',well:'El pozo',bucket:'El cubo de agua',stars:'Las estrellas',
  rabbit:'El conejo blanco',door:'La puerta diminuta',tears:'El charco de lágrimas',mouse:'El ratón',
  house:'La casa del conejo',mushroom:'La oruga y la seta',cat:'El gato sonriente',teapot:'La mesa del té',
  flamingo:'El juego de croquet',turtle:'La tortuga',sea:'La costa',lobster:'El baile marino',
  court:'El tribunal',river:'La orilla del río',crow:'El cuervo',pitcher:'El cántaro',
  steps:'Pasos pequeños',desk:'El escritorio',chain:'La cadena de hábitos',target:'La meta',
  garden:'El jardín',ledger:'El registro financiero',balance:'La balanza',wheel:'El movimiento',
  conversation:'La conversación',ear:'La escucha',bridge:'El puente',compass:'La brújula',
  candle:'La vela',window:'La ventana',lighthouse:'El faro',telescope:'El telescopio',book:'El cuaderno'
};
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const P = (d, fill, stroke='none', w=2, extra='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const E = (x,y,rx,ry,fill,stroke='none',w=2) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const G = (body, transform) => `<g transform="${transform}">${body}</g>`;
const ink='#24354b', gold='#efb65d', cream='#ffe3a8', red='#d96358', teal='#42968d', paper='#f5d7a0';
const line = (d,c=ink,w=2) => P(d,'none',c,w);
function star(x,y,r,c=cream) {
  return P(`M ${x} ${y-r} Q ${x+1} ${y-1} ${x+r} ${y} Q ${x+1} ${y+1} ${x} ${y+r} Q ${x-1} ${y+1} ${x-r} ${y} Q ${x-1} ${y-1} ${x} ${y-r} Z`,c);
}
function blossom(x=0,y=0,s=1) {
  let a='';
  for(let i=0;i<7;i++) a+=G(E(0,-12,9,15,red,'#923f52',1.5),`translate(${x} ${y}) scale(${s}) rotate(${i*360/7})`);
  return a+E(x,y,5*s,5*s,gold);
}
function plant(x,y,s=1) {
  return G(line('M0 0 Q-8 -38 2 -70',teal,4)+P('M-4 -20 Q-35 -43 -42 -32 Q-29 -11 -4 -20 M-3 -36 Q25 -60 31 -47 Q22 -30 -3 -36',teal)+blossom(2,-73,.85),`translate(${x} ${y}) scale(${s})`);
}
function tree(x,y,s=1) {
  return G(P('M-9 0 Q-2 -40 -10 -76 L7 -83 Q3 -37 13 0Z','#8d604d',ink,2)
    +line('M0 -48 L-27 -78 M1 -57 L25 -91','#8d604d',7)
    +E(-26,-88,35,27,'#4e8277',ink)+E(20,-96,37,29,'#639589',ink)
    +E(-2,-119,35,25,'#77a38d',ink)+line('M-46 -91 Q-35 -104 -20 -103 M2 -125 Q16 -128 25 -119','#a9c3a1',2),
    `translate(${x} ${y}) scale(${s})`);
}
function book() {
  return P('M-92 -52 Q-42 -70 0 -38 Q42 -70 92 -52 L90 9 Q44 -3 0 24 Q-44 -3 -90 9Z','#9c5647',ink,3)
    +P('M-87 -60 Q-42 -76 0 -45 Q42 -76 87 -60 L85 -2 Q42 -15 0 15 Q-42 -15 -85 -2Z',paper,ink,2)
    +line('M0 -44 V14 M-75 -45 Q-38 -53 -11 -35 M-75 -33 Q-38 -41 -11 -23 M12 -35 Q40 -53 75 -45 M12 -23 Q40 -41 75 -33','#b58b69',2);
}
function lamp() {
  return P('M-7 0 L-5 -97 L5 -97 L8 0Z','#40536b',ink,2)+E(0,1,27,6,ink)
    +P('M-24 -137 L-15 -94 L15 -94 L24 -137Z','#ffd87b',ink,3)
    +P('M-31 -137 L0 -158 L31 -137Z','#43516a',ink,3)+E(0,-158,5,5,gold)
    +line('M-10 -134 L-6 -96 M10 -134 L6 -96',ink,2)+star(0,-118,8);
}
function rose() {return plant(0,0,1.6);}
function box() {
  return P('M-70 -49 L12 -68 L77 -42 L-7 -19Z','#e9b66f',ink,3)
    +P('M-70 -49 L-67 1 L-7 28 L-7 -19Z','#b37551',ink,3)
    +P('M-7 -19 L77 -42 L72 5 L-7 28Z','#d6985d',ink,3)
    +line('M-40 -55 L25 -30 L25 17 M-38 -34 L-38 11','#936043',2)
    +E(48,-15,8,6,ink)+E(48,-15,3,2,cream);
}
function sheep() {
  let a=P('M-43 -30 L-43 3 M-17 -23 L-17 5 M27 -26 L27 5','none',ink,6);
  for(let i=0;i<9;i++) {const t=i*Math.PI*2/9;a+=E(Math.cos(t)*37,-48+Math.sin(t)*23,19,17,'#f2dcb2','#9f8e81',1.5);}
  return a+E(40,-48,17,21,'#53647a',ink)+E(49,-53,3,3,cream)+line('M47 -39 q8 4 12 -2',ink);
}
function planet() {
  return E(0,-7,108,35,'#746958',ink,3)+P('M-107 -10 Q-42 21 35 15 Q81 12 107 -10 Q69 45 0 43 Q-75 40 -107 -10Z','#504d64',ink,2)
    +E(-34,-16,18,5,'#aa936f')+E(57,-6,13,4,'#b69c72')+plant(-58,-20,.43);
}
function roseGlass() {
  return P('M-43 -8 L-43 -82 Q-43 -123 0 -123 Q43 -123 43 -82 L43 -8Z','#a3d7d2','none',1,'opacity=".3"')
    +rose()+P('M-43 -8 L-43 -82 Q-43 -123 0 -123 Q43 -123 43 -82 L43 -8Z','none','#b2d8db',3)
    +E(0,-5,51,7,'#806050',ink)+E(0,-127,9,6,'#a3d7d2',ink);
}
function crown() {
  return P('M-55 -7 L-67 -65 L-28 -40 L0 -80 L29 -40 L67 -65 L54 -7Z',gold,ink,3)
    +P('M-55 -17 Q0 -9 55 -17 L54 0 Q0 12 -54 0Z','#c58a44',ink,2)
    +[[-67,-65],[0,-80],[67,-65]].map(([x,y])=>E(x,y,6,6,cream,ink)).join('')
    +E(0,-5,7,5,red,ink);
}
function fox() {
  return P('M16 -29 Q78 -60 89 -24 Q85 1 36 2 L5 -5Z','#c66b3f',ink,3)
    +P('M71 -45 Q93 -39 89 -24 Q86 -12 75 -9 Q83 -24 66 -32Z',cream)
    +P('M-40 -6 Q-42 -48 -19 -63 Q11 -65 26 -29 L32 0Z','#cf7345',ink,3)
    +P('M-46 -74 L-51 -110 L-24 -91 L-4 -94 L15 -111 L12 -73 L-12 -53Z','#d47c4e',ink,3)
    +P('M-46 -74 L-13 -62 L12 -75 L-12 -53Z',cream)
    +E(-31,-77,3,3,ink)+E(-7,-77,3,3,ink)+E(-15,-62,4,3,ink);
}
function rabbit() {
  return G(E(-9,-95,8,28,'#e4d7c2',ink)+E(10,-95,8,28,'#e4d7c2',ink)
    +E(0,-37,23,32,'#e4d7c2',ink)+E(0,-72,21,19,'#e4d7c2',ink)
    +E(-7,-74,3,3,ink)+E(8,-74,3,3,ink)+P('M-5 -58 L-18 -18 L17 -18 L6 -58Z',red,ink)
    +E(25,-31,12,12,gold,ink)+line('M25 -38 V-31 L31 -27',ink), 'translate(0 0)');
}
function compass() {
  return E(0,-49,48,48,gold,ink,3)+E(0,-49,41,41,'#e9d2a0',ink,2)
    +P('M0 -86 L9 -54 L34 -49 L8 -43 L0 -12 L-8 -43 L-34 -49 L-8 -54Z',teal,ink)
    +P('M0 -86 L0 -49 L9 -54Z',red)+E(0,-49,5,5,gold,ink);
}
function clock() {
  let a=E(0,-48,44,44,gold,ink,3)+E(0,-48,37,37,paper,ink,2);
  for(let i=0;i<12;i++) a+=G(line('M0 -80 V-75',ink,2),`rotate(${i*30} 0 -48)`);
  return a+line('M0 -69 V-48 L17 -39',ink,3)+E(0,-48,4,4,red)+E(0,-96,12,5,gold,ink);
}
function mountain() {
  return P('M-125 0 L-38 -113 L-8 -77 L33 -142 L125 0Z','#49617b',ink,3)
    +P('M-68 -73 L-38 -113 L-8 -77 L-29 -86 L-39 -73 L-47 -84Z M6 -100 L33 -142 L63 -95 L39 -106 L29 -91 L22 -104Z',paper)
    +line('M-38 -71 L-65 -21 M34 -90 L6 -25 M45 -80 L76 -22','#7891a2',2);
}
function well() {
  return P('M-56 -35 L-49 4 Q0 25 49 4 L56 -35Z','#a57d64',ink,3)
    +E(0,-35,56,17,'#594b4e',ink,3)+E(0,-35,39,10,'#487d8a',ink)
    +line('M-47 -42 V-107 M47 -42 V-107 M0 -110 V-48','#845b45',7)
    +P('M-65 -100 L0 -133 L65 -100Z',red,ink,3)+line('M-44 -14 Q0 1 45 -14','#72594e',2);
}
function train() {
  return P('M-96 -49 H-30 V-87 H33 V-35 H88 L98 -6 H-96Z','#567d8b',ink,3)
    +P('M-25 -79 H23 V-49 H-25Z','#e8c48e',ink,2)+P('M48 -51 V-75 H65 V-51Z',red,ink)
    +[-66,-13,42,77].map(x=>E(x,-4,13,13,ink,gold,2)).join('')
    +line('M-109 12 H112',ink,4);
}
function door() {
  return P('M-40 0 V-81 Q-40 -123 0 -123 Q40 -123 40 -81 V0Z','#855f52',ink,4)
    +P('M-31 0 V-80 Q-31 -113 0 -113 Q31 -113 31 -80 V0Z','#ca9968',ink,2)
    +line('M-15 -97 V-4 M0 -110 V-4 M15 -97 V-4','#a37656',2)+E(20,-43,5,5,gold,ink);
}
function teapot() {
  return E(0,-32,39,30,'#6fa5a2',ink,3)+P('M-32 -41 Q-56 -44 -58 -66 L-69 -69 Q-68 -34 -36 -23Z','#6fa5a2',ink)
    +P('M34 -44 Q65 -62 63 -34 Q60 -16 35 -20','none',ink,6)
    +P('M-28 -57 Q0 -76 28 -57Z',gold,ink)+E(0,-71,7,5,gold,ink)
    +line('M-23 -30 Q0 -16 23 -30',cream,3);
}
function lighthouse() {
  return P('M-41 0 L-23 -109 H23 L41 0Z',paper,ink,3)
    +P('M-34 -40 L-30 -64 H30 L34 -40Z',red,ink)
    +P('M-27 -110 V-140 H27 V-110Z',gold,ink,3)+P('M-35 -140 L0 -160 L35 -140Z',red,ink,3)
    +line('M-11 -138 V-112 M11 -138 V-112',ink)+P('M-8 0 V-23 Q0 -34 8 -23 V0Z',ink);
}
function object(m) {
  switch(m) {
    case 'planet': return planet();
    case 'box': return box();
    case 'sheep': return sheep();
    case 'rose': case 'thorns': return rose();
    case 'glassrose': return roseGlass();
    case 'fox': return fox();
    case 'rabbit': return rabbit();
    case 'crown': case 'throne': return crown();
    case 'compass': return compass();
    case 'clock': return clock();
    case 'mountain': case 'echo': return mountain();
    case 'well': case 'bucket': return well();
    case 'train': case 'tracks': return train();
    case 'door': case 'window': return door();
    case 'teapot': case 'glass': case 'bottle': return teapot();
    case 'lamp': case 'candle': return lamp();
    case 'lighthouse': return lighthouse();
    case 'book': case 'ledger': case 'map': return book();
    case 'flower': case 'sprout': return plant(0,0,1.6);
    case 'baobab': case 'garden': return tree(0,0,1.15);
    case 'roses': case 'wheat': return [-55,-25,5,35,65].map((x,i)=>plant(x,0,.72+(i%2)*.18)).join('');
    case 'stars': case 'flight': return [[-45,-55,16],[0,-95,25],[50,-46,19],[20,-18,10]].map(([x,y,r])=>star(x,y,r,gold)).join('');
    case 'sunset': return E(0,-57,42,42,gold)+line('M-85 -16 Q0 -27 85 -16','#e29e6e',3);
    case 'earth': return E(0,-53,52,52,'#548a9d',ink,3)+P('M-32 -88 L-4 -97 L9 -81 L-1 -66 L-24 -63 L-16 -42 L-29 -27 L-42 -55Z M16 -81 L37 -75 L45 -52 L22 -45 L14 -22 L4 -38 L12 -62Z','#85a989');
    case 'boa': case 'hat': return P('M-97 -4 Q-75 -64 -21 -73 Q30 -82 56 -37 Q72 -17 100 -5 Q0 9 -97 -4Z','#997856',ink,3)+line('M-70 -25 Q-25 -53 17 -50','#c39b72',3);
    case 'snake': return line('M-82 -10 Q-30 -40 4 -12 Q37 10 53 -18 Q65 -39 34 -50 Q13 -62 33 -76 Q45 -85 58 -73',gold,11)+E(58,-73,12,7,gold,ink)+E(62,-75,2,2,ink);
    case 'plane': return P('M-93 -28 L-18 -36 L6 -80 L20 -77 L13 -34 L90 -29 L95 -18 L12 -16 L-7 11 L-22 10 L-17 -16 L-93 -17Z',paper,ink,3);
    case 'house': case 'desk': return P('M-59 0 V-55 L0 -96 L59 -55 V0Z','#c69570',ink,3)+P('M-73 -54 L0 -111 L73 -54Z',red,ink,3)+P('M-12 0 V-38 H12 V0Z',ink)+P('M-44 -47 H-24 V-28 H-44Z M24 -47 H44 V-28 H24Z',gold,ink);
    case 'mushroom': return P('M-17 0 Q-3 -29 -14 -58 H14 Q3 -29 17 0Z',paper,ink)+P('M-64 -56 Q-45 -111 0 -111 Q45 -111 64 -56Z',red,ink,3)+E(0,-56,64,8,'#d29972',ink);
    case 'cat': return P('M-46 -48 L-49 -92 L-20 -72 Q0 -84 20 -72 L49 -92 L46 -48 Q0 -11 -46 -48Z','#a88cb1',ink,3)+line('M-29 -50 Q0 -21 29 -50',cream,5)+E(-18,-59,4,4,gold)+E(18,-59,4,4,gold);
    case 'crow': return P('M-45 -12 Q-60 -41 -34 -60 Q-14 -79 14 -62 Q32 -79 47 -65 L70 -57 L47 -50 Q29 -10 -45 -12Z','#35475e',ink,3)+P('M-36 -43 Q-7 -56 13 -40 L-34 -16Z','#52657d')+E(37,-62,3,3,cream)+line('M-8 -13 L-13 0 M6 -14 L11 0',ink);
    case 'pitcher': return P('M-24 -80 H24 L19 -62 Q50 -30 30 0 H-30 Q-50 -30 -19 -62Z','#ba7958',ink,3)+P('M20 -61 Q58 -72 49 -38 Q45 -21 35 -22','none',ink,5)+E(0,-80,24,5,paper,ink);
    case 'target': return E(0,-49,46,46,red,ink)+E(0,-49,34,34,paper,ink)+E(0,-49,22,22,red,ink)+E(0,-49,8,8,gold,ink);
    case 'steps': return P('M-90 0 V-18 H-52 V-37 H-14 V-56 H24 V-75 H62 V-94 H90 V0Z','#b98768',ink,3)+line('M-90 -18 H-52 M-52 -37 H-14 M-14 -56 H24 M24 -75 H62',cream,2);
    case 'balance': return line('M0 -95 V0 M-55 -70 H55 M-50 -70 L-72 -26 L-28 -26Z M50 -70 L28 -26 L72 -26Z',gold,4)+E(0,0,26,5,ink);
    case 'coins': case 'wheel': return [0,1,2,3].map((n)=>E(n*5,-n*10,35,9,gold,ink,2)).join('');
    case 'chain': return [-45,-22,0,22,45].map((x,i)=>G(E(0,0,17,8,'none',gold,5),`translate(${x} ${-35+(i%2)*5}) rotate(${i%2?25:-25})`)).join('');
    case 'conversation': case 'ear': return P('M-68 -76 Q-68 -94 -48 -94 H10 Q27 -94 27 -73 V-48 Q27 -34 11 -34 H-31 L-49 -17 L-47 -34 H-53 Q-68 -34 -68 -51Z','#6a9b9c',ink,3)+P('M-6 -48 Q-6 -65 11 -65 H57 Q73 -65 73 -47 V-25 Q73 -10 57 -10 H46 L31 4 L31 -10 H11 Q-6 -10 -6 -26Z',gold,ink,3)+line('M-50 -70 H9 M-50 -57 H-10',cream,3);
    case 'bridge': return P('M-100 0 Q0 -99 100 0 L85 0 Q0 -68 -85 0Z','#b78b70',ink,3)+line('M-91 -6 V-30 M-55 -30 V-56 M-20 -43 V-68 M20 -43 V-68 M55 -30 V-56 M91 -6 V-30 M-91 -30 Q0 -108 91 -30',gold,3);
    case 'tears': case 'sea': case 'river': return P('M-100 -22 Q-55 -44 0 -24 T100 -24 V6 H-100Z','#6198a8',ink)+line('M-80 -16 Q-55 -26 -30 -17 M15 -13 Q42 -24 70 -13',cream,2);
    case 'mouse': case 'turtle': case 'lobster': case 'flamingo': return E(0,-25,39,23,'#68958b',ink)+E(39,-30,13,11,'#a3ba8c',ink)+E(43,-33,2,2,ink)+line('M-21 -7 L-33 0 M21 -7 L31 0',ink,5)+line('M-28 -29 Q0 -50 28 -29 M0 -45 V-5',ink,2);
    case 'court': return crown()+G(book(),'translate(0 10) scale(.55)');
    default: return compass();
  }
}
function traveler(kind='prince') {
  const alice=kind==='alice', hair=alice?'#d9a45c':'#c9944d', coat=alice?'#568da5':'#559987';
  let a=E(0,3,31,6,'#1c3644','none')+
    line('M-9 -31 L-12 0 L-20 3 M8 -31 L11 0 L19 3',ink,5)+
    P(alice?'M-12 -71 Q-26 -57 -26 -30 Q0 -21 26 -30 Q19 -57 12 -71Z':'M-12 -71 L-22 -34 Q0 -25 22 -34 L12 -71Z',coat,ink,2)+
    P('M-12 -68 Q-26 -61 -31 -45 L-26 -42 L-11 -55 M12 -68 Q26 -60 29 -48 L24 -45 L10 -56',coat,ink,2)+
    E(-28,-44,5,5,'#ebba89',ink,1)+E(27,-47,5,5,'#ebba89',ink,1)+
    E(0,-88,17,21,'#efbd89',ink,2)+
    P('M-16 -83 Q-24 -105 -4 -111 Q15 -115 19 -96 Q8 -103 -2 -94 Q-10 -100 -16 -83Z',hair,ink,2)+
    E(5,-87,1.8,2,ink)+line('M4 -79 Q9 -77 12 -81','#9b624f',1.5);
  a+=alice ? P('M-16 -98 Q-26 -91 -20 -65 L-13 -72 M14 -100 Q23 -92 18 -75',hair,ink,2)
    +P('M-9 -70 L0 -62 L9 -70 L7 -58 H-7Z',paper,ink,1)
    : P('M-13 -72 Q0 -65 13 -72 L14 -64 Q0 -57 -13 -65Z',gold,ink,1)
      +P('M-8 -65 Q-30 -69 -44 -56 Q-25 -59 -11 -58Z',gold,ink,1);
  return a;
}
function rng(seed) {
  return () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
}
function foliage(x,y,s,col) {
  let a=line('M0 0 Q-3 -47 8 -92',col,4);
  for(let i=0;i<5;i++) {
    const yy=-12-i*15, side=i%2?1:-1;
    a+=P(`M${i*1.2} ${yy} Q${side*34} ${yy-29} ${side*38} ${yy-12} Q${side*25} ${yy+1} ${i*1.2} ${yy}Z`,col);
  }
  return G(a,`translate(${x} ${y}) scale(${s})`);
}
function draw(volume,chapter,motif,variant,index,bookIndex) {
  const random=rng((bookIndex+1)*7919+(index+1)*113+variant*37);
  const pal=palettes[(bookIndex+Math.floor(index/3)+variant)%palettes.length];
  const [night,sky,horizon,light,land,shadow]=pal;
  const isPrince=volume.id==='principito', isAlice=volume.id==='alicia';
  const celestial=isPrince && index>=3 && index<=14;
  const desert=(isPrince && !celestial) || ['desert','compass'].includes(motif);
  const sea=['sea','river','lighthouse','bucket'].includes(motif);
  const indoors=['desk','ledger','book','teapot','court','mirror','throne','window','candle','bottle'].includes(motif);
  const sunX=(variant?170:680)+Math.floor(random()*90), sunY=80+Math.floor(random()*66);
  let stars='';
  for(let i=0;i<66;i++) {
    const x=24+random()*910,y=18+random()*180,r=.7+random()*1.5;
    stars+=E(x.toFixed(1),y.toFixed(1),r.toFixed(1),r.toFixed(1),light);
    if(i%17===0) stars+=star(x,y,5,light);
  }
  let clouds='';
  for(let i=0;i<4;i++) {
    const x=60+i*245+random()*45,y=98+random()*90;
    clouds+=G(P('M-65 0 Q-55 -12 -37 -9 Q-18 -34 5 -16 Q24 -24 39 -9 Q54 -11 70 0Z',light,'none',1,'opacity=".22"'),`translate(${x} ${y}) scale(${.65+random()*.5})`);
  }
  let ground='';
  if(sea) {
    for(let i=0;i<12;i++) {
      const y=316+i*15;
      ground+=line(`M${20+random()*85} ${y} Q240 ${y-8} 420 ${y} T${860+random()*90} ${y-2}`,i%2?light:sky,1.2);
    }
  } else {
    for(let i=0;i<33;i++) {
      const x=random()*960,y=348+random()*160;
      ground+=line(`M${x.toFixed(1)} ${y.toFixed(1)} q12 -4 24 -2`,i%2?light:shadow,1.4);
    }
  }
  let setting='';
  if(celestial) {
    setting=P('M0 0 H960 V540 H0Z','url(#sky)')+
      P('M0 0 H960 V540 H0Z','#141d39','none',1,'opacity=".68"')+
      P('M0 438 Q210 339 480 365 Q750 336 960 438 V540 H0Z','url(#floor)',ink,2)+
      P('M0 469 Q240 371 501 402 Q735 377 960 459 L960 487 Q747 408 496 432 Q247 409 0 501Z',land,'none',1,'opacity=".7"');
    for(let i=0;i<13;i++) {
      const x=30+random()*900,y=408+random()*110;
      setting+=E(x,y,5+random()*14,2+random()*4,shadow,'none',1);
    }
    setting+=line('M-20 179 Q190 59 397 102 M628 180 Q790 143 984 68',light,1);
  } else if(indoors) {
    setting=P('M0 0 H960 V320 H0Z',night)+
      P('M0 320 H960 V540 H0Z',shadow)+
      P('M105 280 V110 Q105 39 180 39 Q255 39 255 110 V280Z','url(#window)',gold,4)+
      line('M180 45 V280 M108 170 H252',gold,3);
    for(let i=0;i<8;i++) setting+=line(`M${i*160-80} 540 L${350+i*40} 320`,land,1.5);
  } else {
    setting=P('M0 270 Q120 200 240 247 T490 233 T730 246 T960 223 V540 H0Z',sky)+
      P('M0 294 Q120 243 255 286 T515 267 T770 286 T960 260 V540 H0Z',land)+
      P('M0 341 Q135 294 320 321 T620 309 T960 317 V540 H0Z',desert?'#c18b65':shadow)+
      P('M0 396 Q175 332 370 369 T685 357 T960 363 V540 H0Z','url(#floor)');
    if(!desert && !sea) {
      for(let i=0;i<9;i++) setting+=tree(15+i*116,305+random()*16,.25+random()*.22);
      if(isAlice) {
        setting+=tree(-10,386,1.35)+tree(973,378,1.5);
        for(let i=0;i<7;i++) setting+=plant(55+i*142,355+random()*28,.24+random()*.15);
      }
    }
    if(desert) {
      setting+=P('M0 389 Q180 315 348 350 Q200 343 0 430Z','#d89e72','none',1,'opacity=".8"')+
        P('M520 378 Q750 306 960 361 V398 Q779 350 520 378Z','#db9b70','none',1,'opacity=".65"');
      for(let i=0;i<8;i++) {
        const y=395+i*12;
        setting+=line(`M0 ${y} Q${110+i*12} ${y-32} ${220+i*18} ${y-25}`,'#e1ad83',1.4);
      }
    }
  }
  const mainX=variant?425:540, baseY=variant?400:392;
  const scale=['planet','earth','sunset','stars','flight','mountain','desert','sea','river','wheat','roses','garden'].includes(motif)?1.35:1.45;
  let focal=E(mainX,baseY+8,72*scale,8*scale,'#152a3c','none')+
    G(object(motif),`translate(${mainX} ${baseY}) scale(${scale})`);
  if(isPrince || isAlice) {
    const personX=variant?640:310;
    focal+=G(traveler(isAlice?'alice':'prince'),`translate(${personX} ${baseY+7}) scale(1.23)`);
    focal+=line(`M${personX-27} ${baseY+14} q35 5 60 -1`,light,1);
  } else {
    focal+=G(book(),`translate(${variant?650:300} 415) scale(.5) rotate(-8)`);
  }
  let front=P('M0 489 Q110 452 220 487 T450 506 Q590 474 730 495 T960 470 V540 H0Z',night);
  if(!indoors && !sea) {
    front+=foliage(20,520,1.4,shadow)+foliage(925,525,1.7,shadow)+
      foliage(77,520,.85,land)+foliage(875,532,.9,land);
  }
  const motion=motif==='sunset' || motif==='stars' || motif==='flight' ? 'class="glow"' : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="${esc(motifLabel[motif]||chapter.title)}">
<defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${night}"/><stop offset=".62" stop-color="${sky}"/><stop offset="1" stop-color="${horizon}"/></linearGradient>
 <linearGradient id="floor" x2=".6" y2="1"><stop stop-color="${land}"/><stop offset="1" stop-color="${shadow}"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="${light}" stop-opacity=".75"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
 <linearGradient id="window" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${horizon}"/></linearGradient>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/></filter>
</defs>
<style>.glow{animation:glow 5s ease-in-out infinite alternate}.drift{animation:drift 14s ease-in-out infinite alternate;transform-origin:center}
@keyframes glow{from{opacity:.75}to{opacity:1}}@keyframes drift{from{transform:translateX(-4px)}to{transform:translateX(4px)}}
@media(prefers-reduced-motion:reduce){.glow,.drift{animation:none}}</style>
<path fill="url(#sky)" d="M0 0H960V540H0Z"/>
${stars}
<g ${motion}><circle cx="${sunX}" cy="${sunY}" r="87" fill="url(#halo)"/><circle cx="${sunX}" cy="${sunY}" r="30" fill="${light}"/></g>
<g class="drift">${clouds}</g>
${setting}${ground}${focal}${front}
<path d="M0 0H960V540H0Z" filter="url(#grain)" opacity=".075" pointer-events="none"/>
<path d="M17 44V17H44 M916 17H943V44 M17 496V523H44 M916 523H943V496" fill="none" stroke="${light}" stroke-width="1.5" opacity=".55"/>
</svg>`;
}
const manifest={};
for(const [bookIndex,book] of [...WannaVerseCatalog,...WannaOriginalBooks].entries()) {
  manifest[book.id]={};
  const list=motifs[book.id];
  if(!list || list.length!==book.chapters.length) throw Error('Faltan escenas para '+book.id);
  for(const [i,chapter] of book.chapters.entries()) {
    manifest[book.id][chapter.id]=list[i].map((motif,v)=>{
      if(!motifLabel[motif]) throw Error('Sin título '+motif);
      const name=chapter.id+'-'+(v+1)+'.svg';
      fs.writeFileSync(path.join(out,name),draw(book,chapter,motif,v,i,bookIndex),'utf8');
      return {src:'assets/illustrations/wannaverse/'+name,caption:motifLabel[motif],
        fromSentence:v?Math.max(1,Math.floor(chapter.sentences.length*.55)):0};
    });
  }
}
fs.writeFileSync(path.join(root,'visual-scenes.js'),'window.WannaVisualScenes = '+JSON.stringify(manifest)+';\n','utf8');
console.log('Ilustraciones originales generadas para '+Object.keys(manifest).length+' libros.');
