// Consumo de la API de mi perfil (/api/acceso). Aquí no hay nada visual ni lógica.
import { putApi } from "../../../shared/api/clienteApi.js";

export const actualizarPerfilApi = (datos) => putApi("/acceso/perfil", datos);

export const cambiarContrasenaApi = (contrasenaActual, contrasenaNueva) => putApi("/acceso/contrasena", { contrasenaActual, contrasenaNueva });
