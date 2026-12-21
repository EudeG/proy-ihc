// Gancho (hook): lógica del registro de asistencia (CU-14 marcar quién firmó la lista)
import { useCallback, useEffect, useState } from "react";
import { guardarAsistenciaApi, obtenerInscritasApi } from "../servicios/asistenciaServicio.js";
import { obtenerActividadesApi } from "../servicios/actividadServicio.js";
import { cumpleCertificado } from "../utils/certificado.js";

// La actividad que se muestra al abrir: la última que ya empezó; si ninguna empezó, la primera
const elegirInicial = (lista) => {
  const ahora = new Date();
  return lista.find((actividad) => new Date(actividad.fechaInicio) <= ahora) || lista[0];
};

function useAsistencia() {
  const [actividades, setActividades] = useState([]);
  const [actividadId, setActividadId] = useState(null);
  const [inscritas, setInscritas] = useState([]);
  const [marcas, setMarcas] = useState({}); // id de inscripción -> firmó (true o false)
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  // Las actividades, de la más reciente a la más antigua
  useEffect(() => {
    obtenerActividadesApi()
      .then((lista) => {
        const ordenadas = [...lista].sort((a, b) => new Date(b.fechaInicio) - new Date(a.fechaInicio));
        setActividades(ordenadas);
        setActividadId(elegirInicial(ordenadas)?.id ?? null);
      })
      .catch((fallo) => setError(fallo.message))
      .finally(() => setCargando(false));
  }, []);

  // Guarda la lista y deja las casillas como están en la base
  const mostrarLista = useCallback((lista) => {
    setInscritas(lista);
    setMarcas(Object.fromEntries(lista.map((inscripcion) => [inscripcion.id, Boolean(inscripcion.asistio)])));
  }, []);

  const cargarInscritas = useCallback(async (id) => mostrarLista(await obtenerInscritasApi(id)), [mostrarLista]);

  // Al cambiar de actividad se trae su lista de inscritas
  useEffect(() => {
    if (actividadId === null) return;
    let vigente = true; // si se cambió de actividad mientras cargaba, se ignora esta respuesta
    setError("");
    setAviso("");
    obtenerInscritasApi(actividadId)
      .then((lista) => vigente && mostrarLista(lista))
      .catch((fallo) => vigente && setError(fallo.message));
    return () => {
      vigente = false;
    };
  }, [actividadId, mostrarLista]);

  const actividad = actividades.find((item) => item.id === actividadId) || null;
  const cambios = inscritas.filter((inscripcion) => marcas[inscripcion.id] !== Boolean(inscripcion.asistio));
  const cumplen = actividad ? inscritas.filter((inscripcion) => cumpleCertificado(actividad, inscripcion)).length : 0;

  const cambiarMarca = (inscripcionId) => setMarcas((actuales) => ({ ...actuales, [inscripcionId]: !actuales[inscripcionId] }));

  // Guarda solo las marcas que cambiaron
  const guardar = async () => {
    setError("");
    setAviso("");
    setGuardando(true);
    try {
      await Promise.all(cambios.map((inscripcion) => guardarAsistenciaApi(inscripcion.id, marcas[inscripcion.id])));
      await cargarInscritas(actividadId);
      setAviso("Asistencia guardada. Quienes firmaron ya están listas para el certificado.");
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setGuardando(false);
    }
  };

  return {
    actividades,
    actividad,
    elegirActividad: setActividadId,
    inscritas,
    marcas,
    cambiarMarca,
    cambios: cambios.length,
    cumplen,
    guardar,
    guardando,
    recargar: () => cargarInscritas(actividadId),
    aviso,
    error,
    avisar: setAviso,
    fallar: setError,
    cargando,
  };
}

export default useAsistencia;
