// Optional development preview. Never used as the production hosting service.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const site = path.resolve(__dirname, '../site');
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Choose a non-reserved preview port between 1024 and 65535.');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json; charset=utf-8' };
(async () => {
  const raw = await fs.readFile(path.join(site, '_headers'), 'utf8');
  const headers = Object.fromEntries(raw.split(/\r?\n/).filter(s => /^  \S/.test(s)).map(s => { const i = s.indexOf(':'); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }));
  const server = http.createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      const file = path.resolve(site, `.${pathname === '/' ? '/index.html' : pathname}`);
      if (!file.startsWith(site + path.sep)) { response.writeHead(403); response.end(); return; }
      const content = await fs.readFile(file);
      response.writeHead(200, { ...headers, 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
      response.end(content);
    } catch { response.writeHead(404); response.end('Not found'); }
  });
  server.listen(port, '0.0.0.0', () => console.log(`Static preview listening on port ${port}. Only site/ is served.`));
  server.on('error', error => { console.error(error.message); process.exitCode = 1; });
})().catch(error => { console.error(error.message); process.exitCode = 1; });
