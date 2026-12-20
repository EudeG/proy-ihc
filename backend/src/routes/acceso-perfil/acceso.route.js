// Paquete 1 Acceso y perfil | Casos de uso: CU-01, CU-02, CU-03, CU-05, CU-06 (datos personales) (cerrar sesión, CU-04, se hace en el navegador)
const { Router } = require("express");
const {
  postRegistro,
  postSesion,
  getPerfil,
  putPerfil,
  postRecuperar,
  postRestablecer,
} = require("../../controllers/acceso-perfil/acceso.controller");
const verificarSesion = require("../../middleware/verificarSesion");

const router = Router();

router.post("/registro", postRegistro);
router.post("/sesion", postSesion); // iniciar sesión
router.get("/perfil", verificarSesion, getPerfil);
router.put("/perfil", verificarSesion, putPerfil); // editar mis datos
router.post("/recuperar", postRecuperar); // pide el enlace por correo
router.post("/restablecer", postRestablecer); // guarda la contraseña nueva

module.exports = router;
