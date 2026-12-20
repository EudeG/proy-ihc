// Paquete 3 Foros y contenido | Casos de uso: CU-21, CU-22
const { Router } = require("express");
const { getMateriales, createMaterial, deleteMaterial } = require("../../controllers/foros-contenido/material.controller");
const verificarSesion = require("../../middleware/verificarSesion");
const verificarPermiso = require("../../middleware/verificarPermiso");

const router = Router();

// Ver el material de una actividad: cualquier persona con sesión
router.get("/actividad/:actividadId", verificarSesion, getMateriales);

// Subir y quitar: solo con el permiso contenido.subir
router.post("/", verificarSesion, verificarPermiso("contenido.subir"), createMaterial);
router.delete("/:id", verificarSesion, verificarPermiso("contenido.subir"), deleteMaterial);

module.exports = router;
