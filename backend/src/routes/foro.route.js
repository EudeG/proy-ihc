const { Router } = require("express");
const { getMensajes, createMensaje, createRespuesta, updateOculto } = require("../controllers/foro.controller");
const verificarSesion = require("../middleware/verificarSesion");
const verificarPermiso = require("../middleware/verificarPermiso");

const router = Router();

// Leer y publicar: cualquier persona con sesión
router.get("/", verificarSesion, getMensajes);
router.post("/", verificarSesion, createMensaje);

// Responder y moderar: según permiso
router.post("/:id/respuesta", verificarSesion, verificarPermiso("foro.responder"), createRespuesta);
router.put("/:id/oculto", verificarSesion, verificarPermiso("foro.moderar"), updateOculto);

module.exports = router;
