// Solo deja pasar si alguno de sus roles tiene el permiso.
// Se consulta la base cada vez: un cambio de la administradora vale al instante
const { usuarios_roles, roles_permisos, permisos } = require('../config/modelos');

const verificarPermiso = (clave) => async (req, res, next) => {
  try {
    const susRoles = await usuarios_roles.findAll({ where: { usuarioId: req.usuarioId } });
    const tiene = await roles_permisos.findOne({
      where: { rolId: susRoles.map((r) => r.rolId) },
      include: [{ model: permisos, as: 'permiso', where: { clave } }],
    });
    if (!tiene) {
      return res.status(403).json({ mensaje: 'No tiene permiso para esto' });
    }
    next();
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo revisar el permiso' });
  }
};

module.exports = verificarPermiso;
