// Textos de cada tamaño de negocio (el backend guarda micro, pequena o pyme)
export const NOMBRE_ETAPA = {
  micro: "Micro",
  pequena: "Pequeña",
  pyme: "PyME",
};

// Para escribir dentro de una frase: "Cambio a pequeña"
export const ETAPA_EN_FRASE = {
  micro: "micro",
  pequena: "pequeña",
  pyme: "PyME",
};

// limite = hasta cuántas personas es pequeña (lo define la administradora; 15 por defecto)
export const descripcionEtapa = (etapa, limite) => {
  const textos = {
    micro: "Micro: trabaja sola o con familia, sin turnos.",
    pequena: `Pequeña: trabaja con turnos o empleados, hasta ${limite}.`,
    pyme: `PyME: más de ${limite} personas.`,
  };
  return textos[etapa];
};
