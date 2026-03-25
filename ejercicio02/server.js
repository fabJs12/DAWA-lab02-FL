const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    const filePath = path.join(__dirname, "views", "home.hbs");
    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        return res.end("Error interno del servidor");
      }
      const template = handlebars.compile(templateData);
      const data = {
        title: "Servidor con Handlebars 🚀",
        welcomeMessage: "Bienvenido al laboratorio de Node.js",
        day: new Date().toLocaleDateString("es-PE"),
        students: ["Ana", "Luis", "Pedro", "María"],
      };
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(template(data));
    });
  } 
  else if (req.url === "/about") {
    const filePath = path.join(__dirname, "views", "about.hbs");
    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) return res.end("Error interno");
      const template = handlebars.compile(templateData);
      const data = {
        title: "Acerca de la clase",
        courseName: "Desarrollo de Aplicaciones Web Avanzado",
        professor: "Ricardo Coello Palomino",
        date: new Date().toLocaleDateString("es-PE")
      };
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(template(data));
    });
  } 
  else if (req.url === "/students") {
    const filePath = path.join(__dirname, "views", "students.hbs");
    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) return res.end("Error interno");
      const template = handlebars.compile(templateData);
      
      const studentsData = [
        { name: "Ana", grade: 18, highlight: true },
        { name: "Luis", grade: 14, highlight: false },
        { name: "Pedro", grade: 16, highlight: true },
        { name: "María", grade: 12, highlight: false }
      ];

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(template({ students: studentsData }));
    });
  } 
  else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});