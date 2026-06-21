
const querystring = require('querystring');
function userDataSubmit(req, res) {
    let body = [];
    req.on('data', (chunk) => {
        body.push(chunk);
    });
    req.on('end', () => {
        const parsedData = Buffer.concat(body).toString();
        let parsedObject = querystring.parse(parsedData);
        console.log(parsedObject);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write(`<h2>Form submitted successfully!</h2>
            <p>Username: ${parsedObject.name}</p>
            <p>Email: ${parsedObject.email}</p>
            `);
        res.end();
    });
}


module.exports = userDataSubmit;