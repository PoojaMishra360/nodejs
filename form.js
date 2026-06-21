const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    if(req.url === '/') {
        res.write(`<form action='/submit' method='post'>
            <input type='text' name='username' placeholder='Enter your name'/>
                <button type='submit'>Submit</button></form>`);
              

    } else if(req.url === '/submit') { 
  res.write("<h2>Form submitted successfully!</h2>");
;
    }
  res.end()
}).listen(3000);