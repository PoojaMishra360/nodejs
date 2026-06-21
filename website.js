const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer((req, res) => {
    let filePath = './website' + req.url;
    console.log(`Request for ${req.url} received.`);
debugger;
    if (filePath === './website/') {
        filePath = './website/index.html';
    }
    
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    if (extname === '.css') contentType = 'text/css';
    if (extname === '.js') contentType = 'text/javascript';
    if (extname === '.json') contentType = 'application/json';
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 - Page Not Found</h1>');
            return;
        }
        
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
    
}).listen(4000, () => {
    console.log('Website running at http://localhost:4000');
});
