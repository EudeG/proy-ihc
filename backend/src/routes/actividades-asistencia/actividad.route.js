// Paquete 2 Actividades y asistencia | Casos de uso: CU-09, CU-13
const express = require("express");
const { Router } = express;
const {
  getActividades,
  getFacilitadores,
  getActividad,
  postImagen,
  createActividad,
  updateActividad,
  deleteActividad,
} = require("../../controllers/actividades-asistencia/actividad.controller");
const verificarSesion = require("../../middleware/verificarSesion");
const verificarPermiso = require("../../middleware/verificarPermiso");

const router = Router();

// Ver actividades: cualquier persona con sesión
router.get("/", verificarSesion, getActividades);
// Antes de "/:id", para que "facilitadores" no se tome como un id
router.get(
  "/facilitadores",
  verificarSesion,
  verificarPermiso("actividades.gestionar"),
  getFacilitadores,
);
router.get("/:id", verificarSesion, getActividad);

// Subir el afiche: la imagen llega tal cual en el cuerpo (hasta 6 MB; el controlador exige 5 MB o menos)
router.post(
  "/imagen",
  verificarSesion,
  verificarPermiso("actividades.gestionar"),
  express.raw({ type: "*/*", limit: "6mb" }),
  postImagen,
);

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
