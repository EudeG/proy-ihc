// Crea los modelos leyendo las tablas de la base de datos (Neon)
const SequelizeAuto = require('sequelize-auto');
const sequelize = require('./src/config/baseDatos');

const generador = new SequelizeAuto(sequelize, null, null, {
  directory: './src/modelos', // carpeta donde se crean
  lang: 'es5', // usa require, como el resto del proyecto
  caseProp: 'c', // rango_edad en la base = rangoEdad en el código
});

generador.run()
  .then(() => console.log('Modelos creados en src/modelos'))
  .catch((error) => {
    console.error('No se pudo generar:', error.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
