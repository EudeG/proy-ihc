// Paquete 4 Reportes y administración | Casos de uso: CU-25, CU-26, CU-27
// Indicadores e informe de RSE
const { Op } = require("sequelize");
const {
  usuarios, usuarios_roles, roles, negocios, actividades, inscripciones, metas,
} = require("../../config/modelos");
const contarAtendidas = require("../../utils/atendidas");

// Números generales del programa.
// Filtros opcionales: ?desde=2026-01-01&hasta=2026-06-30 (fecha de las actividades), ?departamento=Santa Cruz, ?etapa=micro
const getIndicadores = async (req, res) => {
  try {
    const { desde, hasta, departamento, etapa } = req.query;

    const fechaDesde = desde ? new Date(desde) : null;
    const fechaHasta = hasta ? new Date(hasta) : null;
    if ((fechaDesde && isNaN(fechaDesde)) || (fechaHasta && isNaN(fechaHasta))) {
      return res.status(400).json({ mensaje: "Las fechas deben tener el formato AAAA-MM-DD" });
    }
    if (etapa && !["micro", "pequena", "pyme"].includes(etapa)) {
      return res.status(400).json({ mensaje: "La etapa debe ser micro, pequena o pyme" });
    }

    // Filtro por fecha de la actividad (hasta incluye el día completo)
    const dondeActividad = {};
    if (fechaDesde || fechaHasta) {
      dondeActividad.fechaInicio = {};
      if (fechaDesde) dondeActividad.fechaInicio[Op.gte] = fechaDesde;
      if (fechaHasta) dondeActividad.fechaInicio[Op.lt] = new Date(fechaHasta.getTime() + 24 * 60 * 60 * 1000);
    }
    const dondeUsuaria = departamento ? { departamento } : {};

    // Se arma de nuevo en cada consulta porque Sequelize modifica lo que recibe
    const unirInscripciones = () => [
      { model: actividades, as: "actividad", where: dondeActividad, required: true },
      { model: usuarios, as: "usuario", where: dondeUsuaria, required: true },
    ];

    const totalUsuarias = await usuarios.count({ where: dondeUsuaria });
    const totalActividades = await actividades.count({ where: dondeActividad });
    const totalInscripciones = await inscripciones.count({ include: unirInscripciones() });
    const totalAsistencias = await inscripciones.count({ where: { asistio: true }, include: unirInscripciones() });

    // Certificados: en los programas de Unifranz los recibe quien culminó; en lo demás, quien asistió
    const marcadas = await inscripciones.findAll({
      where: { [Op.or]: [{ asistio: true }, { culmino: true }] },
      attributes: ["asistio", "culmino"],
      include: unirInscripciones(),
    });
    const totalCertificados = marcadas.filter((i) => (i.actividad.tipo === "programa" ? i.culmino : i.asistio)).length;

    const lista = await negocios.findAll({
      where: etapa ? { etapa } : {},
      attributes: ["etapa", "tieneCredito", "interesaCredito"],
      include: [{ model: usuarios, as: "usuario", attributes: [], where: dondeUsuaria, required: true }],
    });
    const porEtapa = { micro: 0, pequena: 0, pyme: 0 };
    lista.forEach((n) => { porEtapa[n.etapa] += 1; });

    // Meta del año de "desde" (o del año actual) y cuánto se avanzó
    const anio = fechaDesde ? fechaDesde.getFullYear() : new Date().getFullYear();
    let metaAnual = { anio, meta: null, atendidas: 0, porcentaje: null };
    try {
      const meta = await metas.findOne({ where: { anio } });
      const atendidas = await contarAtendidas(anio);
      metaAnual = {
        anio,
        meta: meta ? meta.emprendedorasAtendidas : null,
        atendidas,
        porcentaje: meta ? Math.round((atendidas * 100) / meta.emprendedorasAtendidas) : null,
      };
    } catch (error) {
      console.error("Meta anual no disponible (falta ejecutar 03_metas.sql):", error.message);
    }

    res.json({
      totalUsuarias,
      totalActividades,
      totalInscripciones,
      totalAsistencias,
      totalCertificados,
      totalNegocios: lista.length,
      conCredito: lista.filter((n) => n.tieneCredito).length,
      interesadas: lista.filter((n) => n.interesaCredito).length,
      porEtapa,
      metaAnual,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudieron obtener los indicadores" });
  }
};

// Informe de RSE: una fila por emprendedora, con las columnas que pide el banco
const getInformeRse = async (req, res) => {
  try {
    const gestion = Number(req.query.gestion) || new Date().getFullYear();

    // Solo las personas con rol emprendedora
    const rol = await roles.findOne({ where: { nombre: "emprendedora" } });
    const conRol = await usuarios_roles.findAll({ where: { rolId: rol.id } });
    const lista = await usuarios.findAll({
      where: { id: conRol.map((r) => r.usuarioId) },
      attributes: { exclude: ["contrasena"] },
      include: [{ model: negocios, as: "negocios" }],
      order: [["apellidos", "ASC"]],
    });

    // Cursos de la gestión a los que asistió cada persona
    const asistidas = await inscripciones.findAll({
      where: { asistio: true },
      include: [{ model: actividades, as: "actividad" }],
    });
    const cursosDe = (usuarioId) => asistidas
      .filter((i) => i.usuarioId === usuarioId && i.actividad && i.actividad.fechaInicio.getFullYear() === gestion)
      .map((i) => i.actividad.titulo)
      .join(", ");

    const columnas = [
      "Apellido(s)", "Nº Cédula de Identidad", "Número de Celular (WhatsApp)", "Correo electrónico",
      "Rango de edad", "Departamento", "Zona", "Grado de instrucción alcanzado",
      "Relación con el Banco Económico", "¿Ha participado en otros cursos de capacitación del Banco Económico?",
      "Ocupación", "Nombre de la empresa", "Rubro de la empresa", "Función o cargo", `Cursos gestión ${gestion}`,
    ];

    const filas = lista.map((u) => {
      const negocio = u.negocios[0]; // el primer negocio de la persona
      return {
        [columnas[0]]: u.apellidos,
        [columnas[1]]: u.ci,
        [columnas[2]]: u.celular,
        [columnas[3]]: u.correo,
        [columnas[4]]: u.rangoEdad,
        [columnas[5]]: u.departamento,
        [columnas[6]]: u.zona,
        [columnas[7]]: u.gradoInstruccion,
        [columnas[8]]: u.relacionBanco,
        [columnas[9]]: u.participoAntes ? "Sí" : "No",
        [columnas[10]]: u.ocupacion,
        [columnas[11]]: negocio ? negocio.nombre : null,
        [columnas[12]]: negocio ? negocio.rubro : null,
        [columnas[13]]: negocio ? negocio.cargo : null,
        [columnas[14]]: cursosDe(u.id),
      };
    });

    // Con ?formato=excel se descarga el archivo; si no, se devuelven los datos
    if (req.query.formato !== "excel") {
      return res.json({ columnas, filas });
    }

    const ExcelJS = require("exceljs"); // se carga aquí para que el servidor arranque aunque falte instalarlo
    const libro = new ExcelJS.Workbook();
    const hoja = libro.addWorksheet("Informe RSE");
    hoja.columns = columnas.map((c) => ({ header: c, key: c, width: 26 }));
    hoja.addRows(filas);
    hoja.getRow(1).font = { bold: true };
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", `attachment; filename=informe-rse-${gestion}.xlsx`);
    await libro.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ mensaje: "No se pudo generar el informe" });
  }
};

module.exports = { getIndicadores, getInformeRse };
