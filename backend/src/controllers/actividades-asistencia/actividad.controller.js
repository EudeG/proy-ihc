// Paquete 2 Actividades y asistencia | Casos de uso: CU-09, CU-13
// Actividades: capacitaciones, webinars y programas
const { actividades, inscripciones, usuarios, usuarios_roles, roles } = require('../../config/modelos');
const { subirImagen } = require('../../utils/subirImagen');

// Cuántas personas se inscribieron a cada actividad (llega como campo "inscritas")
const CONTAR_INSCRITAS = [
  actividades.sequelize.literal('(SELECT COUNT(*)::int FROM inscripciones WHERE inscripciones.actividad_id = actividades.id)'),
  'inscritas',
];

// Lista todas las actividades (las más próximas primero)
const getActividades = async (req, res) => {
  try {
    const lista = await actividades.findAll({
      attributes: { include: [CONTAR_INSCRITAS] },
      include: [{ model: usuarios, as: 'facilitador', attributes: ['id', 'nombres', 'apellidos'] }],
      order: [['fechaInicio', 'ASC']],
    });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron obtener las actividades' });
  }
};

// Personas con rol de facilitador, para elegir a quién se asigna una actividad
const getFacilitadores = async (req, res) => {
  try {
    const rol = await roles.findOne({ where: { nombre: 'facilitador' } });
    const asignados = rol ? await usuarios_roles.findAll({ where: { rolId: rol.id } }) : [];
    if (asignados.length === 0) {
      return res.json([]);
    }

    const lista = await usuarios.findAll({
      where: { id: asignados.map((a) => a.usuarioId) },
      attributes: ['id', 'nombres', 'apellidos'],
      order: [['apellidos', 'ASC']],
    });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron obtener los facilitadores' });
  }
};

// Devuelve una actividad por su id
const getActividad = async (req, res) => {
  try {
    const actividad = await actividades.findByPk(req.params.id, {
      attributes: { include: [CONTAR_INSCRITAS] },
      include: [{ model: usuarios, as: 'facilitador', attributes: ['id', 'nombres', 'apellidos'] }],
    });
    if (!actividad) {
      return res.status(404).json({ mensaje: 'Actividad no encontrada' });
    }
    res.json(actividad);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo obtener la actividad' });
  }
};

// Imagen (afiche) de la actividad: llega la dirección web que devolvió Cloudinary.
// undefined = no se toca; vacío = se quita; si no, debe ser una dirección https
const leerImagen = (imagen) => {
  if (imagen === undefined) return { valor: undefined };
  if (!imagen) return { valor: null };
  const texto = String(imagen).trim();
  if (!/^https:\/\/\S+$/i.test(texto) || texto.length > 500) return { error: 'La imagen debe ser una dirección web que empiece con https://' };
  return { valor: texto };
};

// Sube el afiche a Cloudinary (el cuerpo de la petición es la imagen, hasta 5 MB) y devuelve su dirección
const postImagen = async (req, res) => {
  try {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
      return res.status(400).json({ mensaje: 'Elija una imagen PNG, JPG o WebP' });
    }
    if (req.body.length > 5 * 1024 * 1024) {
      return res.status(400).json({ mensaje: 'La imagen pesa más de 5 MB' });
    }
    res.status(201).json({ url: await subirImagen(req.body) });
  } catch (error) {
    if (error.estado) return res.status(error.estado).json({ mensaje: error.message });
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo subir la imagen' });
  }
};

// Crea una actividad
const createActividad = async (req, res) => {
  try {
    const { titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, lugar, facilitadorId } = req.body || {};

    if (!titulo || !tipo || !modalidad || !fechaInicio) {
      return res.status(400).json({ mensaje: 'Faltan título, tipo, modalidad o fecha de inicio' });
    }
    const imagen = leerImagen(req.body.imagen);
    if (imagen.error) {
      return res.status(400).json({ mensaje: imagen.error });
    }

    const nueva = await actividades.create({
      titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, lugar, facilitadorId, imagen: imagen.valor,
    });
    res.status(201).json(nueva);
  } catch (error) {
    // ValidationError = un dato no es válido (por ejemplo, un tipo que no existe)
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeDatabaseError') {
      return res.status(400).json({ mensaje: 'Revise los datos de la actividad' });
    }
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo crear la actividad' });
  }
};

// Edita una actividad
const updateActividad = async (req, res) => {
  try {
    const actividad = await actividades.findByPk(req.params.id);
    if (!actividad) {
      return res.status(404).json({ mensaje: 'Actividad no encontrada' });
    }

    const { titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, lugar, facilitadorId } = req.body || {};
    // Solo se cambia lo que llegó (lo que no se envía, como el facilitador, se queda como estaba)
    const imagen = leerImagen(req.body?.imagen);
    if (imagen.error) {
      return res.status(400).json({ mensaje: imagen.error });
    }
    const datos = { titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, lugar, facilitadorId, imagen: imagen.valor };
    Object.keys(datos).forEach((campo) => datos[campo] === undefined && delete datos[campo]);
    await actividad.update(datos);
    res.json(actividad);
  } catch (error) {
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeDatabaseError') {
      return res.status(400).json({ mensaje: 'Revise los datos de la actividad' });
    }
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo editar la actividad' });
  }
};

// Elimina una actividad (solo si nadie se inscribió, para no perder el historial)
const deleteActividad = async (req, res) => {
  try {
    const actividad = await actividades.findByPk(req.params.id);
    if (!actividad) {
      return res.status(404).json({ mensaje: 'Actividad no encontrada' });
    }

    const inscritas = await inscripciones.count({ where: { actividadId: actividad.id } });
    if (inscritas > 0) {
      return res.status(409).json({ mensaje: 'No se puede eliminar: ya tiene personas inscritas' });
    }

    await actividad.destroy();
    res.json({ mensaje: 'Actividad eliminada' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo eliminar la actividad' });
  }
};

module.exports = { getActividades, getFacilitadores, getActividad, postImagen, createActividad, updateActividad, deleteActividad };
