// Paquete 2 Actividades y asistencia | Casos de uso: CU-09, CU-13
// Actividades: capacitaciones, webinars y programas
const { actividades, inscripciones, usuarios } = require('../../config/modelos');

// Lista todas las actividades (las más próximas primero)
const getActividades = async (req, res) => {
  try {
    const lista = await actividades.findAll({
      include: [{ model: usuarios, as: 'facilitador', attributes: ['id', 'nombres', 'apellidos'] }],
      order: [['fechaInicio', 'ASC']],
    });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron obtener las actividades' });
  }
};

// Devuelve una actividad por su id
const getActividad = async (req, res) => {
  try {
    const actividad = await actividades.findByPk(req.params.id, {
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

// Crea una actividad
const createActividad = async (req, res) => {
  try {
    const { titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, facilitadorId } = req.body || {};

    if (!titulo || !tipo || !modalidad || !fechaInicio) {
      return res.status(400).json({ mensaje: 'Faltan título, tipo, modalidad o fecha de inicio' });
    }

    const nueva = await actividades.create({
      titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, facilitadorId,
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

    const { titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, facilitadorId } = req.body || {};
    await actividad.update({ titulo, tipo, tematica, modalidad, fechaInicio, fechaFin, cupo, facilitadorId });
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

module.exports = { getActividades, getActividad, createActividad, updateActividad, deleteActividad };
