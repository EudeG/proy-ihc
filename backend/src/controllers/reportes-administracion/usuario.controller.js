// Paquete 4 Reportes y administración | Casos de uso: CU-28
// Gestión de usuarias (pantalla Usuarias de la administradora)
const sequelize = require("../../config/baseDatos");
const { usuarios, usuarios_roles, roles, negocios } = require("../../config/modelos");

// Lista de usuarias con sus roles, su cédula y la etapa de su negocio (si tiene)
const getUsuarios = async (req, res) => {
  try {
    const lista = await usuarios.findAll({
      attributes: ["id", "nombres", "apellidos", "correo", "ci", "celular", "createdAt"],
      order: [["apellidos", "ASC"]],
    });
    const asignados = await usuarios_roles.findAll({ include: [{ model: roles, as: "rol" }] });
    const negociosDeUsuarias = await negocios.findAll({ attributes: ["usuarioId", "etapa"], order: [["id", "ASC"]] });

    res.json(lista.map((u) => ({
      ...u.toJSON(),
      roles: asignados.filter((a) => a.usuarioId === u.id).map((a) => a.rol.nombre),
      // Si tiene más de un negocio, queda la etapa del último
      etapa: negociosDeUsuarias.filter((n) => n.usuarioId === u.id).map((n) => n.etapa).pop() || null,
    })));
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudieron obtener las usuarias" });
  }
};

// Cambia los roles de una usuaria: { "roles": ["moderadora", "facilitador"] }
const updateRolesUsuario = async (req, res) => {
  try {
    const nombres = req.body?.roles;
    if (!Array.isArray(nombres) || nombres.length === 0) {
      return res.status(400).json({ mensaje: "Indique al menos un rol" });
    }

    const usuario = await usuarios.findByPk(req.params.id);
    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuaria no encontrada" });
    }

    const nuevos = await roles.findAll({ where: { nombre: nombres } });
    if (nuevos.length !== nombres.length) {
      return res.status(400).json({ mensaje: "Hay un rol que no existe" });
    }
    // Para no quedarse sin acceso, la administradora no se quita su propio rol
    if (usuario.id === req.usuarioId && !nombres.includes("administradora")) {
      return res.status(400).json({ mensaje: "No puede quitarse a sí misma el rol de administradora" });
    }

    await sequelize.transaction(async (t) => {
      await usuarios_roles.destroy({ where: { usuarioId: usuario.id }, transaction: t });
      await usuarios_roles.bulkCreate(
        nuevos.map((r) => ({ usuarioId: usuario.id, rolId: r.id })),
        { transaction: t },
      );
    });

    res.json({ mensaje: "Roles actualizados", roles: nombres });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudieron cambiar los roles" });
  }
};

module.exports = { getUsuarios, updateRolesUsuario };
