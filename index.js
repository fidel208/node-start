const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    let filePath;

    if (req.url === "/" || req.url === "/index") {
        filePath = path.join(__dirname, "index.html");
        res.statusCode = 200;
    }
    else if (req.url === "/about") {
        filePath = path.join(__dirname, "about.html")
        res.statusCode = 200;
    }
    else if (req.url === "/contact-me") {
        filePath = path.join(__dirname, "contact-me.html");
        res.statusCode = 200;
    }
    else {
        filePath = path.join(__dirname, "404.html");
        res.statusCode = 404;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, {"Content-Type": "text/html"});
            res.end("<h1>SErver error</h1>");
        }
        else {
            res.writeHead(res.statusCode, {"Content-Type": "text/html"});
            res.end(data);
        }
    })
});

server.listen(8000, () => {
    console.log("Server running at http://localhost:8000");
})