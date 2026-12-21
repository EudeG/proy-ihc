// Gancho (hook): lógica de la pantalla "Grabaciones" de quien las gestiona (CU-24 agregar, editar y eliminar)
import { useState } from "react";
import { FORMULARIO_VACIO, valoresDe } from "../datos/formularioGrabacion.js";
import { crearVideoApi, editarVideoApi, eliminarVideoApi } from "../servicios/videoServicio.js";
import useCargaArchivo from "./useCargaArchivo.js";
import useGrabaciones from "./useGrabaciones.js";

function useGestionGrabaciones() {
  const grabaciones = useGrabaciones();
  const carga = useCargaArchivo(grabaciones.recargar);
  const [panel, setPanel] = useState(null); // lo que está abierto arriba de la lista: null, "formulario" o "archivo"
  const [editando, setEditando] = useState(null); // la grabación que se edita; null = una nueva
  const [valores, setValores] = useState(FORMULARIO_VACIO);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const abrir = (nombrePanel, grabacion = null) => {
    setAviso("");
    setError("");
    setEditando(grabacion);
    setValores(grabacion ? valoresDe(grabacion) : FORMULARIO_VACIO);
    setPanel(nombrePanel);
  };

  const cambiarValor = (evento) => setValores({ ...valores, [evento.target.name]: evento.target.value });

  // Ejecuta una acción, vuelve a leer la lista y muestra el aviso. Devuelve true si salió bien.
  const ejecutar = async (accion, textoAviso) => {
    setAviso("");
    setError("");
    setEnviando(true);
    try {
      await accion();
      await grabaciones.recargar();
      setAviso(textoAviso);
      return true;
    } catch (fallo) {
      setError(fallo.message);
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const guardar = async (evento) => {
    evento.preventDefault();
    const accion = () => (editando ? editarVideoApi(editando.id, valores) : crearVideoApi(valores));
    const salioBien = await ejecutar(accion, editando ? "Cambios guardados." : "Grabación agregada.");
    if (salioBien) setPanel(null);
  };

  const eliminar = (video) => ejecutar(() => eliminarVideoApi(video.id), "Grabación eliminada.");

  return {
    grabaciones,
    carga,
    panel,
    editando,
    valores,
    cambiarValor,
    abrirNueva: () => abrir("formulario"),
    abrirEdicion: (video) => abrir("formulario", video),
    abrirArchivo: () => abrir("archivo"),
    cerrarPanel: () => setPanel(null),
    guardar,
    eliminar,
    enviando,
    aviso,
    error,
  };
}

export default useGestionGrabaciones;
