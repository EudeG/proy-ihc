// Conexión a la base de datos (PostgreSQL en Neon)
require('dotenv').config({ quiet: true });
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  // underscored: en la base las columnas se llaman así: rango_edad, usuario_id
  define: { underscored: true },
  // Neon exige conexión cifrada (ssl)
  dialectOptions: process.env.DB_SSL === 'no' ? {} : { ssl: { require: true } },
});

module.exports = sequelize;
