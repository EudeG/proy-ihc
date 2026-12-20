// Paquete 4 Reportes y administración | Casos de uso: CU-31
// Meta anual de emprendedoras atendidas
const { metas } = require("../../config/modelos");
const contarAtendidas = require("../../utils/atendidas");

// Meta de un año (?anio=2026; si no se indica, el año actual) y cuánto se avanzó
const getMeta = async (req, res) => {
  try {
    const anio = Number(req.query.anio) || new Date().getFullYear();
    const meta = await metas.findOne({ where: { anio } });
    const atendidas = await contarAtendidas(anio);

    res.json({
      anio,
      meta: meta ? meta.emprendedorasAtendidas : null,
      atendidas,
      porcentaje: meta ? Math.round((atendidas * 100) / meta.emprendedorasAtendidas) : null,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo obtener la meta" });
  }
};

// Define (o cambia) la meta de un año: { "emprendedorasAtendidas": 500 }
const updateMeta = async (req, res) => {
  try {
    const anio = Number(req.params.anio);
    const cantidad = Number(req.body?.emprendedorasAtendidas);

    if (!Number.isInteger(anio) || anio < 2000) {
      return res.status(400).json({ mensaje: "El año no es válido" });
    }
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      return res.status(400).json({ mensaje: "La meta debe ser un número entero mayor a 0" });
    }

    // findOrCreate = si el año ya tiene meta la usa; si no, la crea
    const [meta] = await metas.findOrCreate({ where: { anio }, defaults: { emprendedorasAtendidas: cantidad } });
    await meta.update({ emprendedorasAtendidas: cantidad });
    res.json(meta);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo guardar la meta" });
  }
};

module.exports = { getMeta, updateMeta };
