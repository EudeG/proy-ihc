// Punto de partida del backend
const express = require("express");
const sequelize = require("./config/baseDatos");

const app = express();
app.use(express.json()); // para leer datos en formato JSON

// Rutas
app.use("/api/acceso", require("./routes/acceso.route"));
app.use("/api/roles", require("./routes/rol.route"));
app.use("/api/actividades", require("./routes/actividad.route"));
app.use("/api/inscripciones", require("./routes/inscripcion.route"));
app.use("/api/negocios", require("./routes/negocio.route"));
app.use("/api/foros", require("./routes/foro.route"));
app.use("/api/videos", require("./routes/video.route"));
app.use("/api/materiales", require("./routes/material.route"));
app.use("/api/reportes", require("./routes/reporte.route"));
app.use("/api/usuarios", require("./routes/usuario.route"));
app.use("/api/metas", require("./routes/meta.route"));
app.use("/api/configuraciones", require("./routes/configuracion.route"));

// Ruta de prueba: dice si el servidor está funcionando
app.get("/api/salud", (req, res) => {
  res.json({ estado: "funcionando" });
});

const puerto = process.env.PUERTO || 3000;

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
