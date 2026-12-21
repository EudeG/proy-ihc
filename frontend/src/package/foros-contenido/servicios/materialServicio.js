// Consumo de la API de material de los cursos (/api/materiales). Aquí no hay nada visual ni lógica.
import { deleteApi, getApi, postApi } from "../../../shared/api/clienteApi.js";

export const obtenerMaterialesApi = (actividadId) => getApi(`/materiales/actividad/${actividadId}`);
export const agregarMaterialApi = (datos) => postApi("/materiales", datos);
export const quitarMaterialApi = (id) => deleteApi(`/materiales/${id}`);
