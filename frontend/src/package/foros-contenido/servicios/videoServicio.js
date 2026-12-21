// Consumo de la API de grabaciones (/api/videos). Aquí no hay nada visual ni lógica.
import { deleteApi, getApi, postApi, postArchivoApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerVideosApi = () => getApi("/videos");
export const registrarVistaApi = (id) => postApi(`/videos/${id}/vista`);
export const crearVideoApi = (datos) => postApi("/videos", datos);
export const editarVideoApi = (id, datos) => putApi(`/videos/${id}`, datos);
export const eliminarVideoApi = (id) => deleteApi(`/videos/${id}`);
export const subirArchivoVideosApi = (archivo) => postArchivoApi("/videos/archivo", archivo);
