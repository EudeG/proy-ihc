// Consumo de la API de actividades e inscripciones. Aquí no hay nada visual ni lógica.
import { deleteApi, getApi, postApi, postArchivoApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerActividadesApi = () => getApi("/actividades");
export const obtenerMisInscripcionesApi = () => getApi("/inscripciones/mias");
export const inscribirseApi = (actividadId) => postApi("/inscripciones", { actividadId });
export const cancelarInscripcionApi = (inscripcionId) => deleteApi(`/inscripciones/${inscripcionId}`);

// Solo para quien gestiona actividades
export const crearActividadApi = (datos) => postApi("/actividades", datos);
export const editarActividadApi = (id, datos) => putApi(`/actividades/${id}`, datos);
export const eliminarActividadApi = (id) => deleteApi(`/actividades/${id}`);
export const obtenerFacilitadoresApi = () => getApi("/actividades/facilitadores");

// Sube el afiche (la imagen tal cual) y devuelve { url }
export const subirImagenActividadApi = (archivo) => postArchivoApi("/actividades/imagen", archivo);
