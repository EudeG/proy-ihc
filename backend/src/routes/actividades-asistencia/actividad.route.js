// Paquete 2 Actividades y asistencia | Casos de uso: CU-09, CU-13
const { Router } = require("express");
const {
  getActividades,
  getActividad,
  createActividad,
  updateActividad,
  deleteActividad,
} = require("../../controllers/actividades-asistencia/actividad.controller");
const verificarSesion = require("../../middleware/verificarSesion");
const verificarPermiso = require("../../middleware/verificarPermiso");

const router = Router();

// Ver actividades: cualquier persona con sesión
router.get("/", verificarSesion, getActividades);
router.get("/:id", verificarSesion, getActividad);

// Crear, editar y eliminar: solo con el permiso actividades.gestionar
router.post(
  "/",
  verificarSesion,
  verificarPermiso("actividades.gestionar"),
  createActividad,
);
router.put(
  "/:id",
  verificarSesion,
  verificarPermiso("actividades.gestionar"),
  updateActividad,
);
router.delete(
  "/:id",
  verificarSesion,
  verificarPermiso("actividades.gestionar"),
  deleteActividad,
);

module.exports = router;
