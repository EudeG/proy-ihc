// Paquete 3 Foros y contenido | Casos de uso: CU-18, CU-24
// Webinars grabados (videos de YouTube)
const { videos } = require("../../config/modelos");
const { leerArchivoVideos } = require("../../utils/leerArchivoVideos");
const { prepararVideos, normalizarEnlace } = require("../../utils/prepararVideos");

// Lista de grabaciones, la más reciente primero; con ?categoria=Finanzas filtra por categoría
const getVideos = async (req, res) => {
  try {
    const donde = req.query.categoria ? { categoria: req.query.categoria } : {};
    const lista = await videos.findAll({ where: donde, order: [["fecha", "DESC NULLS LAST"], ["createdAt", "DESC"]] });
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
    const { titulo, disertante, descripcion, enlace, fecha, categoria } = req.body || {};
    if (!titulo || !enlace) {
      return res.status(400).json({ mensaje: "Faltan el título o el enlace" });
    }
    const enlaceWeb = normalizarEnlace(enlace);
    if (!enlaceWeb) {
      return res.status(400).json({ mensaje: "El enlace debe empezar con http:// o https://" });
    }

    const nuevo = await videos.create({
      titulo: titulo.trim(),
      disertante: disertante || null,
      descripcion: descripcion || null,
      enlace: enlaceWeb,
      fecha: fecha || null,
      categoria: categoria || null,
    });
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

    const { titulo, disertante, descripcion, enlace, fecha, categoria } = req.body || {};
    if (!titulo || !enlace) {
      return res.status(400).json({ mensaje: "Faltan el título o el enlace" });
    }
    const enlaceWeb = normalizarEnlace(enlace);
    if (!enlaceWeb) {
      return res.status(400).json({ mensaje: "El enlace debe empezar con http:// o https://" });
    }

    await video.update({
      titulo: titulo.trim(),
      disertante: disertante || null,
      descripcion: descripcion || null,
      enlace: enlaceWeb,
      fecha: fecha || null,
      categoria: categoria || null,
    });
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

// Carga varias grabaciones de una vez desde un archivo Excel (.xlsx) o CSV (el cuerpo de la petición es el archivo).
// Los enlaces que ya existen se saltan, así se puede subir el mismo archivo otra vez sin repetir.
const cargarArchivo = async (req, res) => {
  try {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
      return res.status(400).json({ mensaje: "Elija un archivo Excel (.xlsx) o CSV" });
    }

    let filas;
    try {
      filas = await leerArchivoVideos(req.body);
    } catch (error) {
      return res.status(400).json({ mensaje: error.message });
    }
    if (filas.length === 0) {
      return res.status(400).json({ mensaje: "El archivo no tiene filas con datos" });
    }

    const guardadas = await videos.findAll({ attributes: ["categoria"], group: ["categoria"] });
    const { validas, omitidas } = prepararVideos(filas, guardadas.map((v) => v.categoria).filter(Boolean));

    const existentes = await videos.findAll({ where: { enlace: validas.map((v) => v.enlace) }, attributes: ["enlace"] });
    const yaEstan = new Set(existentes.map((v) => v.enlace));
    const nuevas = validas.filter((v) => !yaEstan.has(v.enlace));

    if (nuevas.length > 0) {
      await videos.bulkCreate(nuevas);
    }
    res.status(201).json({
      mensaje: "Archivo procesado",
      cargadas: nuevas.length,
      yaEstaban: validas.length - nuevas.length,
      omitidas, // filas que no sirven, con su número de fila y el motivo
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudieron cargar las grabaciones" });
  }
};

module.exports = { getVideos, getVideo, postVista, createVideo, updateVideo, deleteVideo, cargarArchivo };
