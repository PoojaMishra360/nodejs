const http = require('http');

const server = http.createServer((req, res) => {
      res.setHeader('Content-Type', 'text/html'); 
    if(req.url === '/home') {
        res.write("<h2>Welcome to Home Page</h2>");
      
    } else if(req.url === '/about') {
        res.write("<h2>Welcome to About Page</h2>");
       
    } else if(req.url === '/') {
        res.write("<h2>Welcome to Root Page</h2>");
    }
      res.end();
}).listen(3000);