// Filtros de los indicadores y los datos que se usan para escribirlos
export const FILTROS_VACIOS = { desde: "", hasta: "", departamento: "", etapa: "" };

export const OPCIONES_ETAPA = [
  { valor: "micro", texto: "Micro" },
  { valor: "pequena", texto: "Pequeña" },
  { valor: "pyme", texto: "PyME" },
];

// Algunas de las 15 columnas del informe que pide el banco (las demás se ven en el Excel)
export const COLUMNAS_RSE_VISIBLES = ["Apellido(s)", "Nº Cédula de Identidad", "Celular (WhatsApp)", "Rubro de la empresa", "Cursos de la gestión"];
export const COLUMNAS_RSE_TOTAL = 15;
