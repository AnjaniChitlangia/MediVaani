const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, 'index.html'));
const assets = new Map([
  ...['/symptom-report.js', '/consultation.js', '/consultation-summary.js', '/doctor-dashboard.js', '/prescription-scanner.js', '/medication-reminders.js', '/emergency-phrasebook.js', '/service-worker.js']
    .map(url => [url, 'text/javascript; charset=utf-8']),
  ['/sample-prescription.png', 'image/png']
].map(([url, type]) => [url, {type, content:fs.readFileSync(path.join(__dirname, url.slice(1)))}]));
const server = http.createServer((request, response) => {
  const asset = assets.get(request.url);
  if (asset) {
    response.writeHead(200, { 'Content-Type': asset.type, 'Cache-Control': 'no-cache' }).end(asset.content);
    return;
  }
  if (!['/', '/index.html'].includes(request.url)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }).end(page);
});

server.listen(process.env.MEDIVAANI_PORT ? Number(process.env.MEDIVAANI_PORT) : 0, '127.0.0.1', () => {
  console.log('Open http://127.0.0.1:' + server.address().port);
});
