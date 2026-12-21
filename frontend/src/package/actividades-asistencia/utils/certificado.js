// Quién recibe certificado: en los programas largos, quienes culminaron (lo entrega Unifranz);
// en lo demás, quienes firmaron la lista de asistencia.
export const esPrograma = (actividad) => actividad?.tipo === "programa";

export const cumpleCertificado = (actividad, inscripcion) => Boolean(esPrograma(actividad) ? inscripcion.culmino : inscripcion.asistio);
