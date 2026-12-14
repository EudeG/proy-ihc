// Roles del sistema
const { roles, roles_permisos, permisos } = require('../config/modelos');

// Lista cada rol con sus permisos
const getRoles = async (req, res) => {
  try {
    const lista = await roles.findAll({ order: [['id', 'ASC']] });
    const asignados = await roles_permisos.findAll({ include: [{ model: permisos, as: 'permiso' }] });

    res.json(lista.map((rol) => ({
      id: rol.id,
      nombre: rol.nombre,
      permisos: asignados.filter((a) => a.rolId === rol.id).map((a) => a.permiso.clave),
    })));
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron obtener los roles' });
  }
};

module.exports = { getRoles };
