const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html'); // to understand the html tag we need to set this and h1 it can undesratnd but some tag they did not even h2 so thats the reason
  res.write("<h2>Hello, World! 55 server </h2>"); 
  res.end('Hello, World!');
}).listen(3000);