const http = require("http");

const hostname = `localhost`;
const port = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain')
    res.end("Server is running well")
  }
  else if (req.url === "/ice-tea") {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain')
    res.end("Thanks for ordering ice tea")
  }
  else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain')
    res.end("404 not found")
  }

});

server.listen(port, hostname, () => {
    console.log(`Server is listening on http://${hostname}:${port}`)
})
