// Paquete 1 Acceso y perfil | Casos de uso: CU-06 (parte del negocio), CU-07, CU-08
const { Router } = require("express");
const { getReglas, getMisNegocios, createNegocio, updateNegocio } = require("../../controllers/acceso-perfil/negocio.controller");
const verificarSesion = require("../../middleware/verificarSesion");

const router = Router();

// Cualquier persona con sesión maneja SUS negocios
router.get("/reglas", verificarSesion, getReglas);
router.get("/mios", verificarSesion, getMisNegocios);
router.post("/", verificarSesion, createNegocio);
router.put("/:id", verificarSesion, updateNegocio);

module.exports = router;
