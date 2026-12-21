// Opciones del menú lateral y quién las ve:
//  - permiso: clave del permiso que hace falta (ej. "asistencia.registrar")
//  - rol: solo para ese rol
//  - sin ninguno de los dos: la ven todas las personas con sesión
export const OPCIONES_MENU = [
  { texto: "Inicio", ruta: "/panel" },
  { texto: "Actividades", ruta: "/actividades" },
  { texto: "Mi negocio", ruta: "/mi-negocio", rol: "emprendedora" },
  { texto: "Mi perfil", ruta: "/perfil" },
  { texto: "Webinars grabados", ruta: "/webinars", rol: "emprendedora" },
  { texto: "Asistencia", ruta: "/asistencia", permiso: "asistencia.registrar" },
  { texto: "Grabaciones", ruta: "/grabaciones", permiso: "videos.gestionar" },
  { texto: "Material del curso", ruta: "/material", permiso: "contenido.subir" },
  { texto: "Foros", ruta: "/foros" },
  { texto: "Usuarias", ruta: "/usuarias", permiso: "permisos.gestionar" },
  { texto: "Roles y permisos", ruta: "/roles", permiso: "permisos.gestionar" },
  { texto: "Reportes", ruta: "/reportes", permiso: "reportes.ver" },
  { texto: "Metas y etapas", ruta: "/metas", permiso: "metas.gestionar" },
];
