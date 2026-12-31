// Mueve las imágenes base64 de catalog-v5.js a assets/img/principito/*.jpg.
// Uso: node scripts/extract-images.cjs   (se puede ejecutar más de una vez)
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const catalog = path.join(root, 'catalog-v5.js');
const folder = 'assets/img/principito';
fs.mkdirSync(path.join(root, folder), { recursive: true });

let count = 0;
const source = fs.readFileSync(catalog, 'utf8');
const output = source.replace(
  /\b(k\d+)(\s*:\s*)(["'])data:image\/jpeg;base64,([A-Za-z0-9+/=]+)\3/g,
  (_, key, colon, quote, data) => {
    const file = folder + '/' + key + '.jpg';
    fs.writeFileSync(path.join(root, file), Buffer.from(data, 'base64'));
    count++;
    return key + colon + quote + file + quote;
  }
);

if (!count) {
  console.log('No quedan imágenes base64 por extraer.');
} else {
  fs.writeFileSync(catalog, output);
  console.log('Extraídas ' + count + ' imágenes en ' + folder + '.');
}
