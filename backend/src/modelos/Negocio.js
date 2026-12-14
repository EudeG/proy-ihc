// El negocio de una emprendedora
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Negocio = sequelize.define('Negocio', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  rubro: DataTypes.STRING,
  cargo: DataTypes.STRING, // función de ella en el negocio
  empleados: { type: DataTypes.INTEGER, defaultValue: 0 }, // sin contar a la familia
  tieneTurnos: { type: DataTypes.BOOLEAN, defaultValue: false },
  formalizado: { type: DataTypes.BOOLEAN, defaultValue: false },
  tieneCredito: { type: DataTypes.BOOLEAN, defaultValue: false },
  interesaCredito: { type: DataTypes.BOOLEAN, defaultValue: false },
  etapa: { type: DataTypes.ENUM('micro', 'pequena', 'pyme'), defaultValue: 'micro' },
}, { tableName: 'negocios' });

module.exports = Negocio;
