// Quita tildes y mayúsculas para comparar textos: "Gestión" y "gestion" quedan iguales
export const normalizarTexto = (texto) => (texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
