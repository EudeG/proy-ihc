// Paquete 2 Actividades y asistencia | Casos de uso: CU-10, CU-11, CU-12, CU-14, CU-15, CU-16, CU-17
// Inscripciones y asistencia
const { inscripciones, actividades, usuarios } = require('../../config/modelos');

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

// Marca como culminados a quienes entregó Unifranz al terminar el programa.
// Llega la lista de personas: { "personas": [{ "ci": "1234567" }, { "correo": "ana@correo.com" }] }
const putCulminados = async (req, res) => {
  try {
    const personas = req.body?.personas;
    if (!Array.isArray(personas) || personas.length === 0) {
      return res.status(400).json({ mensaje: 'Envíe la lista de personas que culminaron' });
    }

    const actividad = await actividades.findByPk(req.params.actividadId);
    if (!actividad) {
      return res.status(404).json({ mensaje: 'Actividad no encontrada' });
    }

    const inscritas = await inscripciones.findAll({
      where: { actividadId: actividad.id },
      include: [{ model: usuarios, as: 'usuario', attributes: ['id', 'ci', 'correo'] }],
    });

    const encontradas = [];
    const noEncontradas = [];
    for (const persona of personas) {
      const ci = String(persona.ci || '').trim();
      const correo = String(persona.correo || '').trim().toLowerCase();
      // Se busca por carnet o por correo
      const inscripcion = inscritas.find((i) => i.usuario && ((ci && i.usuario.ci === ci) || (correo && i.usuario.correo === correo)));
      if (inscripcion) {
        encontradas.push(inscripcion.id);
      } else {
        noEncontradas.push(persona); // no está inscrita en esta actividad
      }
    }

    if (encontradas.length > 0) {
      await inscripciones.update({ culmino: true }, { where: { id: encontradas } });
    }
    res.json({ mensaje: 'Culminados registrados', actualizadas: encontradas.length, noEncontradas });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron registrar los culminados' });
  }
};

// Descarga (en CSV) la lista de quienes cumplieron, para emitir los certificados con Certifier.
// En los programas largos cumplen quienes culminaron; en lo demás, quienes asistieron
const getCertifier = async (req, res) => {
  try {
    const actividad = await actividades.findByPk(req.params.actividadId);
    if (!actividad) {
      return res.status(404).json({ mensaje: 'Actividad no encontrada' });
    }

    const campo = actividad.tipo === 'programa' ? 'culmino' : 'asistio';
    const lista = await inscripciones.findAll({
      where: { actividadId: actividad.id, [campo]: true },
      include: [{ model: usuarios, as: 'usuario', attributes: ['nombres', 'apellidos', 'correo'] }],
    });

    // Cada dato va entre comillas; si empieza con = + - @ se le antepone ' para que Excel no lo tome como fórmula
    const celda = (texto) => {
      const limpio = String(texto ?? '').replace(/"/g, '""');
      return '"' + (/^[=+\-@]/.test(limpio) ? "'" + limpio : limpio) + '"';
    };
    const filas = ['Nombre,Correo,Curso'];
    for (const i of lista.filter((x) => x.usuario)) {
      filas.push([i.usuario.nombres + ' ' + i.usuario.apellidos, i.usuario.correo, actividad.titulo].map(celda).join(','));
    }

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename=certifier-actividad-' + actividad.id + '.csv');
    res.send('\uFEFF' + filas.join('\n')); // \uFEFF hace que Excel lea bien las tildes
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudo generar la lista' });
  }
};

module.exports = { getMisInscripciones, getInscritas, createInscripcion, updateAsistencia, deleteInscripcion, putCulminados, getCertifier };
