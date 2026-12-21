// Paquete 3 Foros y contenido | Casos de uso: CU-19, CU-20, CU-23
// Foros: general (sin actividad) o de una actividad
const { mensajes_foro, usuarios, usuarios_roles, roles } = require("../../config/modelos");

// Mensajes visibles. Con ?actividadId=3 trae el foro de esa actividad; sin nada, el foro general.
// A cada mensaje se le agrega el rol de quien lo escribió (para la etiqueta que se ve junto al nombre)
const getMensajes = async (req, res) => {
  try {
    const lista = await mensajes_foro.findAll({
      where: { actividadId: req.query.actividadId || null, oculto: false },
      include: [{ model: usuarios, as: "usuario", attributes: ["id", "nombres", "apellidos"] }],
      order: [["createdAt", "ASC"]],
    });

    const autores = [...new Set(lista.map((m) => m.usuarioId))];
    const susRoles = await usuarios_roles.findAll({
      where: { usuarioId: autores },
      include: [{ model: roles, as: "rol", attributes: ["nombre"] }],
    });
    const rolDe = {};
    susRoles.forEach((r) => {
      if (!rolDe[r.usuarioId]) rolDe[r.usuarioId] = r.rol.nombre;
    });

    res.json(lista.map((m) => ({ ...m.toJSON(), rol: rolDe[m.usuarioId] || null })));
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudieron obtener los mensajes" });
  }
};

// Publica un mensaje nuevo
const createMensaje = async (req, res) => {
  try {
    const { texto, actividadId } = req.body || {};
    if (!texto || !texto.trim()) {
      return res.status(400).json({ mensaje: "Escriba el mensaje" });
    }

    const nuevo = await mensajes_foro.create({
      texto: texto.trim(),
      actividadId: actividadId || null,
      usuarioId: req.usuarioId,
    });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo publicar el mensaje" });
  }
};

// Responde a un mensaje (queda en el mismo foro que el mensaje original)
const createRespuesta = async (req, res) => {
  try {
    const { texto } = req.body || {};
    if (!texto || !texto.trim()) {
      return res.status(400).json({ mensaje: "Escriba la respuesta" });
    }

    const original = await mensajes_foro.findByPk(req.params.id);
    if (!original) {
      return res.status(404).json({ mensaje: "Mensaje no encontrado" });
    }

    const nueva = await mensajes_foro.create({
      texto: texto.trim(),
      actividadId: original.actividadId,
      respuestaAId: original.id,
      usuarioId: req.usuarioId,
    });
    res.status(201).json(nueva);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo publicar la respuesta" });
  }
};

// Oculta (o vuelve a mostrar) un mensaje
const updateOculto = async (req, res) => {
  try {
    const { oculto } = req.body || {};
    if (typeof oculto !== "boolean") {
      return res.status(400).json({ mensaje: "Indique si se oculta (true o false)" });
    }

    const mensaje = await mensajes_foro.findByPk(req.params.id);
    if (!mensaje) {
      return res.status(404).json({ mensaje: "Mensaje no encontrado" });
    }

    await mensaje.update({ oculto });
    res.json(mensaje);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo moderar el mensaje" });
  }
};

module.exports = { getMensajes, createMensaje, createRespuesta, updateOculto };
