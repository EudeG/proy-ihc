// Arma los temas del foro a partir de la lista de mensajes que manda el backend.
// Un tema = una pregunta (mensaje sin "respuestaAId") con sus respuestas.

// Título del tema: la primera línea de la pregunta, cortada si es muy larga
export function tituloDe(texto) {
  const linea = texto.split("\n")[0].trim();
  return linea.length > 70 ? `${linea.slice(0, 67)}...` : linea;
}

// Temas ordenados: arriba el que tuvo actividad más reciente
export function armarTemas(mensajes) {
  const respuestasDe = {};
  mensajes
    .filter((mensaje) => mensaje.respuestaAId)
    .forEach((mensaje) => {
      respuestasDe[mensaje.respuestaAId] = [...(respuestasDe[mensaje.respuestaAId] || []), mensaje];
    });

  return mensajes
    .filter((mensaje) => !mensaje.respuestaAId)
    .map((pregunta) => {
      const respuestas = respuestasDe[pregunta.id] || [];
      const ultimo = respuestas[respuestas.length - 1] || pregunta;
      return { id: pregunta.id, titulo: tituloDe(pregunta.texto), pregunta, respuestas, ultimaActividad: ultimo.createdAt };
    })
    .sort((a, b) => new Date(b.ultimaActividad) - new Date(a.ultimaActividad));
}
