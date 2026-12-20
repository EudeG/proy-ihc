const { Router } = require('express');
const { getMisInscripciones, getInscritas, createInscripcion, updateAsistencia, deleteInscripcion } = require('../controllers/inscripcion.controller');
const verificarSesion = require('../middleware/verificarSesion');
const verificarPermiso = require('../middleware/verificarPermiso');

const router = Router();

// Cualquier persona con sesión: ver, crear y cancelar sus inscripciones
router.get('/mias', verificarSesion, getMisInscripciones);
router.post('/', verificarSesion, createInscripcion);
router.delete('/:id', verificarSesion, deleteInscripcion);

// Asistencia: solo con el permiso asistencia.registrar
router.get('/actividad/:actividadId', verificarSesion, verificarPermiso('asistencia.registrar'), getInscritas);
router.put('/:id/asistencia', verificarSesion, verificarPermiso('asistencia.registrar'), updateAsistencia);

module.exports = router;
