// Gancho (hook): indicadores del programa con sus filtros (CU-25 y CU-26)
import { useEffect, useState } from "react";
import { FILTROS_VACIOS } from "../datos/filtrosReportes.js";
import { obtenerIndicadoresApi } from "../servicios/reporteServicio.js";

function useIndicadores() {
  const [filtros, setFiltros] = useState(FILTROS_VACIOS);
  const [indicadores, setIndicadores] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Cada vez que cambia un filtro se vuelven a pedir los números
  useEffect(() => {
    let vigente = true; // si cambian los filtros antes de que llegue la respuesta, se ignora la vieja

    if (filtros.desde && filtros.hasta && filtros.hasta < filtros.desde) {
      setError("La fecha final no puede ser antes de la inicial");
      return;
    }

    setCargando(true);
    setError("");
    obtenerIndicadoresApi(filtros)
      .then((datos) => vigente && setIndicadores(datos))
      .catch((fallo) => vigente && setError(fallo.message))
      .finally(() => vigente && setCargando(false));

    return () => {
      vigente = false;
    };
  }, [filtros]);

  const cambiarFiltro = (evento) => setFiltros({ ...filtros, [evento.target.name]: evento.target.value });
  const limpiarFiltros = () => setFiltros(FILTROS_VACIOS);
  const hayFiltros = Object.values(filtros).some(Boolean);

  return { filtros, indicadores, cargando, error, hayFiltros, cambiarFiltro, limpiarFiltros };
}

export default useIndicadores;
