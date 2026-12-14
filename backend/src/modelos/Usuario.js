// Toda persona que entra al sistema (emprendedora, moderadora, etc.)
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Usuario = sequelize.define('Usuario', {
  nombres: { type: DataTypes.STRING, allowNull: false },
  apellidos: { type: DataTypes.STRING, allowNull: false },
  correo: { type: DataTypes.STRING, allowNull: false, unique: true },
  contrasena: { type: DataTypes.STRING, allowNull: false }, // se guarda cifrada
  // Datos que pide el informe de RSE
  ci: { type: DataTypes.STRING, unique: true },
  celular: DataTypes.STRING,
  rangoEdad: DataTypes.STRING,
  departamento: DataTypes.STRING,
  zona: DataTypes.STRING,
  gradoInstruccion: DataTypes.STRING,
  relacionBanco: DataTypes.STRING,
  ocupacion: DataTypes.STRING,
  participoAntes: { type: DataTypes.BOOLEAN, defaultValue: false }, // cursos previos del banco
  aceptaDatos: { type: DataTypes.BOOLEAN, defaultValue: false }, // consentimiento
}, { tableName: 'usuarios' });

module.exports = Usuario;
