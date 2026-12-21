// Misma regla que usa el backend al guardar, para mostrar la etapa mientras la persona escribe.
// micro = sola o con familia, sin turnos | pequeña = turnos o empleados, hasta el límite | pyme = más del límite
export const calcularEtapa = (empleados, tieneTurnos, limitePequena) => {
  if (empleados > limitePequena) return "pyme";
  if (empleados > 0 || tieneTurnos) return "pequena";
  return "micro";
};
