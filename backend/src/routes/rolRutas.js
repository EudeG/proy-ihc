const { Router } = require("express");
const { getRoles } = require("../controllers/rolControlador");
const verificarSesion = require("../middleware/verificarSesion");
const verificarPermiso = require("../middleware/verificarPermiso");

const router = Router();

router.get(
  "/",
  verificarSesion,
  verificarPermiso("permisos.gestionar"),
  getRoles,
);

module.exports = router;
