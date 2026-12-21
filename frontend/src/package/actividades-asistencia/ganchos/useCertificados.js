// Gancho (hook): lista de Unifranz (CU-15 marcar culminados) y lista para Certifier (CU-16 descargar)
import { useState } from "react";
import { guardarArchivo } from "../../../shared/utils/guardarArchivo.js";
import { descargarListaCertifierApi, marcarCulminadosApi } from "../servicios/asistenciaServicio.js";
import { leerListaCulminados } from "../utils/leerListaCulminados.js";

const MUESTRA = 5; // cuántas personas no encontradas se nombran en el aviso

// Texto con las personas que no están inscritas, para que las revise la moderadora
const nombrarNoEncontradas = (personas) => {
  const nombres = personas.slice(0, MUESTRA).map((persona) => persona.ci || persona.correo);
  const resto = personas.length - MUESTRA;
  return nombres.join(", ") + (resto > 0 ? ` y ${resto} más` : "");
};

function useCertificados({ actividad, recargar, avisar, fallar }) {
  const [procesando, setProcesando] = useState(false);

  // Sube el CSV que entrega Unifranz y marca a quienes culminaron
  const subirLista = async (archivo) => {
    avisar("");
    fallar("");
    if (/\.xlsx?$/i.test(archivo.name)) {
      fallar("Guarda el Excel como CSV (Archivo > Guardar como > CSV) y vuelve a subirlo.");
      return;
    }

    setProcesando(true);
    try {
      const personas = leerListaCulminados(await archivo.text());
      if (personas.length === 0) throw new Error("No se encontraron cédulas ni correos en el archivo");

      const resultado = await marcarCulminadosApi(actividad.id, personas);
      await recargar();
      const faltan = resultado.noEncontradas;
      avisar(
        `Se marcaron ${resultado.actualizadas} ${resultado.actualizadas === 1 ? "persona" : "personas"} como culminadas.` +
          (faltan.length > 0 ? ` No están inscritas en esta actividad: ${nombrarNoEncontradas(faltan)}.` : ""),
      );
    } catch (fallo) {
      fallar(fallo.message);
    } finally {
      setProcesando(false);
    }
  };

  // Descarga el CSV con nombre, correo y curso de quienes cumplieron, para cargarlo en Certifier
  const descargarParaCertifier = async () => {
    avisar("");
    fallar("");
    setProcesando(true);
    try {
      guardarArchivo(await descargarListaCertifierApi(actividad.id), `certifier-${actividad.titulo}.csv`);
    } catch (fallo) {
      fallar(fallo.message);
    } finally {
      setProcesando(false);
    }
  };

  return { subirLista, descargarParaCertifier, procesando };
}

export default useCertificados;
