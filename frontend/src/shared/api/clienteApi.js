// Consumo de la API: todas las llamadas al backend pasan por aquí.
import { leerToken } from "../sesion/almacenToken.js";

const BASE = "/api";

// Envía la petición y devuelve la respuesta ya convertida de JSON.
// Si el backend responde con error, lanza un Error con el mensaje que trae.
async function pedirApi(metodo, ruta, cuerpo) {
  const cabeceras = { "Content-Type": "application/json" };
  const token = leerToken();
  if (token) cabeceras.Authorization = `Bearer ${token}`;

  let respuesta;
  try {
    respuesta = await fetch(BASE + ruta, {
      method: metodo,
      headers: cabeceras,
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor");
  }

  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "Ocurrió un error");
  }
  return datos;
}

export const getApi = (ruta) => pedirApi("GET", ruta);
export const postApi = (ruta, cuerpo) => pedirApi("POST", ruta, cuerpo);
