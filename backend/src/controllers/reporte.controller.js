// Paquete 4 Reportes y administración | Casos de uso: CU-25, CU-27
// Indicadores e informe de RSE
const {
  usuarios, usuarios_roles, roles, negocios, actividades, inscripciones,
} = require("../config/modelos");

// Números generales del programa
const getIndicadores = async (req, res) => {
  try {
    const totalUsuarias = await usuarios.count();
    const totalActividades = await actividades.count();
    const totalInscripciones = await inscripciones.count();
    const totalAsistencias = await inscripciones.count({ where: { asistio: true } });
    const totalNegocios = await negocios.count();
    const conCredito = await negocios.count({ where: { tieneCredito: true } });
    const interesadas = await negocios.count({ where: { interesaCredito: true } });

    // group = cuenta por separado cada etapa: [{ etapa: "micro", count: "3" }, ...]
    const porEtapa = { micro: 0, pequena: 0, pyme: 0 };
    const grupos = await negocios.count({ group: ["etapa"] });
    grupos.forEach((g) => { porEtapa[g.etapa] = Number(g.count); });

    res.json({
      totalUsuarias, totalActividades, totalInscripciones, totalAsistencias,
      totalNegocios, conCredito, interesadas, porEtapa,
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
