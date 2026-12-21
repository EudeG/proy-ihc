// Paquete 1 Acceso y perfil | Casos de uso: CU-01, CU-02, CU-03, CU-05, CU-06 (datos personales) (cerrar sesión, CU-04, se hace en el navegador)
const { Router } = require("express");
const {
  postRegistro,
  postSesion,
  getPerfil,
  putPerfil,
  postRecuperar,
  putContrasena,
} = require("../../controllers/acceso-perfil/acceso.controller");
const verificarSesion = require("../../middleware/verificarSesion");

const router = Router();

router.post("/registro", postRegistro);
router.post("/sesion", postSesion); // iniciar sesión
router.get("/perfil", verificarSesion, getPerfil);
router.put("/perfil", verificarSesion, putPerfil); // editar mis datos
router.post("/recuperar", postRecuperar); // envía una contraseña temporal por correo
router.put("/contrasena", verificarSesion, putContrasena); // cambiar mi contraseña

module.exports = router;
