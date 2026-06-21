const http = require('http');

const fs = require('fs');
const querystring = require('querystring');
const { ByteLengthQueuingStrategy } = require('stream/web');

http.createServer((req, res) => {
fs.readFile("html/form.html", 'utf8', (err, data) => {
    if(err) {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end("404 Not Found");
        return;
    }
  if(req.url === '/') {

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    } else if(req.url === '/submit') {
          let formData = [];
     req.on('data', (chunk) => {
        formData.push(chunk);

    });
    req.on('end', () => {
        const parsedData = Buffer.concat(formData).toString();
        let parsedObject = querystring.parse(parsedData);
        console.log(parsedObject);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write(`<h2>Form submitted successfully!</h2>
            <p>Username: ${parsedObject.name}</p>
            <p>Email: ${parsedObject.email}</p>
            `);

            let fileContent = `Username: ${parsedObject.name}, Email: ${parsedObject.email}\n`;
            fs.writeFileSync( "text/" + parsedObject.name + ".txt", fileContent);
            console.log("File created successfully!");
            res.end();
    })
        
    }
})

}).listen(3000)