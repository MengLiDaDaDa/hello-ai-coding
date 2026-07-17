const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hello AI Coding</title>
</head>
<body>
  <h1>hello ai coding</h1>
</body>
</html>`);
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
