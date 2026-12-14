// Mensaje del foro. Sin actividad = foro general
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const MensajeForo = sequelize.define('MensajeForo', {
  texto: { type: DataTypes.TEXT, allowNull: false },
  oculto: { type: DataTypes.BOOLEAN, defaultValue: false }, // moderación
});

module.exports = MensajeForo;
