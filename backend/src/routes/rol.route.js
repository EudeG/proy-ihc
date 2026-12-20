const { Router } = require("express");
const {
  getRoles,
  getPermisos,
  updatePermisosRol,
} = require("../controllers/rol.controller");
const verificarSesion = require("../middleware/verificarSesion");
const verificarPermiso = require("../middleware/verificarPermiso");

const router = Router();

router.get(
  "/",
  verificarSesion,
  verificarPermiso("permisos.gestionar"),
  getRoles,
);

router.get(
  "/permisos",
  verificarSesion,
  verificarPermiso("permisos.gestionar"),
  getPermisos,
);

router.put(
  "/:id/permisos",
  verificarSesion,
  verificarPermiso("permisos.gestionar"),
  updatePermisosRol,
);

module.exports = router;
