const http = require("http");


const server = http.createServer((req, res) => {

    if (req.url === "/xml") {
        console.log("peticion recibida en /xml");
        res.writeHead(200, { "Content-Type": "application/xml" });
        res.end("<mensaje>la ruta es xml</mensaje>");


    } else if (req.url === "/json") {
        console.log("peticion recibida en /json");
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end("<mensaje>la ruta es json</mensaje>");


    } else if (req.url === "/text") {
        console.log("peticion recibida en /text");
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("<mensaje>la ruta es text</mensaje>");
        
    }        
});

server.listen(3001);
console.log("Servidor activo en http://localhost:3001/");
