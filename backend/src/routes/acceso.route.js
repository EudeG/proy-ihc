// Paquete 1 Acceso y perfil | Casos de uso: CU-01, CU-02, CU-03 (cerrar sesión, CU-04, se hace en el navegador)
const { Router } = require("express");
const {
  postRegistro,
  postSesion,
  getPerfil,
} = require("../controllers/acceso.controller");
const verificarSesion = require("../middleware/verificarSesion");

const router = Router();

router.post("/registro", postRegistro);
router.post("/sesion", postSesion); // iniciar sesión
router.get("/perfil", verificarSesion, getPerfil);

module.exports = router;
