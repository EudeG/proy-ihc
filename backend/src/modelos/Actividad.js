// Capacitación, webinar o programa largo
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Actividad = sequelize.define('Actividad', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  tipo: { type: DataTypes.ENUM('capacitacion', 'webinar', 'programa'), allowNull: false },
  tematica: DataTypes.STRING,
  modalidad: { type: DataTypes.ENUM('presencial', 'virtual'), allowNull: false },
  fechaInicio: { type: DataTypes.DATE, allowNull: false },
  fechaFin: DataTypes.DATE,
  cupo: DataTypes.INTEGER, // vacío = sin límite
}, { tableName: 'actividades' });

module.exports = Actividad;
