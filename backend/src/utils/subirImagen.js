// Sube una imagen a Cloudinary (servicio gratuito de imágenes) y devuelve su dirección web (https).
// Hace falta en el .env: CLOUDINARY_URL=cloudinary://API_KEY:API_SECRET@NOMBRE_DE_LA_NUBE
// (se copia tal cual desde el panel de Cloudinary, en "API Keys").
const crypto = require("crypto");

const CARPETA = "red-mujer/actividades";

// Error con el código HTTP que debe recibir quien llamó (400 = imagen mala, 503 = falta configurar)
const errorConEstado = (estado, mensaje) => Object.assign(new Error(mensaje), { estado });

const leerConfiguracion = () => {
  const partes = (process.env.CLOUDINARY_URL || "").match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
  return partes ? { apiKey: partes[1], apiSecret: partes[2], nube: partes[3] } : null;
};

// El tipo se saca de los primeros bytes del archivo, no de su nombre, para no aceptar cualquier cosa
const tipoDeImagen = (b) => {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
};

async function subirImagen(buffer) {
  const tipo = Buffer.isBuffer(buffer) && buffer.length > 12 ? tipoDeImagen(buffer) : null;
  if (!tipo) throw errorConEstado(400, "Elija una imagen PNG, JPG o WebP");

  const configuracion = leerConfiguracion();
  if (!configuracion) throw errorConEstado(503, "Falta configurar Cloudinary: agregue CLOUDINARY_URL en el archivo .env del backend");

  // La firma prueba que la subida viene de este servidor: parámetros en orden alfabético + la clave secreta, cifrados con SHA-1
  const marca = Math.floor(Date.now() / 1000);
  const firma = crypto.createHash("sha1").update(`folder=${CARPETA}&timestamp=${marca}${configuracion.apiSecret}`).digest("hex");

  const formulario = new FormData();
  formulario.append("file", new Blob([buffer], { type: tipo }), "imagen");
  formulario.append("api_key", configuracion.apiKey);
  formulario.append("timestamp", String(marca));
  formulario.append("folder", CARPETA);
  formulario.append("signature", firma);

  let respuesta;
  try {
    respuesta = await fetch(`https://api.cloudinary.com/v1_1/${configuracion.nube}/image/upload`, { method: "POST", body: formulario });
  } catch {
    throw errorConEstado(502, "No se pudo conectar con Cloudinary");
  }
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok || !datos.secure_url) {
    throw errorConEstado(502, `Cloudinary no aceptó la imagen${datos.error?.message ? `: ${datos.error.message}` : ""}`);
  }
  return datos.secure_url;
}

module.exports = { subirImagen };
