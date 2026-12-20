// Paquete 4 Reportes y administración | Casos de uso: CU-31
const { Router } = require("express");
const { getMeta, updateMeta } = require("../../controllers/reportes-administracion/meta.controller");
const verificarSesion = require("../../middleware/verificarSesion");
const verificarPermiso = require("../../middleware/verificarPermiso");

const router = Router();

router.get("/", verificarSesion, verificarPermiso("reportes.ver"), getMeta);
router.put("/:anio", verificarSesion, verificarPermiso("metas.gestionar"), updateMeta);

module.exports = router;
