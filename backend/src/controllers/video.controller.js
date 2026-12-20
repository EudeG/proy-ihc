// Paquete 3 Foros y contenido | Casos de uso: CU-18
// Webinars grabados (videos de YouTube)
const { videos } = require("../config/modelos");

// Lista de grabaciones; con ?categoria=Finanzas filtra por categoría
const getVideos = async (req, res) => {
  try {
    const donde = req.query.categoria ? { categoria: req.query.categoria } : {};
    const lista = await videos.findAll({ where: donde, order: [["createdAt", "DESC"]] });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudieron obtener las grabaciones" });
  }
};

// Devuelve una grabación por su id
const getVideo = async (req, res) => {
  try {
    const video = await videos.findByPk(req.params.id);
    if (!video) {
      return res.status(404).json({ mensaje: "Grabación no encontrada" });
    }
    res.json(video);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo obtener la grabación" });
  }
};

// Suma una vista (se llama cuando la emprendedora abre el video)
const postVista = async (req, res) => {
  try {
    const video = await videos.findByPk(req.params.id);
    if (!video) {
      return res.status(404).json({ mensaje: "Grabación no encontrada" });
    }
    await video.increment("vistas");
    res.json({ mensaje: "Vista registrada" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo registrar la vista" });
  }
};

// Agrega una grabación
const createVideo = async (req, res) => {
  try {
    const { titulo, disertante, enlace, categoria } = req.body || {};
    if (!titulo || !enlace) {
      return res.status(400).json({ mensaje: "Faltan el título o el enlace" });
    }
    const nuevo = await videos.create({ titulo, disertante, enlace, categoria });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo agregar la grabación" });
  }
};

// Edita una grabación
const updateVideo = async (req, res) => {
  try {
    const video = await videos.findByPk(req.params.id);
    if (!video) {
      return res.status(404).json({ mensaje: "Grabación no encontrada" });
    }
    const { titulo, disertante, enlace, categoria } = req.body || {};
    await video.update({ titulo, disertante, enlace, categoria });
    res.json(video);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo editar la grabación" });
  }
};

// Elimina una grabación
const deleteVideo = async (req, res) => {
  try {
    const video = await videos.findByPk(req.params.id);
    if (!video) {
      return res.status(404).json({ mensaje: "Grabación no encontrada" });
    }
    await video.destroy();
    res.json({ mensaje: "Grabación eliminada" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo eliminar la grabación" });
  }
};

module.exports = { getVideos, getVideo, postVista, createVideo, updateVideo, deleteVideo };
