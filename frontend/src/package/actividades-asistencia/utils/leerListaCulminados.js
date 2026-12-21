// Lee el CSV que entrega Unifranz y devuelve las personas: [{ ci: "1234567" }, { correo: "ana@correo.com" }]
// El CSV puede traer encabezados (cédula, correo...) o solo una columna con cédulas o correos.
const sinTildes = (texto) => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function leerListaCulminados(texto) {
  const lineas = texto.replace(/^\uFEFF/, "").split(/\r?\n/).map((linea) => linea.trim()).filter(Boolean);
  if (lineas.length === 0) return [];

  const separador = [";", "\t", ","].find((signo) => lineas[0].includes(signo)) || ",";
  const filas = lineas.map((linea) => linea.split(separador).map((celda) => celda.trim().replace(/^"|"$/g, "").trim()));

  // ¿La primera fila es de encabezados?
  const encabezado = filas[0].map(sinTildes);
  const columnaCi = encabezado.findIndex((nombre) => /^(ci|c\.i\.|cedula|carnet|documento)/.test(nombre));
  const columnaCorreo = encabezado.findIndex((nombre) => /^(correo|e-mail|email|mail)/.test(nombre));
  const tieneEncabezado = columnaCi >= 0 || columnaCorreo >= 0;

  const personas = [];
  for (const fila of tieneEncabezado ? filas.slice(1) : filas) {
    const ci = tieneEncabezado ? fila[columnaCi] || "" : fila.find((celda) => /^\d/.test(celda) && !celda.includes("@")) || "";
    const correo = tieneEncabezado ? fila[columnaCorreo] || "" : fila.find((celda) => celda.includes("@")) || "";
    if (ci || correo) personas.push({ ci, correo });
  }
  return personas;
}
