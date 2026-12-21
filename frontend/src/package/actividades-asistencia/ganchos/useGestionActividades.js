// Gancho (hook): lógica de la gestión de actividades (CU-13 crear, editar y eliminar)
import { useCallback, useEffect, useState } from "react";
import { FORMULARIO_VACIO, datosParaEnviar, valoresDe } from "../datos/formularioActividad.js";
import { crearActividadApi, editarActividadApi, eliminarActividadApi, obtenerActividadesApi, obtenerFacilitadoresApi, subirImagenActividadApi } from "../servicios/actividadServicio.js";
import { ordenarParaGestion } from "../utils/estadoActividad.js";

function useGestionActividades() {
  const [actividades, setActividades] = useState([]);
  const [facilitadores, setFacilitadores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [editando, setEditando] = useState(null); // la actividad que se edita; null = una nueva
  const [valores, setValores] = useState(FORMULARIO_VACIO);
  const [enviando, setEnviando] = useState(false);
  const [subiendoImagen, setSubiendoImagen] = useState(false);
  const [mensajeImagen, setMensajeImagen] = useState(null); // { tipo: "exito" | "error", texto }, se muestra junto al campo
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const recargar = useCallback(async () => setActividades(ordenarParaGestion(await obtenerActividadesApi())), []);

  useEffect(() => {
    obtenerFacilitadoresApi()
      .then(setFacilitadores)
      .catch((fallo) => setError(fallo.message));
    recargar()
      .catch((fallo) => setError(fallo.message))
      .finally(() => setCargando(false));
  }, [recargar]);

  const abrir = (actividad = null) => {
    setAviso("");
    setError("");
    setMensajeImagen(null);
    setEditando(actividad);
    setValores(actividad ? valoresDe(actividad) : FORMULARIO_VACIO);
  };

  const cambiarValor = (evento) => setValores({ ...valores, [evento.target.name]: evento.target.value });

  // Sube el afiche apenas se elige; queda guardado en la actividad al presionar "Guardar actividad".
  // Los mensajes salen junto al campo (la alerta de arriba queda fuera de vista cuando el formulario es largo)
  const elegirImagen = async (archivo) => {
    setMensajeImagen(null);
    if (!["image/png", "image/jpeg", "image/webp"].includes(archivo.type)) return setMensajeImagen({ tipo: "error", texto: "Elija una imagen PNG, JPG o WebP" });
    if (archivo.size > 5 * 1024 * 1024) return setMensajeImagen({ tipo: "error", texto: "La imagen pesa más de 5 MB" });

    setSubiendoImagen(true);
    try {
      const { url } = await subirImagenActividadApi(archivo);
      setValores((actuales) => ({ ...actuales, imagen: url }));
      setMensajeImagen({ tipo: "exito", texto: "Imagen subida. Presiona «Guardar actividad» para aplicarla." });
    } catch (fallo) {
      setMensajeImagen({ tipo: "error", texto: fallo.message });
    } finally {
      setSubiendoImagen(false);
    }
  };

  const quitarImagen = () => {
    setValores({ ...valores, imagen: "" });
    setMensajeImagen({ tipo: "exito", texto: "Imagen quitada. Presiona «Guardar actividad» para aplicar el cambio." });
  };

  // Ejecuta una acción, vuelve a leer la lista y deja el formulario vacío. Devuelve true si salió bien.
  const ejecutar = async (accion, textoAviso) => {
    setAviso("");
    setError("");
    setEnviando(true);
    try {
      await accion();
      await recargar();
      setEditando(null);
      setValores(FORMULARIO_VACIO);
      setMensajeImagen(null);
      setAviso(textoAviso);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  };

  const guardar = async (evento) => {
    evento.preventDefault();
    if (valores.fechaFin && new Date(valores.fechaFin) < new Date(valores.fechaInicio)) {
      setAviso("");
      setError("La fecha de fin no puede ser antes del inicio");
      return;
    }
    const datos = datosParaEnviar(valores);
    await ejecutar(() => (editando ? editarActividadApi(editando.id, datos) : crearActividadApi(datos)), editando ? "Cambios guardados." : "Actividad creada.");
  };

  const eliminar = () => ejecutar(() => eliminarActividadApi(editando.id), "Actividad eliminada.");

  return { actividades, facilitadores, cargando, editando, valores, enviando, subiendoImagen, mensajeImagen, aviso, error, abrir, cambiarValor, elegirImagen, quitarImagen, guardar, eliminar };
}

export default useGestionActividades;
