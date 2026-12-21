// Letras del avatar: primera letra del nombre y del apellido. Ej.: "Rosa", "Prueba" -> "RP"
export const iniciales = (nombres, apellidos) => ((nombres?.[0] || "") + (apellidos?.[0] || "")).toUpperCase();
