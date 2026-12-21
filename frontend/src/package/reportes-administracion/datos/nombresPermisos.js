// Nombres que se muestran en la pantalla de roles y permisos.
// El orden de PERMISOS es el orden en que se ven las filas; lo que no esté aquí sale al final con su descripción.
export const NOMBRE_PERMISO = {
  "actividades.gestionar": "Gestionar actividades",
  "asistencia.registrar": "Registrar asistencia",
  "foro.responder": "Responder en foros",
  "foro.moderar": "Moderar foros",
  "videos.gestionar": "Gestionar videos",
  "contenido.subir": "Subir material",
  "reportes.ver": "Ver reportes",
  "reportes.exportar": "Descargar informe RSE",
  "metas.gestionar": "Gestionar metas y etapas",
  "permisos.gestionar": "Gestionar permisos",
};

// Orden en que se ven los roles (el del Figma)
export const ORDEN_ROLES = ["emprendedora", "facilitador", "moderadora", "administradora", "analista"];

// Este permiso no se le puede quitar a la administradora (si no, nadie podría volver a cambiar permisos)
export const PERMISO_FIJO = { rol: "administradora", clave: "permisos.gestionar" };
