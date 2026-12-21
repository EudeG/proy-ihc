// Nombres para mostrar (el backend guarda capacitacion, webinar, programa, presencial, virtual)
export const NOMBRE_TIPO = {
  capacitacion: "Capacitación",
  webinar: "Webinar",
  programa: "Programa",
};

export const NOMBRE_MODALIDAD = {
  presencial: "Presencial",
  virtual: "Virtual",
};

// Filtros del catálogo: cada uno dice qué actividades deja pasar
export const FILTROS = [
  { clave: "todas", texto: "Todas", coincide: () => true },
  { clave: "presencial", texto: "Presencial", coincide: (actividad) => actividad.modalidad === "presencial" },
  { clave: "virtual", texto: "Virtual", coincide: (actividad) => actividad.modalidad === "virtual" },
  { clave: "programas", texto: "Programas", coincide: (actividad) => actividad.tipo === "programa" },
];

// Opciones de las listas del formulario de actividades (valor que guarda el backend + texto que se ve)
export const OPCIONES_TIPO = Object.entries(NOMBRE_TIPO).map(([valor, texto]) => ({ valor, texto }));
export const OPCIONES_MODALIDAD = Object.entries(NOMBRE_MODALIDAD).map(([valor, texto]) => ({ valor, texto }));
