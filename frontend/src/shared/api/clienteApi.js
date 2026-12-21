// Consumo de la API: todas las llamadas al backend pasan por aquí.
import { leerToken } from "../sesion/almacenToken.js";

const BASE = "/api";

// Envía la petición y devuelve la respuesta ya convertida de JSON.
// Si el backend responde con error, lanza un Error con el mensaje que trae.
// opciones.archivo: sube un archivo tal cual (Excel o CSV); si no, el cuerpo se envía como JSON
// opciones.descarga: true cuando la respuesta es un archivo (devuelve el archivo en vez de JSON)
async function pedirApi(metodo, ruta, { cuerpo, archivo, descarga = false } = {}) {
  const cabeceras = { "Content-Type": archivo ? "application/octet-stream" : "application/json" };
  const token = leerToken();
  if (token) cabeceras.Authorization = `Bearer ${token}`;

  let respuesta;
  try {
    respuesta = await fetch(BASE + ruta, {
      method: metodo,
      headers: cabeceras,
      body: archivo || (cuerpo ? JSON.stringify(cuerpo) : undefined),
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor");
  }

  if (descarga && respuesta.ok) return respuesta.blob();

  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    // 502 o más = el servidor no responde (por ejemplo, el backend está apagado)
    const sinServidor = respuesta.status >= 502;
    throw new Error(datos.mensaje || (sinServidor ? "No se pudo conectar con el servidor" : "Ocurrió un error"));
  }
  return datos;
}

export const getApi = (ruta) => pedirApi("GET", ruta);
export const postApi = (ruta, cuerpo) => pedirApi("POST", ruta, { cuerpo });
export const putApi = (ruta, cuerpo) => pedirApi("PUT", ruta, { cuerpo });
export const deleteApi = (ruta) => pedirApi("DELETE", ruta);
export const postArchivoApi = (ruta, archivo) => pedirApi("POST", ruta, { archivo });
export const getArchivoApi = (ruta) => pedirApi("GET", ruta, { descarga: true });
