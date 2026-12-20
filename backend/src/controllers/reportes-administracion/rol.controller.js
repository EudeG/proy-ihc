// Paquete 4 Reportes y administración | Casos de uso: CU-29, CU-30
// Roles del sistema
const sequelize = require('../../config/baseDatos');
const { roles, roles_permisos, permisos, cambios_permisos } = require('../../config/modelos');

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

// Lista de todos los permisos que existen
const getPermisos = async (req, res) => {
  try {
    const lista = await permisos.findAll({ order: [['id', 'ASC']] });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron obtener los permisos' });
  }
};

// Cambia los permisos de un rol: { "permisos": ["foro.responder", "reportes.ver"] }
// Cada cambio queda anotado en cambios_permisos (quién, qué rol y qué permiso)
const updatePermisosRol = async (req, res) => {
  try {
    const claves = req.body?.permisos;
    if (!Array.isArray(claves)) {
      return res.status(400).json({ mensaje: 'Envíe la lista de permisos' });
    }

    const rol = await roles.findByPk(req.params.id);
    if (!rol) {
      return res.status(404).json({ mensaje: 'Rol no encontrado' });
    }

    const nuevos = await permisos.findAll({ where: { clave: claves } });
    if (nuevos.length !== claves.length) {
      return res.status(400).json({ mensaje: 'Hay un permiso que no existe' });
    }
    // Para que nadie se quede sin poder cambiar permisos
    if (rol.nombre === 'administradora' && !claves.includes('permisos.gestionar')) {
      return res.status(400).json({ mensaje: 'La administradora no puede perder el permiso permisos.gestionar' });
    }

    const actuales = await roles_permisos.findAll({ where: { rolId: rol.id } });
    const idsActuales = actuales.map((a) => a.permisoId);
    const idsNuevos = nuevos.map((p) => p.id);
    const agregar = idsNuevos.filter((id) => !idsActuales.includes(id));
    const quitar = idsActuales.filter((id) => !idsNuevos.includes(id));

    await sequelize.transaction(async (t) => {
      for (const permisoId of agregar) {
        await roles_permisos.create({ rolId: rol.id, permisoId }, { transaction: t });
        await cambios_permisos.create({ accion: 'agregar', usuarioId: req.usuarioId, rolId: rol.id, permisoId }, { transaction: t });
      }
      for (const permisoId of quitar) {
        await roles_permisos.destroy({ where: { rolId: rol.id, permisoId }, transaction: t });
        await cambios_permisos.create({ accion: 'quitar', usuarioId: req.usuarioId, rolId: rol.id, permisoId }, { transaction: t });
      }
    });

    res.json({ mensaje: 'Permisos actualizados', agregados: agregar.length, quitados: quitar.length });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron cambiar los permisos' });
  }
};

module.exports = { getRoles, getPermisos, updatePermisosRol };
