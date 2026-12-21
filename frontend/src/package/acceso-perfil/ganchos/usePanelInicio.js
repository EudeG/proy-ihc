// Gancho (hook): junta los datos del panel de inicio y calcula los indicadores
import { useEffect, useState } from "react";
import { obtenerMisNegociosApi } from "../servicios/negocioServicio.js";
import { obtenerActividades, obtenerMisInscripciones } from "../servicios/panelServicio.js";

const CANTIDAD_PROXIMAS = 3;

function usePanelInicio(activo) {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!activo) return;

    Promise.all([obtenerMisInscripciones(), obtenerMisNegociosApi(), obtenerActividades()])
      .then(([inscripciones, negocios, actividades]) => {
        const ahora = new Date();
        setDatos({
          inscritas: inscripciones.length,
          certificados: inscripciones.filter((inscripcion) => inscripcion.culmino).length,
          negocio: negocios[0] || null,
          // actividades que todavía no empiezan (el backend las manda de la más próxima a la más lejana)
          proximas: actividades
            .filter((actividad) => new Date(actividad.fechaInicio) >= ahora)
            .slice(0, CANTIDAD_PROXIMAS),
        });
      })
      .catch((fallo) => setError(fallo.message));
  }, [activo]);

  return { datos, error };
}

export default usePanelInicio;
