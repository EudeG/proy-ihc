// Consumo de la API de la meta anual y de los límites de las etapas. Aquí no hay nada visual ni lógica.
import { getApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerMetaApi = (anio) => getApi(`/metas?anio=${anio}`);
export const guardarMetaApi = (anio, cantidad) => putApi(`/metas/${anio}`, { emprendedorasAtendidas: cantidad });

export const obtenerConfiguracionesApi = () => getApi("/configuraciones");
export const guardarConfiguracionApi = (clave, valor) => putApi(`/configuraciones/${clave}`, { valor });
