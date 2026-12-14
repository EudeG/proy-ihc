// Webinar grabado (viene del Excel)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Video = sequelize.define('Video', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  disertante: DataTypes.STRING,
  enlace: { type: DataTypes.STRING, allowNull: false },
  categoria: DataTypes.STRING,
  vistas: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'videos' });

module.exports = Video;
