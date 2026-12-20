const { Router } = require("express");
const { getIndicadores, getInformeRse } = require("../controllers/reporte.controller");
const verificarSesion = require("../middleware/verificarSesion");
const verificarPermiso = require("../middleware/verificarPermiso");

const router = Router();

router.get("/indicadores", verificarSesion, verificarPermiso("reportes.ver"), getIndicadores);
// Trae datos personales, por eso pide un permiso aparte
router.get("/rse", verificarSesion, verificarPermiso("reportes.exportar"), getInformeRse);

module.exports = router;
