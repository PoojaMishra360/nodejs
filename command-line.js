const arg = process.argv;
console.log("port: " + arg[2]);
const http = require('http');
const port = arg[2] || 3000; // Default to port 3000 if no argument is provided
http.createServer((req, res) => {
 res.write(`<h2>Hello, World! Server is running on port ${port}</h2>`);
 res.end();
    
}).listen(port);