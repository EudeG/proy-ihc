// Una acción que se puede permitir o no a un rol
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Permiso = sequelize.define('Permiso', {
  clave: { type: DataTypes.STRING, allowNull: false, unique: true },
  descripcion: { type: DataTypes.STRING, allowNull: false },
}, { tableName: 'permisos' });

module.exports = Permiso;
