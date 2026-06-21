const http = require('http');

const server = http.createServer((req, res) => {
  res.write("<h1>Hello, World! 55</h1>");
  res.end('Hello, World!');
}).listen(3000);
