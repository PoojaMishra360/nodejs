 const http = require('http');
 const userData =[
    {
        "name":"Pooja",
        "age": 33,
        "email": "pooja881@gmail.com"
    },
     {
        "name":"Mona",
        "age": 33,
        "email": "mona881@gmail.com"
    },
     {
        "name":"Rohit",
        "age": 33,
        "email": "rohit881@gmail.com"
    }


 ]

 http.createServer((req, res) => {

    res.setHeader('Content-Type', 'application/json'); // to understand the html tag we need to set this and h1 it can undesratnd but some tag they did not even h2 so thats the reason
    res.write(JSON.stringify(userData)); 
    res.end();
 }).listen(6000)

