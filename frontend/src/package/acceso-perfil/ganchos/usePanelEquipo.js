// Gancho (hook): datos del inicio para el equipo de Red Mujer (administradora, facilitador, moderadora, analista)
import { useEffect, useState } from "react";
import { obtenerActividades, obtenerIndicadores } from "../servicios/panelServicio.js";

const CANTIDAD_PROXIMAS = 4;

function usePanelEquipo(activo, verReportes) {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!activo) return;

    // Los indicadores solo se piden si la persona puede ver reportes
    Promise.all([obtenerActividades(), verReportes ? obtenerIndicadores() : Promise.resolve(null)])
      .then(([actividades, indicadores]) => {
        const ahora = new Date();
        setDatos({
          indicadores,
          proximas: actividades
            .filter((actividad) => new Date(actividad.fechaInicio) >= ahora)
            .slice(0, CANTIDAD_PROXIMAS),
        });
      })
      .catch((fallo) => setError(fallo.message));
  }, [activo, verReportes]);

  return { datos, error };
}

export default usePanelEquipo;
