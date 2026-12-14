// Registro de quién agregó o quitó un permiso, y cuándo
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const CambioPermiso = sequelize.define('CambioPermiso', {
  accion: { type: DataTypes.ENUM('agregar', 'quitar'), allowNull: false },
}, { tableName: 'cambios_permisos' });

module.exports = CambioPermiso;
