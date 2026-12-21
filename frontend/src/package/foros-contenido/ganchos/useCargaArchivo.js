// Gancho (hook): subir el Excel o CSV de grabaciones (CU-24 cargar grabaciones por lote)
import { useState } from "react";
import { subirArchivoVideosApi } from "../servicios/videoServicio.js";

// alTerminar se ejecuta al subir el archivo, para que la lista se actualice
function useCargaArchivo(alTerminar) {
  const [archivo, setArchivo] = useState(null);
  const [clave, setClave] = useState(0); // al cambiar, el selector de archivo se vacía
  const [subiendo, setSubiendo] = useState(false);
  const [resultado, setResultado] = useState(null); // lo que respondió el backend: cargadas, yaEstaban y omitidas
  const [error, setError] = useState("");

  const elegirArchivo = (evento) => {
    setArchivo(evento.target.files[0] || null);
    setResultado(null);
    setError("");
  };

  const subir = async () => {
    setError("");
    setResultado(null);
    setSubiendo(true);
    try {
      setResultado(await subirArchivoVideosApi(archivo));
      setArchivo(null);
      setClave((numero) => numero + 1);
      await alTerminar();
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setSubiendo(false);
    }
  };

  return { archivo, clave, elegirArchivo, subir, subiendo, resultado, error };
}

export default useCargaArchivo;
