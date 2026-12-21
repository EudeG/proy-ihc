// Servicio = las llamadas al backend de este paquete (/api/acceso). Aquí no hay nada visual.
import { postApi } from "../../../shared/api/clienteApi.js";

export const iniciarSesionApi = (correo, contrasena) => postApi("/acceso/sesion", { correo, contrasena });

export const registrarseApi = (datos) => postApi("/acceso/registro", datos);

export const recuperarContrasenaApi = (correo) => postApi("/acceso/recuperar", { correo });
