// Paquete 1 Acceso y perfil | Casos de uso: CU-07 (límites de las etapas)
// Valores que la administradora puede cambiar (por ejemplo, el límite de la pequeña empresa)
const { configuraciones } = require("../../config/modelos");

// Lista de configuraciones
const getConfiguraciones = async (req, res) => {
  try {
    const lista = await configuraciones.findAll({ order: [["clave", "ASC"]] });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo obtener la configuración" });
  }
};

// Cambia el valor de una configuración: { "valor": 20 }
const updateConfiguracion = async (req, res) => {
  try {
    const valor = Number(req.body?.valor);
    if (!Number.isInteger(valor) || valor < 1) {
      return res.status(400).json({ mensaje: "El valor debe ser un número entero mayor a 0" });
    }

    const configuracion = await configuraciones.findByPk(req.params.clave);
    if (!configuracion) {
      return res.status(404).json({ mensaje: "Configuración no encontrada" });
    }

    await configuracion.update({ valor });
    res.json(configuracion);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo guardar la configuración" });
  }
};

module.exports = { getConfiguraciones, updateConfiguracion };
