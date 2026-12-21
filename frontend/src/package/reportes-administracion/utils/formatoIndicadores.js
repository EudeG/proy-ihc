// Pasa los números del backend a lo que se ve en pantalla

// Porcentaje entero de una parte sobre el total. Si no hay total devuelve "—". Ej.: (3, 4) -> "75%"
export const porcentajeTexto = (parte, total) => (total > 0 ? `${Math.round((parte * 100) / total)}%` : "—");

// Ancho de una barra (0 a 100) para mostrar una cantidad frente al total
export const anchoBarra = (cantidad, total) => (total > 0 ? Math.min(100, Math.round((cantidad * 100) / total)) : 0);
