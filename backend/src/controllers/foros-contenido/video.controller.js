// Paquete 3 Foros y contenido | Casos de uso: CU-18, CU-24
// Webinars grabados (videos de YouTube)
const { videos } = require("../../config/modelos");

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

// Carga varias grabaciones de una vez (el Excel de webinars, ya convertido a lista):
// { "videos": [{ "titulo": "...", "disertante": "...", "enlace": "...", "categoria": "..." }] }
const createVideosLote = async (req, res) => {
  try {
    const lista = req.body?.videos;
    if (!Array.isArray(lista) || lista.length === 0) {
      return res.status(400).json({ mensaje: 'Envíe la lista de grabaciones' });
    }

    // Solo sirven las filas que tienen título y enlace
    const validas = lista
      .filter((v) => v && v.titulo && v.enlace)
      .map((v) => ({ titulo: v.titulo, disertante: v.disertante, enlace: v.enlace, categoria: v.categoria }));
    if (validas.length === 0) {
      return res.status(400).json({ mensaje: 'Ninguna fila tiene título y enlace' });
    }

    // Los enlaces que ya existen se saltan, para poder subir el Excel otra vez sin repetir
    const existentes = await videos.findAll({ where: { enlace: validas.map((v) => v.enlace) }, attributes: ['enlace'] });
    const yaEstan = new Set(existentes.map((v) => v.enlace));
    const nuevas = validas.filter((v) => !yaEstan.has(v.enlace));

    if (nuevas.length > 0) {
      await videos.bulkCreate(nuevas);
    }
    res.status(201).json({
      mensaje: 'Grabaciones cargadas',
      cargadas: nuevas.length,
      repetidas: validas.length - nuevas.length,
      incompletas: lista.length - validas.length,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: 'No se pudieron cargar las grabaciones' });
  }
};

module.exports = { getVideos, getVideo, postVista, createVideo, updateVideo, deleteVideo, createVideosLote };
