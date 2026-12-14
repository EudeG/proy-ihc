// Una emprendedora inscrita en una actividad
const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Inscripcion = sequelize.define('Inscripcion', {
  asistio: { type: DataTypes.BOOLEAN, defaultValue: false }, // firmó la lista
  culmino: { type: DataTypes.BOOLEAN, defaultValue: false }, // programas largos (Unifranz)
}, {
  tableName: 'inscripciones',
  // No se puede inscribir dos veces en la misma actividad
  indexes: [{ unique: true, fields: ['usuario_id', 'actividad_id'] }],
});

module.exports = Inscripcion;
