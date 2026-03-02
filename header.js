const http = require("http");
const port = 3000;
const server = http.createServer((req, res) => {
    res.writeHead(200, {"Content-Type": "text/json"});
    res.end(JSON.stringify({ message: "hola mundo" }));
});

server.listen(port, () => {
    console.log(`http://localhost:${port}`);
});
