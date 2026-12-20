// Dice si una persona tiene un permiso (mira todos sus roles)
const { usuarios_roles, roles_permisos, permisos } = require("../config/modelos");

const tienePermiso = async (usuarioId, clave) => {
  const susRoles = await usuarios_roles.findAll({ where: { usuarioId } });
  const tiene = await roles_permisos.findOne({
    where: { rolId: susRoles.map((r) => r.rolId) },
    include: [{ model: permisos, as: "permiso", where: { clave } }],
  });
  return Boolean(tiene);
};

module.exports = tienePermiso;
