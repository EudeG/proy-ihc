// Consumo de la API del panel de inicio: solo pide los datos, no decide nada
import { getApi } from "../../../shared/api/clienteApi.js";

export const obtenerMisInscripciones = () => getApi("/inscripciones/mias");
export const obtenerActividades = () => getApi("/actividades");

// Números generales del programa (solo para quien tiene el permiso reportes.ver)
export const obtenerIndicadores = () => getApi("/reportes/indicadores");
