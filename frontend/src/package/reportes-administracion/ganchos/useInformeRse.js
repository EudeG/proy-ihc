// Gancho (hook): descarga del informe de RSE en Excel (CU-27)
import { useState } from "react";
import { guardarArchivo } from "../../../shared/utils/guardarArchivo.js";
import { descargarInformeRseApi } from "../servicios/reporteServicio.js";

function useInformeRse() {
  const [gestion, setGestion] = useState(String(new Date().getFullYear()));
  const [descargando, setDescargando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const descargar = async () => {
    setAviso("");
    setError("");

    if (!/^\d{4}$/.test(gestion)) {
      setError("Escribe la gestión con 4 números, por ejemplo 2026");
      return;
    }

    setDescargando(true);
    try {
      guardarArchivo(await descargarInformeRseApi(gestion), `informe-rse-${gestion}.xlsx`);
      setAviso(`Se descargó el informe de la gestión ${gestion}.`);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setDescargando(false);
    }
  };

  return { gestion, descargando, aviso, error, cambiarGestion: (evento) => setGestion(evento.target.value), descargar };
}

export default useInformeRse;
