// Datos del formulario de actividades: cómo empieza vacío, cómo se llena al editar y cómo se envía al backend
import { fechaParaCampo } from "../../../shared/utils/formatoFecha.js";

export const FORMULARIO_VACIO = {
  titulo: "",
  tipo: "capacitacion",
  modalidad: "presencial",
  tematica: "",
  fechaInicio: "",
  fechaFin: "",
  lugar: "",
  cupo: "",
  facilitadorId: "",
  imagen: "",
};

export const valoresDe = (actividad) => ({
  titulo: actividad.titulo,
  tipo: actividad.tipo,
  modalidad: actividad.modalidad,
  tematica: actividad.tematica || "",
  fechaInicio: fechaParaCampo(actividad.fechaInicio),
  fechaFin: actividad.fechaFin ? fechaParaCampo(actividad.fechaFin) : "",
  lugar: actividad.lugar || "",
  cupo: actividad.cupo === null ? "" : String(actividad.cupo),
  facilitadorId: actividad.facilitadorId ? String(actividad.facilitadorId) : "",
  imagen: actividad.imagen || "",
});

// Lo que se manda al backend: textos vacíos como null y fechas en formato universal.
// El cupo solo cuenta en lo presencial.
export const datosParaEnviar = (valores) => ({
  titulo: valores.titulo.trim(),
  tipo: valores.tipo,
  modalidad: valores.modalidad,
  tematica: valores.tematica.trim() || null,
  fechaInicio: new Date(valores.fechaInicio).toISOString(),
  fechaFin: valores.fechaFin ? new Date(valores.fechaFin).toISOString() : null,
  lugar: valores.lugar.trim() || null,
  cupo: valores.modalidad === "presencial" && valores.cupo !== "" ? Number(valores.cupo) : null,
  facilitadorId: valores.facilitadorId ? Number(valores.facilitadorId) : null,
  imagen: valores.imagen || null,
});
