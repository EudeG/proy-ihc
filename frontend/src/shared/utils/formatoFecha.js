// Muestra una fecha como la lee una persona. Ej.: "lunes, 21 de diciembre, 19:00"
export const formatoFecha = (fecha) =>
  new Date(fecha).toLocaleString("es-BO", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

// Solo mes y año. Ej.: "nov 2026"
export const formatoMes = (fecha) => {
  const f = new Date(fecha);
  return `${f.toLocaleString("es-BO", { month: "short" }).replace(".", "")} ${f.getFullYear()}`;
};

// Día contado en días calendario. Ej.: "hoy", "ayer", "hace 3 días", y pasada una semana "12 dic"
export const formatoDiaRelativo = (fecha) => {
  const inicioDelDia = (f) => new Date(f.getFullYear(), f.getMonth(), f.getDate());
  const dias = Math.round((inicioDelDia(new Date()) - inicioDelDia(new Date(fecha))) / 86400000);

  if (dias <= 0) return "hoy";
  if (dias === 1) return "ayer";
  if (dias < 7) return `hace ${dias} días`;
  return new Date(fecha).toLocaleString("es-BO", { day: "numeric", month: "short" }).replace(".", "");
};

// Fecha sola, sin hora (como la guarda la base: "2020-06-18"). Ej.: "18 jun 2020"
export const formatoFechaCorta = (fecha) => {
  const [anio, mes, dia] = fecha.slice(0, 10).split("-").map(Number);
  return new Date(anio, mes - 1, dia).toLocaleString("es-BO", { day: "numeric", month: "short", year: "numeric" }).replace(/\./g, "");
};

// Día corto con la inicial en mayúscula. Ej.: "Lun 21 dic"
export const formatoDiaCorto = (fecha) => {
  const texto = new Date(fecha).toLocaleString("es-BO", { weekday: "short", day: "numeric", month: "short" }).replace(/[.,]/g, "");
  return texto.charAt(0).toUpperCase() + texto.slice(1);
};

// Fecha y hora como la pide un campo de formulario (hora local). Ej.: "2026-12-21T19:00"
export const fechaParaCampo = (fecha) => {
  const f = new Date(fecha);
  const dos = (n) => String(n).padStart(2, "0");
  return `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}T${dos(f.getHours())}:${dos(f.getMinutes())}`;
};

// Solo día y mes. Ej.: "15 dic"
export const formatoDiaMes = (fecha) => new Date(fecha).toLocaleString("es-BO", { day: "numeric", month: "short" }).replace(".", "");
