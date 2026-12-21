// Consumo de la API de usuarias (solo para quien tiene el permiso de gestionar permisos). Aquí no hay nada visual ni lógica.
import { getApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerUsuariasApi = () => getApi("/usuarios");
export const guardarRolesUsuariaApi = (usuariaId, roles) => putApi(`/usuarios/${usuariaId}/roles`, { roles });
