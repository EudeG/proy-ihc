// Convierte lo escrito en un número entero mayor a 0; si no lo es, devuelve null. Ej.: "15" -> 15, "1.5" -> null
export const enteroPositivo = (texto) => {
  const numero = Number(texto);
  return Number.isInteger(numero) && numero > 0 ? numero : null;
};
