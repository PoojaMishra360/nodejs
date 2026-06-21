const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    try {
        const data = fs.readFileSync("html/web.html", 'utf8');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    } catch (err) {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end("404 Not Found");
    }
}).listen(3600, () => {
    console.log("Server running at http://localhost:3600");
});