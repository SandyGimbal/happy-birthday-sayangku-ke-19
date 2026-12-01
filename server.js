/* Server lokal ringan untuk "Happy Birthday Dea Sri Dewi".
   - Mendukung HTTP Range (wajib agar video & audio bisa di-seek, terutama di Safari/iOS)
   - Otomatis pindah port jika 3000 sedang dipakai
   - NO_OPEN=1 untuk tidak membuka browser otomatis */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const ROOT = path.resolve(__dirname);
const START_PORT = Number(process.env.PORT) || 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg'
};

const server = http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(req.url.split('?')[0]); } catch (e) { res.writeHead(400); return res.end('Bad request'); }
  if (p === '/' || p === '') p = '/index.html';

  const full = path.normalize(path.join(ROOT, p));
  if (full !== ROOT && !full.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }

  fs.stat(full, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('404 Not Found: ' + p); }

    const base = { 'Content-Type': MIME[path.extname(full).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
    const range = req.headers.range;

    if (range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      let start = m && m[1] ? parseInt(m[1], 10) : 0;
      let end = m && m[2] ? parseInt(m[2], 10) : st.size - 1;
      if (m && !m[1] && m[2]) { start = Math.max(0, st.size - parseInt(m[2], 10)); end = st.size - 1; }
      if (start >= st.size || end >= st.size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { ...base, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
      return fs.createReadStream(full, { start, end }).on('error', () => res.destroy()).pipe(res);
    }

    res.writeHead(200, { ...base, 'Content-Length': st.size });
    fs.createReadStream(full).on('error', () => res.destroy()).pipe(res);
  });
});

function listen(port, tries = 0) {
  server.once('error', e => {
    if (e.code === 'EADDRINUSE' && tries < 10) return listen(port + 1, tries + 1);
    console.error(e); process.exit(1);
  });
  server.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log('=======================================================');
    console.log('  HAPPY BIRTHDAY DEA SRI DEWI  ·  ke-19');
    console.log('  Dipersembahkan dengan cinta oleh Sandy');
    console.log('=======================================================');
    console.log('  Server berjalan di: ' + url);
    console.log('  Tekan Ctrl+C untuk menghentikan.');
    console.log('=======================================================');
    if (!process.env.NO_OPEN) {
      const cmd = process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
      exec(cmd);
    }
  });
}
listen(START_PORT);
