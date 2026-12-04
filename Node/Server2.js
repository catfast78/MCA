const http = require('http');
const fs = require('fs');


const server = http.createServer((req, res) => {
    fs.readFile('Sample.html', (err, data) => {
        if (err) {
            res.writeHead(500);
            res.write("Error on file handling");
            return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    });
});


// Listen on port 3000
server.listen(3001, () => {
    console.log("Server running on port 3001");
});