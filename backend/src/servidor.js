// Punto de partida del backend
const express = require('express');
const sequelize = require('./config/baseDatos');

const app = express();
app.use(express.json()); // para leer datos en formato JSON

// Ruta de prueba: dice si el servidor está funcionando
app.get('/api/salud', (req, res) => {
  res.json({ estado: 'funcionando' });
});

const puerto = process.env.PUERTO || 3000;

sequelize.authenticate() // prueba la conexión con la base de datos
  .then(() => {
    app.listen(puerto, () => console.log('Servidor en el puerto ' + puerto));
  })
  .catch((error) => {
    console.error('No se pudo conectar a la base de datos:', error.message);
    process.exitCode = 1;
  });
