
// Import HTTP module
const http = require('http');

// Create a server
const server = http.createServer((req, res) => {

    res.writeHead(200, {'Content-Type': 'text/html'});

    if (req.url == '/') {
        res.write('<h1>Welcome Home!</h1>');
    }
    else if (req.url == '/about') {
        res.write('<h1>About Us</h1>');
    }
    else if (req.url == '/contact') {
        res.write('<h1>Contact Us</h1>');
    }
    else {
        res.write('<h1>Page Not Found</h1>');
    }

    res.end();

});

// Listen on port 3000
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
