// Paquete 1 Acceso y perfil | Casos de uso: CU-06 (parte del negocio), CU-07, CU-08
// Negocios de las emprendedoras y su etapa (micro, pequeña o PyME)
const sequelize = require("../../config/baseDatos");
const { negocios, historial_etapas, configuraciones } = require("../../config/modelos");

// Hasta cuántas personas es pequeña; con más es PyME. La administradora lo puede cambiar
const leerLimitePequena = async () => {
  try {
    const configuracion = await configuraciones.findByPk("limite_pequena");
    return configuracion ? configuracion.valor : 15;
  } catch (error) {
    return 15; // si aún no existe la tabla (falta ejecutar 03_metas.sql), usa 15
  }
};

// micro = sola o con familia, sin turnos
// pequeña = con turnos o con empleados, hasta el límite
// pyme = más del límite (15 por defecto)
const calcularEtapa = (empleados, tieneTurnos, limitePequena) => {
  if (empleados > limitePequena) return "pyme";
  if (empleados > 0 || tieneTurnos) return "pequena";
  return "micro";
};

// Reglas que usa el sistema para clasificar un negocio (para mostrar la etapa mientras la persona escribe)
const getReglas = async (req, res) => {
  res.json({ limitePequena: await leerLimitePequena() });
};

// Negocios de la persona que inició sesión, con el historial de sus etapas
const getMisNegocios = async (req, res) => {
  try {
    const lista = await negocios.findAll({
      where: { usuarioId: req.usuarioId },
      include: [{ model: historial_etapas, as: "historialEtapas" }],
      order: [[{ model: historial_etapas, as: "historialEtapas" }, "createdAt", "ASC"]],
    });
    res.json(lista);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudieron obtener sus negocios" });
  }
};

// Registra un negocio y guarda su primera etapa en el historial
const createNegocio = async (req, res) => {
  try {
    const { nombre, rubro, cargo, tieneTurnos, formalizado, tieneCredito, interesaCredito } = req.body || {};
    const empleados = Number(req.body?.empleados || 0);

    if (!nombre) {
      return res.status(400).json({ mensaje: "Falta el nombre del negocio" });
    }
    if (!Number.isInteger(empleados) || empleados < 0) {
      return res.status(400).json({ mensaje: "Los empleados deben ser un número entero (0 o más)" });
    }

    const etapa = calcularEtapa(empleados, tieneTurnos === true, await leerLimitePequena());

    // transaction = o se guarda todo (negocio e historial) o no se guarda nada
    const nuevo = await sequelize.transaction(async (t) => {
      const negocio = await negocios.create(
        {
          nombre, rubro, cargo, empleados, etapa,
          tieneTurnos: tieneTurnos === true,
          formalizado: formalizado === true,
          tieneCredito: tieneCredito === true,
          interesaCredito: interesaCredito === true,
          usuarioId: req.usuarioId,
        },
        { transaction: t },
      );
      await historial_etapas.create({ etapa, negocioId: negocio.id }, { transaction: t });
      return negocio;
    });

    res.status(201).json(nuevo);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo registrar el negocio" });
  }
};

// Edita un negocio; si cambia de etapa, lo anota en el historial
const updateNegocio = async (req, res) => {
  try {
    const negocio = await negocios.findByPk(req.params.id);
    if (!negocio) {
      return res.status(404).json({ mensaje: "Negocio no encontrado" });
    }
    // Solo puede editar el suyo
    if (negocio.usuarioId !== req.usuarioId) {
      return res.status(403).json({ mensaje: "Solo puede editar su propio negocio" });
    }

    const { nombre, rubro, cargo, tieneTurnos, formalizado, tieneCredito, interesaCredito } = req.body || {};
    const empleados = req.body?.empleados === undefined ? negocio.empleados : Number(req.body.empleados);
    if (!Number.isInteger(empleados) || empleados < 0) {
      return res.status(400).json({ mensaje: "Los empleados deben ser un número entero (0 o más)" });
    }

    const turnos = tieneTurnos === undefined ? negocio.tieneTurnos : tieneTurnos === true;
    const etapa = calcularEtapa(empleados, turnos, await leerLimitePequena());
    const etapaAnterior = negocio.etapa; // se guarda antes de editar

    await sequelize.transaction(async (t) => {
      await negocio.update(
        {
          nombre: nombre ?? negocio.nombre,
          rubro: rubro ?? negocio.rubro,
          cargo: cargo ?? negocio.cargo,
          empleados,
          tieneTurnos: turnos,
          formalizado: formalizado ?? negocio.formalizado,
          tieneCredito: tieneCredito ?? negocio.tieneCredito,
          interesaCredito: interesaCredito ?? negocio.interesaCredito,
          etapa,
        },
        { transaction: t },
      );
      // Solo se anota cuando la etapa cambió
      if (etapa !== etapaAnterior) {
        await historial_etapas.create({ etapa, negocioId: negocio.id }, { transaction: t });
      }
    });

    res.json(negocio);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo editar el negocio" });
  }
};

module.exports = { getReglas, getMisNegocios, createNegocio, updateNegocio };
