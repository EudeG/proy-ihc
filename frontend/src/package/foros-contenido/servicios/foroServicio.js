// Llamadas al backend del foro. Sin actividadId es el foro general; con actividadId, el foro de esa actividad
import { getApi, postApi, putApi } from "../../../shared/api/clienteApi.js";

export const obtenerMensajesApi = (actividadId) => getApi(actividadId ? `/foros?actividadId=${actividadId}` : "/foros");
export const obtenerActividadesParaForoApi = () => getApi("/actividades");
export const publicarMensajeApi = (texto, actividadId) => postApi("/foros", { texto, actividadId: Number(actividadId) || null });
export const responderMensajeApi = (id, texto) => postApi(`/foros/${id}/respuesta`, { texto });
export const ocultarMensajeApi = (id) => putApi(`/foros/${id}/oculto`, { oculto: true });
