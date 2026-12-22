const http = require('http');

const port = process.env.PORT || 8080;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Hello World</title>
<style>
  body {
    background: #cdeffd;
    font-family: Arial, sans-serif;
    text-align: center;
    padding-top: 60px;
  }
  h1 {
    color: #2c3e50;
  }
  .goose {
    font-size: 120px;
    display: inline-block;
    animation: dance 1.2s ease-in-out infinite;
  }
  @keyframes dance {
    0%   { transform: translateY(0) rotate(0deg); }
    25%  { transform: translateY(-20px) rotate(-10deg); }
    50%  { transform: translateY(0) rotate(0deg); }
    75%  { transform: translateY(-20px) rotate(10deg); }
    100% { transform: translateY(0) rotate(0deg); }
  }
</style>
</head>
<body>
  <h1>Hello World!</h1>
  <div class="goose">\u{1FABF}</div>
  <p>This goose is dancing because the deployment worked.</p>
</body>
</html>`;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}).listen(port, () => {
  console.log(`Server running on port ${port}`);
});
