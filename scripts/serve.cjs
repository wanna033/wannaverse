const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.json':'application/json', '.mp3':'audio/mpeg', '.webp':'image/webp', '.jpg':'image/jpeg' };
function createServer() {
  return http.createServer((req, res) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { res.writeHead(400).end(); return; }
    const file = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404).end(); return; }
      const headers = { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Accept-Ranges':'bytes' };
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
      if (range) {
        const start = Number(range[1]), end = Math.min(range[2] ? Number(range[2]) : data.length - 1, data.length - 1);
        if (start > end || start >= data.length) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + data.length }).end(); return;
        }
        const part = data.subarray(start, end + 1);
        res.writeHead(206, { ...headers, 'Content-Range':`bytes ${start}-${end}/${data.length}`, 'Content-Length':part.length }).end(part);
      } else res.writeHead(200, { ...headers, 'Content-Length':data.length }).end(data);
    });
  });
}
module.exports = { createServer };
if (require.main === module) createServer().listen(process.env.PORT || 3000, '127.0.0.1', () => console.log('WannaVerse en http://localhost:' + (process.env.PORT || 3000)));
