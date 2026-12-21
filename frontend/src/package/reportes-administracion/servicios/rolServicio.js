// Consumo de la API de roles y permisos. Aquí no hay nada visual ni lógica.
import { getApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerRolesApi = () => getApi("/roles");
export const obtenerPermisosApi = () => getApi("/roles/permisos");
export const guardarPermisosRolApi = (rolId, permisos) => putApi(`/roles/${rolId}/permisos`, { permisos });
