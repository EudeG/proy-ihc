const { Router } = require("express");
const {
  postRegistro,
  postSesion,
  getPerfil,
} = require("../controllers/accesoControlador");
const verificarSesion = require("../middleware/verificarSesion");

const router = Router();

router.post("/registro", postRegistro);
router.post("/sesion", postSesion); // iniciar sesión
router.get("/perfil", verificarSesion, getPerfil);

module.exports = router;
