const http = require("http");
const server = http.createServer((req, res) => {

const usuario = {
    nombre: "Alisson",
    edad: 18,
    rol: "estudiante",
    activo: true,

};  
const jsonData = JSON.stringify(usuario);
 res.writeHead(200, { "Content-Type": "application/xml" });
 res.end(jsonData);
});
server.listen(3000, () => {
    console.log(`servidor activo en http://localhost:3000/`);
});