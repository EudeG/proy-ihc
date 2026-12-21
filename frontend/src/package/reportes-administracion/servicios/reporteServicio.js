// Consumo de la API de reportes. Aquí no hay nada visual ni lógica.
import { getApi, getArchivoApi } from "../../../shared/api/clienteApi.js";

// filtros: { desde, hasta, departamento, etapa }; los que están vacíos no se mandan
export const obtenerIndicadoresApi = (filtros) => {
  const consulta = new URLSearchParams(Object.entries(filtros).filter(([, valor]) => valor));
  return getApi(`/reportes/indicadores?${consulta}`);
};

// Devuelve el archivo Excel del informe de RSE de una gestión (año)
export const descargarInformeRseApi = (gestion) => getArchivoApi(`/reportes/rse?formato=excel&gestion=${gestion}`);
