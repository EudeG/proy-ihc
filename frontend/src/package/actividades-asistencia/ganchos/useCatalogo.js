// Gancho (hook): lógica del catálogo de actividades (CU-09 ver, CU-10 inscribirse, cancelar inscripción)
import { useCallback, useEffect, useState } from "react";
import { FILTROS } from "../datos/tiposActividad.js";
import {
  cancelarInscripcionApi,
  inscribirseApi,
  obtenerActividadesApi,
  obtenerMisInscripcionesApi,
} from "../servicios/actividadServicio.js";

function useCatalogo() {
  const [actividades, setActividades] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [filtro, setFiltro] = useState("todas");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(null); // id de la actividad que se está inscribiendo o cancelando

  const cargar = useCallback(async () => {
    try {
      const [lista, mias] = await Promise.all([obtenerActividadesApi(), obtenerMisInscripcionesApi()]);
      setActividades(lista);
      setInscripciones(mias);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // Si ya estaba inscrita cancela la inscripción; si no, la inscribe
  const cambiarInscripcion = async (actividad) => {
    const inscripcion = inscripciones.find((item) => item.actividadId === actividad.id);
    setError("");
    setProcesando(actividad.id);
    try {
      if (inscripcion) await cancelarInscripcionApi(inscripcion.id);
      else await inscribirseApi(actividad.id);
      setInscripciones(await obtenerMisInscripcionesApi());
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setProcesando(null);
    }
  };

  // Solo actividades que todavía no terminaron, según el filtro elegido
  const ahora = new Date();
  const coincide = FILTROS.find((item) => item.clave === filtro).coincide;
  const lista = actividades.filter((actividad) => new Date(actividad.fechaFin || actividad.fechaInicio) >= ahora).filter(coincide);
  const inscritas = new Set(inscripciones.map((item) => item.actividadId));

  return { lista, inscritas, filtro, cambiarFiltro: setFiltro, procesando, cambiarInscripcion, error, cargando };
}

export default useCatalogo;
