const { Router } = require("express");
const { getUsuarios, updateRolesUsuario } = require("../controllers/usuario.controller");
const verificarSesion = require("../middleware/verificarSesion");
const verificarPermiso = require("../middleware/verificarPermiso");

const router = Router();

router.get("/", verificarSesion, verificarPermiso("permisos.gestionar"), getUsuarios);
router.put("/:id/roles", verificarSesion, verificarPermiso("permisos.gestionar"), updateRolesUsuario);

module.exports = router;
