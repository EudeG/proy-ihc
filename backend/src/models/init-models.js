var DataTypes = require("sequelize").DataTypes;
var _actividades = require("./actividades");
var _cambios_permisos = require("./cambios_permisos");
var _configuraciones = require("./configuraciones");
var _historial_etapas = require("./historial_etapas");
var _inscripciones = require("./inscripciones");
var _materiales = require("./materiales");
var _mensajes_foro = require("./mensajes_foro");
var _metas = require("./metas");
var _negocios = require("./negocios");
var _permisos = require("./permisos");
var _roles = require("./roles");
var _roles_permisos = require("./roles_permisos");
var _usuarios = require("./usuarios");
var _usuarios_roles = require("./usuarios_roles");
var _videos = require("./videos");

function initModels(sequelize) {
  var actividades = _actividades(sequelize, DataTypes);
  var cambios_permisos = _cambios_permisos(sequelize, DataTypes);
  var configuraciones = _configuraciones(sequelize, DataTypes);
  var historial_etapas = _historial_etapas(sequelize, DataTypes);
  var inscripciones = _inscripciones(sequelize, DataTypes);
  var materiales = _materiales(sequelize, DataTypes);
  var mensajes_foro = _mensajes_foro(sequelize, DataTypes);
  var metas = _metas(sequelize, DataTypes);
  var negocios = _negocios(sequelize, DataTypes);
  var permisos = _permisos(sequelize, DataTypes);
  var roles = _roles(sequelize, DataTypes);
  var roles_permisos = _roles_permisos(sequelize, DataTypes);
  var usuarios = _usuarios(sequelize, DataTypes);
  var usuarios_roles = _usuarios_roles(sequelize, DataTypes);
  var videos = _videos(sequelize, DataTypes);

  permisos.belongsToMany(roles, {
    as: "rolIdRoles",
    through: roles_permisos,
    foreignKey: "permisoId",
    otherKey: "rolId",
  });
  roles.belongsToMany(permisos, {
    as: "permisoIdPermisos",
    through: roles_permisos,
    foreignKey: "rolId",
    otherKey: "permisoId",
  });
  roles.belongsToMany(usuarios, {
    as: "usuarioIdUsuarios",
    through: usuarios_roles,
    foreignKey: "rolId",
    otherKey: "usuarioId",
  });
  usuarios.belongsToMany(roles, {
    as: "rolIdRolesUsuariosRoles",
    through: usuarios_roles,
    foreignKey: "usuarioId",
    otherKey: "rolId",
  });
  inscripciones.belongsTo(actividades, {
    as: "actividad",
    foreignKey: "actividadId",
  });
  actividades.hasMany(inscripciones, {
    as: "inscripciones",
    foreignKey: "actividadId",
  });
  materiales.belongsTo(actividades, {
    as: "actividad",
    foreignKey: "actividadId",
  });
  actividades.hasMany(materiales, {
    as: "materiales",
    foreignKey: "actividadId",
  });
  mensajes_foro.belongsTo(actividades, {
    as: "actividad",
    foreignKey: "actividadId",
  });
  actividades.hasMany(mensajes_foro, {
    as: "mensajesForos",
    foreignKey: "actividadId",
  });
  mensajes_foro.belongsTo(mensajes_foro, {
    as: "respuestaA",
    foreignKey: "respuestaAId",
  });
  mensajes_foro.hasMany(mensajes_foro, {
    as: "mensajesForos",
    foreignKey: "respuestaAId",
  });
  historial_etapas.belongsTo(negocios, {
    as: "negocio",
    foreignKey: "negocioId",
  });
  negocios.hasMany(historial_etapas, {
    as: "historialEtapas",
    foreignKey: "negocioId",
  });
  cambios_permisos.belongsTo(permisos, {
    as: "permiso",
    foreignKey: "permisoId",
  });
  permisos.hasMany(cambios_permisos, {
    as: "cambiosPermisos",
    foreignKey: "permisoId",
  });
  roles_permisos.belongsTo(permisos, {
    as: "permiso",
    foreignKey: "permisoId",
  });
  permisos.hasMany(roles_permisos, {
    as: "rolesPermisos",
    foreignKey: "permisoId",
  });
  cambios_permisos.belongsTo(roles, { as: "rol", foreignKey: "rolId" });
  roles.hasMany(cambios_permisos, {
    as: "cambiosPermisos",
    foreignKey: "rolId",
  });
  roles_permisos.belongsTo(roles, { as: "rol", foreignKey: "rolId" });
  roles.hasMany(roles_permisos, { as: "rolesPermisos", foreignKey: "rolId" });
  usuarios_roles.belongsTo(roles, { as: "rol", foreignKey: "rolId" });
  roles.hasMany(usuarios_roles, { as: "usuariosRoles", foreignKey: "rolId" });
  actividades.belongsTo(usuarios, {
    as: "facilitador",
    foreignKey: "facilitadorId",
  });
  usuarios.hasMany(actividades, {
    as: "actividades",
    foreignKey: "facilitadorId",
  });
  cambios_permisos.belongsTo(usuarios, {
    as: "usuario",
    foreignKey: "usuarioId",
  });
  usuarios.hasMany(cambios_permisos, {
    as: "cambiosPermisos",
    foreignKey: "usuarioId",
  });
  inscripciones.belongsTo(usuarios, { as: "usuario", foreignKey: "usuarioId" });
  usuarios.hasMany(inscripciones, {
    as: "inscripciones",
    foreignKey: "usuarioId",
  });
  mensajes_foro.belongsTo(usuarios, { as: "usuario", foreignKey: "usuarioId" });
  usuarios.hasMany(mensajes_foro, {
    as: "mensajesForos",
    foreignKey: "usuarioId",
  });
  negocios.belongsTo(usuarios, { as: "usuario", foreignKey: "usuarioId" });
  usuarios.hasMany(negocios, { as: "negocios", foreignKey: "usuarioId" });
  usuarios_roles.belongsTo(usuarios, {
    as: "usuario",
    foreignKey: "usuarioId",
  });
  usuarios.hasMany(usuarios_roles, {
    as: "usuariosRoles",
    foreignKey: "usuarioId",
  });

  return {
    actividades,
    cambios_permisos,
    configuraciones,
    historial_etapas,
    inscripciones,
    materiales,
    mensajes_foro,
    metas,
    negocios,
    permisos,
    roles,
    roles_permisos,
    usuarios,
    usuarios_roles,
    videos,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
