const { Router } = require("express");
const { getMisNegocios, createNegocio, updateNegocio } = require("../controllers/negocio.controller");
const verificarSesion = require("../middleware/verificarSesion");

const router = Router();

// Cualquier persona con sesión maneja SUS negocios
router.get("/mios", verificarSesion, getMisNegocios);
router.post("/", verificarSesion, createNegocio);
router.put("/:id", verificarSesion, updateNegocio);

module.exports = router;
