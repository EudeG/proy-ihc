// Paquete 3 Foros y contenido | Casos de uso: CU-18, CU-24
const { Router } = require("express");
const { getVideos, getVideo, postVista, createVideo, updateVideo, deleteVideo, createVideosLote } = require("../../controllers/foros-contenido/video.controller");
const verificarSesion = require("../../middleware/verificarSesion");
const verificarPermiso = require("../../middleware/verificarPermiso");

const router = Router();

// Ver grabaciones: cualquier persona con sesión
router.get("/", verificarSesion, getVideos);
router.get("/:id", verificarSesion, getVideo);
router.post("/:id/vista", verificarSesion, postVista);

// Agregar, editar y eliminar: solo con el permiso videos.gestionar
router.post("/", verificarSesion, verificarPermiso("videos.gestionar"), createVideo);
router.post("/lote", verificarSesion, verificarPermiso("videos.gestionar"), createVideosLote); // el Excel de webinars
router.put("/:id", verificarSesion, verificarPermiso("videos.gestionar"), updateVideo);
router.delete("/:id", verificarSesion, verificarPermiso("videos.gestionar"), deleteVideo);

module.exports = router;
