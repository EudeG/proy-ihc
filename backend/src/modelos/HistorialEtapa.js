// Cada vez que un negocio cambia de etapa (sirve para ver su crecimiento)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const HistorialEtapa = sequelize.define('HistorialEtapa', {
  etapa: { type: DataTypes.ENUM('micro', 'pequena', 'pyme'), allowNull: false },
}, { tableName: 'historial_etapas' });

module.exports = HistorialEtapa;
