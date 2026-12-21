// Consumo de la API de asistencia y certificados. Aquí no hay nada visual ni lógica.
import { getApi, getArchivoApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerInscritasApi = (actividadId) => getApi(`/inscripciones/actividad/${actividadId}`);
export const guardarAsistenciaApi = (inscripcionId, asistio) => putApi(`/inscripciones/${inscripcionId}/asistencia`, { asistio });
export const marcarCulminadosApi = (actividadId, personas) => putApi(`/inscripciones/actividad/${actividadId}/culminados`, { personas });
export const descargarListaCertifierApi = (actividadId) => getArchivoApi(`/inscripciones/actividad/${actividadId}/certifier`);
