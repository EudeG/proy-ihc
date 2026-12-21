// Gancho (hook): límite de personas de una pequeña empresa; con más es PyME (CU-07)
import { useEffect, useState } from "react";
import { guardarConfiguracionApi, obtenerConfiguracionesApi } from "../servicios/metaServicio.js";
import { enteroPositivo } from "../utils/numeroEntero.js";

const CLAVE = "limite_pequena";

function useLimitesEtapas() {
  const [limite, setLimite] = useState(""); // lo que se escribe en el campo
  const [guardado, setGuardado] = useState(""); // el límite que está vigente
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    obtenerConfiguracionesApi()
      .then((lista) => {
        const valor = String(lista.find((c) => c.clave === CLAVE)?.valor ?? "");
        setLimite(valor);
        setGuardado(valor);
      })
      .catch((fallo) => setError(fallo.message))
      .finally(() => setCargando(false));
  }, []);

  const guardar = async (evento) => {
    evento.preventDefault();
    setAviso("");
    setError("");

    const numero = enteroPositivo(limite);
    if (!numero) return setError("El límite debe ser un número entero mayor a 0");

    setEnviando(true);
    try {
      await guardarConfiguracionApi(CLAVE, numero);
      setGuardado(String(numero));
      setAviso("Límite guardado. Se aplica a los negocios que se registren o editen desde ahora.");
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  };

  return { limite, guardado, cargando, enviando, aviso, error, cambiarLimite: (evento) => setLimite(evento.target.value), guardar };
}

export default useLimitesEtapas;
