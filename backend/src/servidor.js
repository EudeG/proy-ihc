// Punto de partida del backend
const express = require("express");
const path = require("path");
const fs = require("fs");
const sequelize = require("./config/baseDatos");

const app = express();
app.use(express.json()); // para leer datos en formato JSON

// Rutas
app.use("/api/acceso", require("./routes/acceso-perfil/acceso.route"));
app.use("/api/roles", require("./routes/reportes-administracion/rol.route"));
app.use("/api/actividades", require("./routes/actividades-asistencia/actividad.route"));
app.use("/api/inscripciones", require("./routes/actividades-asistencia/inscripcion.route"));
app.use("/api/negocios", require("./routes/acceso-perfil/negocio.route"));
app.use("/api/foros", require("./routes/foros-contenido/foro.route"));
app.use("/api/videos", require("./routes/foros-contenido/video.route"));
app.use("/api/materiales", require("./routes/foros-contenido/material.route"));
app.use("/api/reportes", require("./routes/reportes-administracion/reporte.route"));
app.use("/api/usuarios", require("./routes/reportes-administracion/usuario.route"));
app.use("/api/metas", require("./routes/reportes-administracion/meta.route"));
app.use("/api/configuraciones", require("./routes/acceso-perfil/configuracion.route"));

// Ruta de prueba: dice si el servidor está funcionando
app.get("/api/salud", (req, res) => {
  res.json({ estado: "funcionando" });
});

// Publicado en internet (Render): el mismo servidor entrega la página (frontend/dist).
// Así todo vive en una sola dirección y no hay problemas de CORS. En tu computadora no existe esa carpeta y no hace nada.
const carpetaPagina = path.join(__dirname, "..", "..", "frontend", "dist");
if (fs.existsSync(carpetaPagina)) {
  app.use(express.static(carpetaPagina));
  app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(path.join(carpetaPagina, "index.html")));
}

// En Render el puerto lo da la variable PORT; en tu computadora se usa PUERTO o 3000
const puerto = process.env.PUERTO || process.env.PORT || 3000;

if (!process.env.JWT_SECRETO) {
  console.error("Falta JWT_SECRETO en el archivo .env");
  process.exit(1);
}

sequelize
  .authenticate() // prueba la conexión con la base de datos
  .then(() => {
    app.listen(puerto, () => console.log("Servidor en el puerto " + puerto));
  })
  .catch((error) => {
    console.error("No se pudo conectar a la base de datos:", error.message);
    process.exitCode = 1;
  });
