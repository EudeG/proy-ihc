// Paquete 3 Foros y contenido | Casos de uso: CU-21, CU-22
// Material de cada actividad (enlaces a presentaciones y guías)
const { materiales, actividades } = require("../../config/modelos");
const tienePermiso = require("../../utils/tienePermiso");

// ¿Puede esta persona cambiar el material de la actividad?
// El facilitador solo en las suyas; quien gestiona actividades, en todas
const puedeEditar = async (usuarioId, actividad) => {
  if (actividad.facilitadorId === usuarioId) return true;
  return tienePermiso(usuarioId, "actividades.gestionar");
};

// Material de una actividad
const getMateriales = async (req, res) => {
  try {
    const lista = await materiales.findAll({
      where: { actividadId: req.params.actividadId },
      order: [["createdAt", "DESC"]],
    });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo obtener el material" });
  }
};

// Deja el enlace listo: si falta "https://" lo agrega (ej. "drive.google.com/..."); si no es una dirección web, devuelve null
const prepararEnlace = (texto) => {
  const enlace = String(texto || "").trim();
  if (/^https?:\/\/\S+$/i.test(enlace)) return enlace;
  return /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(enlace) ? "https://" + enlace : null;
};

// Agrega material a una actividad
const createMaterial = async (req, res) => {
  try {
    const { titulo, enlace, actividadId } = req.body || {};
    if (!titulo || !enlace || !actividadId) {
      return res.status(400).json({ mensaje: "Faltan el título, el enlace o la actividad" });
    }

    const direccion = prepararEnlace(enlace);
    if (!direccion || direccion.length > 255) {
      return res.status(400).json({ mensaje: "El enlace debe ser una dirección web (empieza con http:// o https://)" });
    }

    const actividad = await actividades.findByPk(actividadId);
    if (!actividad) {
      return res.status(404).json({ mensaje: "Actividad no encontrada" });
    }
    if (!(await puedeEditar(req.usuarioId, actividad))) {
      return res.status(403).json({ mensaje: "Solo puede subir material a sus actividades" });
    }

    const nuevo = await materiales.create({ titulo: String(titulo).trim(), enlace: direccion, actividadId });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo subir el material" });
  }
};

// Quita un material
const deleteMaterial = async (req, res) => {
  try {
    const material = await materiales.findByPk(req.params.id);
    if (!material) {
      return res.status(404).json({ mensaje: "Material no encontrado" });
    }

    const actividad = await actividades.findByPk(material.actividadId);
    if (!(await puedeEditar(req.usuarioId, actividad))) {
      return res.status(403).json({ mensaje: "Solo puede quitar material de sus actividades" });
    }

    await material.destroy();
    res.json({ mensaje: "Material eliminado" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo quitar el material" });
  }
};

module.exports = { getMateriales, createMaterial, deleteMaterial };
