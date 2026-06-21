const http = require('http');
const UserInputForm = require('./UserInputForm');
const userDataSubmit = require('./userDataSubmit');
const server = http.createServer((req, res) => { 
    if(req.url === '/') {
       UserInputForm(req, res);
    } else if(req.url === '/submit') {
        userDataSubmit(req, res);
    }
  }).listen(3800);