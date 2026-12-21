// Paquete 3 Foros y contenido | Casos de uso: CU-18, CU-24
const express = require("express");
const { Router } = express;
const { getVideos, getVideo, postVista, createVideo, updateVideo, deleteVideo, cargarArchivo } = require("../../controllers/foros-contenido/video.controller");
const verificarSesion = require("../../middleware/verificarSesion");
const verificarPermiso = require("../../middleware/verificarPermiso");

const router = Router();

// Ver grabaciones: cualquier persona con sesión
router.get("/", verificarSesion, getVideos);
router.get("/:id", verificarSesion, getVideo);
router.post("/:id/vista", verificarSesion, postVista);

// Agregar, editar y eliminar: solo con el permiso videos.gestionar
router.post("/", verificarSesion, verificarPermiso("videos.gestionar"), createVideo);
// Subir el Excel o CSV de webinars: el archivo llega tal cual en el cuerpo (hasta 5 MB)
router.post("/archivo", verificarSesion, verificarPermiso("videos.gestionar"), express.raw({ type: "*/*", limit: "5mb" }), cargarArchivo);
router.put("/:id", verificarSesion, verificarPermiso("videos.gestionar"), updateVideo);
router.delete("/:id", verificarSesion, verificarPermiso("videos.gestionar"), deleteVideo);

module.exports = router;
