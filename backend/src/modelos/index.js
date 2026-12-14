// Junta todos los modelos y define cómo se relacionan
const sequelize = require('../config/baseDatos');
const Usuario = require('./Usuario');
const Negocio = require('./Negocio');
const HistorialEtapa = require('./HistorialEtapa');
const Rol = require('./Rol');
const Permiso = require('./Permiso');
const CambioPermiso = require('./CambioPermiso');
const Actividad = require('./Actividad');
const Inscripcion = require('./Inscripcion');
const MensajeForo = require('./MensajeForo');
const Video = require('./Video');

// belongsToMany = muchos a muchos (usa una tabla intermedia)
Usuario.belongsToMany(Rol, { through: 'usuarios_roles', as: 'roles', foreignKey: 'usuarioId' });
Rol.belongsToMany(Usuario, { through: 'usuarios_roles', as: 'usuarios', foreignKey: 'rolId' });
Rol.belongsToMany(Permiso, { through: 'roles_permisos', as: 'permisos', foreignKey: 'rolId' });
Permiso.belongsToMany(Rol, { through: 'roles_permisos', as: 'roles', foreignKey: 'permisoId' });

// hasMany = tiene muchos; belongsTo = pertenece a
Usuario.hasMany(Negocio, { as: 'negocios', foreignKey: 'usuarioId' });
Negocio.belongsTo(Usuario, { as: 'usuario', foreignKey: 'usuarioId' });
Negocio.hasMany(HistorialEtapa, { as: 'historial', foreignKey: 'negocioId' });

CambioPermiso.belongsTo(Usuario, { as: 'autor', foreignKey: 'usuarioId' });
CambioPermiso.belongsTo(Rol, { as: 'rol', foreignKey: 'rolId' });
CambioPermiso.belongsTo(Permiso, { as: 'permiso', foreignKey: 'permisoId' });

Actividad.belongsTo(Usuario, { as: 'facilitador', foreignKey: 'facilitadorId' });
Usuario.hasMany(Inscripcion, { as: 'inscripciones', foreignKey: 'usuarioId' });
Inscripcion.belongsTo(Usuario, { as: 'usuario', foreignKey: 'usuarioId' });
Actividad.hasMany(Inscripcion, { as: 'inscripciones', foreignKey: 'actividadId' });
Inscripcion.belongsTo(Actividad, { as: 'actividad', foreignKey: 'actividadId' });

MensajeForo.belongsTo(Usuario, { as: 'autor', foreignKey: 'usuarioId' });
MensajeForo.belongsTo(Actividad, { as: 'actividad', foreignKey: 'actividadId' });
MensajeForo.belongsTo(MensajeForo, { as: 'respuestaA', foreignKey: 'respuestaAId' });

module.exports = {
  sequelize, Usuario, Negocio, HistorialEtapa, Rol, Permiso, CambioPermiso,
  Actividad, Inscripcion, MensajeForo, Video,
};
