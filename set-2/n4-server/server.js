// Name: King Charles Arwin C. Volante
// Section: IV-BSIT B
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

const http = require("http");
const PORT = 8000;

const server = http.createServer(function (req, res) {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Welcome!</h1><p>King Charles Arwin C. Volante</p><p>IV-BSIT B</p>");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>About Me</h1><p>I am King Charles Arwin C. Volante, a fourth year BSIT student learning Node.js and Python.</p>");
  } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Contact</h1><p>King Charles Arwin C. Volante</p><p>GitHub: github.com/codew-kicha</p>");
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404</h1><p>Page not found</p><p>King Charles Arwin C. Volante</p>");
  }
});

server.listen(PORT, function () {
  console.log("Server is running on http://localhost:" + PORT);
});