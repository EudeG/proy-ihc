// Gancho (hook): meta anual de emprendedoras atendidas (CU-31)
import { useEffect, useState } from "react";
import { guardarMetaApi, obtenerMetaApi } from "../servicios/metaServicio.js";
import { enteroPositivo } from "../utils/numeroEntero.js";

function useMetaAnual() {
  const [anio, setAnio] = useState(String(new Date().getFullYear()));
  const [meta, setMeta] = useState(null); // { anio, meta, atendidas, porcentaje } tal como lo manda el backend
  const [cantidad, setCantidad] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  // Cada vez que cambia el año se vuelve a pedir su meta
  useEffect(() => {
    if (!/^\d{4}$/.test(anio)) return;
    let vigente = true;

    obtenerMetaApi(anio)
      .then((datos) => {
        if (!vigente) return;
        setMeta(datos);
        setCantidad(datos.meta === null ? "" : String(datos.meta));
        setError("");
      })
      .catch((fallo) => vigente && setError(fallo.message));

    return () => {
      vigente = false;
    };
  }, [anio]);

  const guardar = async (evento) => {
    evento.preventDefault();
    setAviso("");
    setError("");

    const numero = enteroPositivo(cantidad);
    if (!/^\d{4}$/.test(anio)) return setError("Escribe el año con 4 números, por ejemplo 2026");
    if (!numero) return setError("La meta debe ser un número entero mayor a 0");

    setEnviando(true);
    try {
      await guardarMetaApi(anio, numero);
      setMeta(await obtenerMetaApi(anio));
      setAviso(`Meta de ${anio} guardada.`);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  };

  const cambiarAnio = (evento) => {
    setAviso("");
    setAnio(evento.target.value);
  };

  return { anio, meta, cantidad, enviando, aviso, error, cambiarAnio, cambiarCantidad: (evento) => setCantidad(evento.target.value), guardar };
}

export default useMetaAnual;
