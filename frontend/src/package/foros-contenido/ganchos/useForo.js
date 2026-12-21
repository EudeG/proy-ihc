// Gancho (hook): lógica del foro (CU-19 publicar, CU-20 responder, CU-23 moderar)
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  obtenerActividadesParaForoApi,
  obtenerMensajesApi,
  ocultarMensajeApi,
  publicarMensajeApi,
  responderMensajeApi,
} from "../servicios/foroServicio.js";
import { armarTemas } from "../utils/organizarForo.js";

function useForo() {
  const [mensajes, setMensajes] = useState([]);
  const [elegidoId, setElegidoId] = useState(null);
  const [redactando, setRedactando] = useState(false); // true = se está escribiendo una pregunta nueva
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [actividades, setActividades] = useState([]); // para elegir el foro de una capacitación
  const [actividadId, setActividadId] = useState(""); // "" = foro general
  const [enviando, setEnviando] = useState(false);

  const cargar = useCallback(async () => {
    try {
      setMensajes(await obtenerMensajesApi(actividadId));
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  }, [actividadId]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // La lista de actividades se pide una sola vez; las más recientes primero
  useEffect(() => {
    obtenerActividadesParaForoApi()
      .then((lista) => setActividades([...lista].sort((a, b) => new Date(b.fechaInicio) - new Date(a.fechaInicio))))
      .catch(() => {}); // sin la lista igual se puede usar el foro general
  }, []);

  // Cambia entre el foro general y el de una actividad
  const cambiarForo = (evento) => {
    setError("");
    setCargando(true);
    setMensajes([]);
    setElegidoId(null);
    setRedactando(false);
    setActividadId(evento.target.value);
  };

  const temas = useMemo(() => armarTemas(mensajes), [mensajes]);
  // Si no eligió ninguno (o el elegido ya no existe), se muestra el más reciente
  const tema = redactando ? null : temas.find((item) => item.id === elegidoId) || temas[0] || null;

  const elegirTema = (id) => {
    setRedactando(false);
    setElegidoId(id);
  };

  // Ejecuta una acción del foro y vuelve a leer los mensajes. Devuelve true si salió bien.
  const ejecutar = async (accion) => {
    setError("");
    setEnviando(true);
    try {
      await accion();
      await cargar();
      return true;
    } catch (fallo) {
      setError(fallo.message);
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const publicarPregunta = (texto) =>
    ejecutar(async () => {
      const nuevo = await publicarMensajeApi(texto, actividadId);
      setElegidoId(nuevo.id);
      setRedactando(false);
    });

  const responder = (texto) => ejecutar(() => responderMensajeApi(tema.id, texto));
  const ocultar = (mensaje) => ejecutar(() => ocultarMensajeApi(mensaje.id));

  return {
    temas,
    tema,
    actividades,
    actividadId,
    cambiarForo,
    elegirTema,
    redactando,
    empezarPregunta: () => setRedactando(true),
    cancelarPregunta: () => setRedactando(false),
    publicarPregunta,
    responder,
    ocultar,
    enviando,
    error,
    cargando,
  };
}

export default useForo;
