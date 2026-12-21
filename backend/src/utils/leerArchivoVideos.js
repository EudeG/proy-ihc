// Lee un archivo Excel (.xlsx) o CSV de grabaciones y lo convierte en una lista de filas.
// Las columnas se reconocen por su encabezado (primera fila), en cualquier orden:
// Título, Disertante (o Expositor), Descripción, Link (o Enlace), Fecha..., Categoría
const { Readable } = require("stream");
const { limpiar, normalizar } = require("./prepararVideos");

// Encabezado de la columna -> campo de la tabla videos
const campoDe = (encabezado) => {
  const texto = normalizar(encabezado);
  if (texto.startsWith("titulo")) return "titulo";
  if (texto.startsWith("disertante") || texto.startsWith("expositor")) return "disertante";
  if (texto.startsWith("descripcion")) return "descripcion";
  if (texto.startsWith("link") || texto.startsWith("enlace")) return "enlace";
  if (texto.startsWith("fecha")) return "fecha";
  if (texto.startsWith("categoria")) return "categoria";
  return null;
};

// Una fecha de Excel o un texto "2020-06-18" o "18/06/2020" -> "2020-06-18". Si no se entiende, null.
const leerFecha = (valor) => {
  if (valor instanceof Date) return isNaN(valor) ? null : valor.toISOString().slice(0, 10);

  const texto = limpiar(valor);
  const iso = texto.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const latina = texto.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  const [anio, mes, dia] = iso ? [iso[1], iso[2], iso[3]] : latina ? [latina[3], latina[2], latina[1]] : [];
  if (!anio) return null;

  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  return fecha.getUTCMonth() === mes - 1 ? fecha.toISOString().slice(0, 10) : null; // descarta el 31/02
};

// Si el enlace es un hipervínculo de Excel, se toma la dirección y no el texto que se ve
const leerEnlace = (celda) => limpiar(celda.value?.hyperlink || celda.text);

// Un CSV guardado desde Excel puede venir en Latin-1 y separado por punto y coma
const textoDelCsv = (buffer) => {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buffer).replace(/^\uFEFF/, "");
  } catch {
    return buffer.toString("latin1");
  }
};

async function abrirHoja(buffer) {
  const ExcelJS = require("exceljs"); // se carga aquí para que el servidor arranque aunque falte instalarlo
  const libro = new ExcelJS.Workbook();
  const esXlsx = buffer[0] === 0x50 && buffer[1] === 0x4b; // los .xlsx son archivos zip y empiezan con "PK"

  if (esXlsx) {
    await libro.xlsx.load(buffer);
    return libro.getWorksheet("Webinars") || libro.worksheets[0]; // si hay varias hojas, la llamada "Webinars"
  }
  const texto = textoDelCsv(buffer);
  const separador = (texto.split("\n")[0].match(/;/g) || []).length > (texto.split("\n")[0].match(/,/g) || []).length ? ";" : ",";
  return libro.csv.read(Readable.from([texto]), { parserOptions: { delimiter: separador } });
}

async function leerArchivoVideos(buffer) {
  let hoja;
  try {
    hoja = await abrirHoja(buffer);
  } catch {
    throw new Error("No se pudo leer el archivo. Use un Excel (.xlsx) o un CSV");
  }
  if (!hoja) throw new Error("El archivo no tiene datos");

  const columna = {};
  hoja.getRow(1).eachCell((celda, numero) => {
    const campo = campoDe(celda.text);
    if (campo && !columna[campo]) columna[campo] = numero;
  });
  if (!columna.titulo || !columna.enlace) {
    throw new Error("La primera fila debe tener los encabezados Título y Link (o Enlace)");
  }

  const filas = [];
  hoja.eachRow((fila, numero) => {
    if (numero === 1) return;
    const texto = (campo) => (columna[campo] ? limpiar(fila.getCell(columna[campo]).text) : "");
    const datos = {
      fila: numero,
      titulo: texto("titulo"),
      disertante: texto("disertante"),
      descripcion: texto("descripcion"),
      enlace: columna.enlace ? leerEnlace(fila.getCell(columna.enlace)) : "",
      fecha: columna.fecha ? leerFecha(fila.getCell(columna.fecha).value) : null,
      categoria: texto("categoria"),
    };
    if (datos.titulo || datos.enlace) filas.push(datos); // las filas completamente vacías se ignoran
  });
  return filas;
}

module.exports = { leerArchivoVideos };
