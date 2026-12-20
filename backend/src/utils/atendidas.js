// Cuántas emprendedoras distintas asistieron a alguna actividad en un año
const { Op } = require("sequelize");
const { inscripciones, actividades } = require("../config/modelos");

const contarAtendidas = async (anio) => {
  const lista = await inscripciones.findAll({
    where: { asistio: true },
    attributes: ["usuarioId"],
    include: [{
      model: actividades,
      as: "actividad",
      attributes: [],
      required: true,
      where: { fechaInicio: { [Op.gte]: new Date(anio, 0, 1), [Op.lt]: new Date(anio + 1, 0, 1) } },
    }],
  });
  // Set = quita los repetidos (una persona puede asistir a varias actividades)
  return new Set(lista.map((i) => i.usuarioId)).size;
};

module.exports = contarAtendidas;
