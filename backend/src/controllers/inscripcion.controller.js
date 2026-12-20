// Paquete 2 Actividades y asistencia | Casos de uso: CU-10, CU-11, CU-12, CU-14, CU-15
// Inscripciones y asistencia
const { inscripciones, actividades, usuarios } = require('../config/modelos');

// Actividades en las que está inscrita la persona que inició sesión
const getMisInscripciones = async (req, res) => {
  try {
    const lista = await inscripciones.findAll({
      where: { usuarioId: req.usuarioId },
      include: [{ model: actividades, as: 'actividad' }],
    });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron obtener sus inscripciones' });
  }
};

// Lista de inscritas de una actividad (para marcar la asistencia)
const getInscritas = async (req, res) => {
  try {
    const lista = await inscripciones.findAll({
      where: { actividadId: req.params.actividadId },
      include: [{ model: usuarios, as: 'usuario', attributes: ['id', 'nombres', 'apellidos', 'ci', 'celular'] }],
    });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo obtener la lista de inscritas' });
  }
};

// La emprendedora se inscribe a una actividad
const createInscripcion = async (req, res) => {
  try {
    const { actividadId } = req.body || {};
    if (!actividadId) {
      return res.status(400).json({ mensaje: 'Falta la actividad' });
    }

    const actividad = await actividades.findByPk(actividadId);
    if (!actividad) {
      return res.status(404).json({ mensaje: 'Actividad no encontrada' });
    }

    // cupo vacío = sin límite
    if (actividad.cupo !== null) {
      const inscritas = await inscripciones.count({ where: { actividadId } });
      if (inscritas >= actividad.cupo) {
        return res.status(409).json({ mensaje: 'La actividad ya no tiene cupos' });
      }
    }

    const nueva = await inscripciones.create({ usuarioId: req.usuarioId, actividadId });
    res.status(201).json(nueva);
  } catch (error) {
    // UniqueConstraintError = ya estaba inscrita (la base no permite repetir)
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ mensaje: 'Ya está inscrita en esta actividad' });
    }
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo realizar la inscripción' });
  }
};

// Marca si la persona asistió (según la lista firmada)
const updateAsistencia = async (req, res) => {
  try {
    const { asistio } = req.body || {};
    if (typeof asistio !== 'boolean') {
      return res.status(400).json({ mensaje: 'Indique si asistió (true o false)' });
    }

    const inscripcion = await inscripciones.findByPk(req.params.id);
    if (!inscripcion) {
      return res.status(404).json({ mensaje: 'Inscripción no encontrada' });
    }

    await inscripcion.update({ asistio });
    res.json(inscripcion);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo registrar la asistencia' });
  }
};

// La emprendedora cancela su propia inscripción
const deleteInscripcion = async (req, res) => {
  try {
    const inscripcion = await inscripciones.findByPk(req.params.id);
    if (!inscripcion) {
      return res.status(404).json({ mensaje: 'Inscripción no encontrada' });
    }
    // Solo puede cancelar la suya
    if (inscripcion.usuarioId !== req.usuarioId) {
      return res.status(403).json({ mensaje: 'Solo puede cancelar su propia inscripción' });
    }

    await inscripcion.destroy();
    res.json({ mensaje: 'Inscripción cancelada' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo cancelar la inscripción' });
  }
};

module.exports = { getMisInscripciones, getInscritas, createInscripcion, updateAsistencia, deleteInscripcion };
