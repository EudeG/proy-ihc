// Estado de una actividad según la fecha y el cupo
export const ESTADOS = {
  abierta: { texto: "Abierta", tipo: "exito" },
  llena: { texto: "Llena", tipo: "neutro" },
  finalizada: { texto: "Finalizada", tipo: "neutro" },
};

export const estadoDe = (actividad, ahora = new Date()) => {
  if (new Date(actividad.fechaFin || actividad.fechaInicio) < ahora) return "finalizada";
  if (actividad.cupo !== null && (actividad.inscritas || 0) >= actividad.cupo) return "llena";
  return "abierta";
};

// Primero las que todavía no terminaron (la más próxima arriba) y después las finalizadas (la más reciente arriba)
export const ordenarParaGestion = (lista) => {
  const ahora = new Date();
  const terminada = (actividad) => new Date(actividad.fechaFin || actividad.fechaInicio) < ahora;
  const vigentes = lista.filter((actividad) => !terminada(actividad)).sort((a, b) => new Date(a.fechaInicio) - new Date(b.fechaInicio));
  const pasadas = lista.filter(terminada).sort((a, b) => new Date(b.fechaInicio) - new Date(a.fechaInicio));
  return [...vigentes, ...pasadas];
};
