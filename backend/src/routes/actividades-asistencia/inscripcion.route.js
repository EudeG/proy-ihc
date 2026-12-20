// Paquete 2 Actividades y asistencia | Casos de uso: CU-10, CU-11, CU-12, CU-14, CU-15, CU-16, CU-17
const { Router } = require('express');
const { getMisInscripciones, getInscritas, createInscripcion, updateAsistencia, deleteInscripcion, putCulminados, getCertifier } = require('../../controllers/actividades-asistencia/inscripcion.controller');
const verificarSesion = require('../../middleware/verificarSesion');
const verificarPermiso = require('../../middleware/verificarPermiso');

const router = Router();

// Cualquier persona con sesión: ver, crear y cancelar sus inscripciones
router.get('/mias', verificarSesion, getMisInscripciones);
router.post('/', verificarSesion, createInscripcion);
router.delete('/:id', verificarSesion, deleteInscripcion);

// Asistencia: solo con el permiso asistencia.registrar
router.get('/actividad/:actividadId', verificarSesion, verificarPermiso('asistencia.registrar'), getInscritas);
router.get('/actividad/:actividadId/certifier', verificarSesion, verificarPermiso('asistencia.registrar'), getCertifier);
router.put('/actividad/:actividadId/culminados', verificarSesion, verificarPermiso('asistencia.registrar'), putCulminados);
router.put('/:id/asistencia', verificarSesion, verificarPermiso('asistencia.registrar'), updateAsistencia);

module.exports = router;
