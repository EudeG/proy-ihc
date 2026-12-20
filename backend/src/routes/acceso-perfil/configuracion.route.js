// Paquete 1 Acceso y perfil | Casos de uso: CU-07 (límites de las etapas)
const { Router } = require("express");
const { getConfiguraciones, updateConfiguracion } = require("../../controllers/acceso-perfil/configuracion.controller");
const verificarSesion = require("../../middleware/verificarSesion");
const verificarPermiso = require("../../middleware/verificarPermiso");

const router = Router();

router.get("/", verificarSesion, verificarPermiso("metas.gestionar"), getConfiguraciones);
router.put("/:clave", verificarSesion, verificarPermiso("metas.gestionar"), updateConfiguracion);

module.exports = router;
