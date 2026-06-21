const fs = require('fs');
console.log(process.argv);
const operation = process.argv[2]; // take the operation from command line argument (taking value from terminal)
const filename = process.argv[3];
const filepath = "text/" + filename + ".txt";

if (operation === 'write') {
    fs.writeFile(filepath, "Hello, World!", (err) => {

        if (err) {
            console.error("Error writing to file:", err);
        } else {
            console.log("File written successfully!");
        }
    });


} else if (operation === 'read') {
    fs.readFile(filepath, 'utf8', (err, data) => {
        if (err) {

            console.error("Error reading file:", err);
        } else {
            console.log("File content:", data);
        }
    });

} else if (operation === 'append') {
    fs.appendFile(filepath, "\nThis is an appended line.", (err) => {
        if (err) {
            console.error("Error appending to file:", err); 
        } else {
            console.log("File appended successfully!");
        }


    });
} else if (operation === 'delete') {
    fs.unlink(filepath, (err) => {
        if (err) {
            console.error("Error deleting file:", err);
        } else {
            console.log("File deleted successfully!");
        }
    });
}




