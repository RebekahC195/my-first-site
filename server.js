const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 8080;

http.createServer((req, res) => {
  fs.readFile(path.join(__dirname, 'index.html'), 'utf8', (err, html) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Could not load index.html');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
  });
}).listen(port, () => {
  console.log(`Server running on port ${port}`);
});
