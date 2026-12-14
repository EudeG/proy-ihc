// Rol de una persona: administradora, moderadora, etc.
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Rol = sequelize.define('Rol', {
  nombre: { type: DataTypes.STRING, allowNull: false, unique: true },
}, { tableName: 'roles' });

module.exports = Rol;
