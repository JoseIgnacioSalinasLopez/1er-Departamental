const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Servir toda la carpeta "Practica 1"
app.use(express.static(path.join(__dirname)));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "html", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
