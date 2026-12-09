const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, 'index.html'));
const symptomReport = fs.readFileSync(path.join(__dirname, 'symptom-report.js'));
const server = http.createServer((request, response) => {
  if (request.url === '/symptom-report.js') {
    response.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' }).end(symptomReport);
    return;
  }
  if (!['/', '/index.html'].includes(request.url)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
});

server.listen(0, '127.0.0.1', () => {
  console.log('Open http://127.0.0.1:' + server.address().port);
});
