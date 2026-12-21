// Datos del formulario para agregar o editar una grabación
export const FORMULARIO_VACIO = { titulo: "", disertante: "", enlace: "", categoria: "", fecha: "", descripcion: "" };

// Pasa una grabación de la base a los valores del formulario (los vacíos quedan como texto vacío)
export const valoresDe = (video) => ({
  titulo: video.titulo,
  disertante: video.disertante || "",
  enlace: video.enlace,
  categoria: video.categoria || "",
  fecha: video.fecha ? video.fecha.slice(0, 10) : "",
  descripcion: video.descripcion || "",
});
