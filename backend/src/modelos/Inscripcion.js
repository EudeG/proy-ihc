// Una emprendedora inscrita en una actividad
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Inscripcion = sequelize.define('Inscripcion', {
  asistio: { type: DataTypes.BOOLEAN, defaultValue: false }, // firmó la lista
  culmino: { type: DataTypes.BOOLEAN, defaultValue: false }, // programas largos (Unifranz)
}, {
  // No se puede inscribir dos veces en la misma actividad
  indexes: [{ unique: true, fields: ['usuarioId', 'actividadId'] }],
});

module.exports = Inscripcion;
