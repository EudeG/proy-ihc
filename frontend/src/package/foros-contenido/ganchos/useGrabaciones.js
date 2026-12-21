// Gancho (hook): lista de grabaciones con buscador y categorías (CU-18 ver grabaciones y contar vistas).
// Lo usan "Webinars grabados" (emprendedoras) y "Grabaciones" (quienes las gestionan).
import { useCallback, useEffect, useState } from "react";
import { normalizarTexto } from "../../../shared/utils/normalizarTexto.js";
import { obtenerVideosApi, registrarVistaApi } from "../servicios/videoServicio.js";
import { idYoutube } from "../utils/idYoutube.js";

function useGrabaciones() {
  const [videos, setVideos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [viendo, setViendo] = useState(null); // el video que se está reproduciendo dentro de la plataforma

  const recargar = useCallback(async () => {
    try {
      setVideos(await obtenerVideosApi());
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    recargar();
  }, [recargar]);

  // Una opción por cada categoría que tengan las grabaciones, más "Todas"
  const nombresCategorias = [...new Set(videos.map((video) => video.categoria).filter(Boolean))];
  const categorias = [{ clave: "todas", texto: "Todas" }, ...nombresCategorias.map((nombre) => ({ clave: nombre, texto: nombre }))];

  // Si la categoría elegida ya no existe (por ejemplo, se eliminó su última grabación), se muestran todas
  const categoriaActiva = categoria === "todas" || nombresCategorias.includes(categoria) ? categoria : "todas";

  const texto = normalizarTexto(busqueda);
  const lista = videos
    .filter((video) => categoriaActiva === "todas" || video.categoria === categoriaActiva)
    .filter((video) => [video.titulo, video.disertante, video.descripcion].some((campo) => normalizarTexto(campo).includes(texto)));

  // Se avisa al backend para que cuente la vista; si falla no se molesta a la persona
  const registrarVista = (video) => registrarVistaApi(video.id).catch(() => {});

  const cerrar = useCallback(() => setViendo(null), []);

  // Los videos de YouTube se ven dentro de la plataforma; cualquier otro enlace web se abre en otra pestaña
  const abrir = (video) => {
    registrarVista(video);
    if (idYoutube(video.enlace)) setViendo(video);
    else if (/^https?:\/\//i.test(video.enlace)) window.open(video.enlace, "_blank", "noopener,noreferrer");
  };

  return {
    lista,
    viendo,
    abrir,
    cerrar,
    nombresCategorias,
    categorias,
    categoria: categoriaActiva,
    cambiarCategoria: setCategoria,
    busqueda,
    cambiarBusqueda: setBusqueda,
    registrarVista,
    recargar,
    error,
    cargando,
  };
}

export default useGrabaciones;
