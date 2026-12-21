// Revisa y ordena las filas de grabaciones que vienen del Excel o CSV antes de guardarlas

const LIMITE = 255; // largo máximo de los textos cortos en la tabla videos

// Quita el espacio raro de Excel, los espacios repetidos y los de las puntas
const limpiar = (texto) => String(texto ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();

// Sin tildes ni mayúsculas, para comparar "Tecnología" con "tecnologia"
const normalizar = (texto) => limpiar(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Devuelve el enlace listo para guardar, o null si no es un enlace web.
// Los de YouTube que vienen sin "https://" se completan.
const normalizarEnlace = (enlace) => {
  const texto = limpiar(enlace);
  const completo = /^(www\.youtube\.com|youtube\.com|youtu\.be)\//i.test(texto) ? `https://${texto}` : texto;
  return /^https?:\/\/\S+$/i.test(completo) ? completo : null;
};

// Corrige mayúsculas mal puestas en medio de una palabra. Ej.: "TecnologÍa" -> "Tecnología"
const arreglarMayusculas = (texto) =>
  limpiar(texto).replace(/\p{L}+/gu, (palabra) => (/\p{Ll}\p{Lu}/u.test(palabra) ? palabra[0] + palabra.slice(1).toLowerCase() : palabra));

// Para que "Herramientas digitales" y "Herramientas Digitales" sean una sola categoría:
// gana la que ya está en la base y, si no hay, la que más se repite en el archivo
function unificarCategorias(categorias, conocidas) {
  const elegida = {};
  conocidas.forEach((nombre) => {
    elegida[normalizar(nombre)] = nombre;
  });

  const veces = {};
  categorias.filter(Boolean).forEach((nombre) => {
    const clave = normalizar(nombre);
    if (elegida[clave]) return;
    veces[clave] = veces[clave] || {};
    veces[clave][nombre] = (veces[clave][nombre] || 0) + 1;
  });
  Object.entries(veces).forEach(([clave, nombres]) => {
    elegida[clave] = Object.entries(nombres).sort((a, b) => b[1] - a[1])[0][0];
  });

  return (nombre) => (nombre ? elegida[normalizar(nombre)] : null);
}

// filas: [{ fila, titulo, disertante, descripcion, enlace, fecha, categoria }]
// Devuelve las filas que se pueden guardar y las que se omiten, cada una con su motivo
function prepararVideos(filas, categoriasConocidas = []) {
  const categoriaFinal = unificarCategorias(filas.map((f) => arreglarMayusculas(f.categoria)), categoriasConocidas);
  const validas = [];
  const omitidas = [];
  const vistos = new Set();

  filas.forEach((f) => {
    const omitir = (motivo) => omitidas.push({ fila: f.fila, titulo: f.titulo || "(sin título)", motivo });
    const enlace = normalizarEnlace(f.enlace);
    const categoria = categoriaFinal(arreglarMayusculas(f.categoria));

    if (!f.titulo) return omitir("Falta el título");
    if (!enlace) return omitir(f.enlace ? `El enlace no es válido: "${f.enlace.slice(0, 40)}"` : "Falta el enlace");
    if ([f.titulo, enlace, f.disertante, categoria].some((texto) => (texto || "").length > LIMITE)) {
      return omitir(`Hay un texto de más de ${LIMITE} letras`);
    }
    if (vistos.has(enlace)) return omitir("Su enlace ya aparece en una fila de más arriba");

    vistos.add(enlace);
    validas.push({
      titulo: f.titulo,
      disertante: f.disertante || null,
      descripcion: f.descripcion || null,
      enlace,
      fecha: f.fecha || null,
      categoria,
    });
  });

  return { validas, omitidas };
}

module.exports = { prepararVideos, normalizarEnlace, limpiar, normalizar };
