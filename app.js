console.log("Hello, Node.js!");

function greet(name) {
    return `Hello, ${name}!`;
}

const name = "Hi, Pooja Here";
console.log(greet(name));

var fs = require('fs');
fs.writeFileSync('greeting.txt', greet(name), function(err) {
    if (err) {
        return console.log(err);
    }
    console.log('Greeting saved to greeting.txt');
});