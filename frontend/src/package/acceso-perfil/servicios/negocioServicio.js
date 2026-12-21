// Consumo de la API de negocios (/api/negocios). Aquí no hay nada visual ni lógica.
import { getApi, postApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerMisNegociosApi = () => getApi("/negocios/mios");
export const crearNegocioApi = (datos) => postApi("/negocios", datos);
export const editarNegocioApi = (id, datos) => putApi(`/negocios/${id}`, datos);

export const obtenerReglasApi = () => getApi("/negocios/reglas");
