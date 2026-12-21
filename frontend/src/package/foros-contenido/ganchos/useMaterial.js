// Gancho (hook): lógica de "Material del curso" (CU-21 subir material, CU-22 verlo y quitarlo)
// El facilitador ve solo sus actividades; quien gestiona actividades ve todas.
import { useCallback, useEffect, useState } from "react";
import { obtenerActividadesApi } from "../../actividades-asistencia/servicios/actividadServicio.js";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import { agregarMaterialApi, obtenerMaterialesApi, quitarMaterialApi } from "../servicios/materialServicio.js";

const FORMULARIO_VACIO = { titulo: "", enlace: "" };

function useMaterial() {
  const { perfil, tienePermiso } = useSesion();
  const [actividades, setActividades] = useState([]);
  const [actividadId, setActividadId] = useState(null);
  const [materiales, setMateriales] = useState([]);
  const [valores, setValores] = useState(FORMULARIO_VACIO);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const veTodas = tienePermiso("actividades.gestionar");
  const miId = perfil.usuario.id;

  useEffect(() => {
    obtenerActividadesApi()
      .then((lista) => {
        const mias = lista
          .filter((actividad) => veTodas || actividad.facilitadorId === miId)
          .sort((a, b) => new Date(b.fechaInicio) - new Date(a.fechaInicio));
        setActividades(mias);
        setActividadId(mias[0]?.id ?? null);
      })
      .catch((fallo) => setError(fallo.message))
      .finally(() => setCargando(false));
  }, [veTodas, miId]);

  // Al cambiar de actividad se trae su material
  useEffect(() => {
    if (actividadId === null) return;
    let vigente = true; // si se cambió de actividad mientras cargaba, se ignora esta respuesta
    obtenerMaterialesApi(actividadId)
      .then((lista) => vigente && setMateriales(lista))
      .catch((fallo) => vigente && setError(fallo.message));
    return () => {
      vigente = false;
    };
  }, [actividadId]);

  const elegirActividad = (id) => {
    setAviso("");
    setError("");
    setActividadId(id);
  };

  const cambiarValor = (evento) => setValores({ ...valores, [evento.target.name]: evento.target.value });

  const recargar = useCallback(async () => setMateriales(await obtenerMaterialesApi(actividadId)), [actividadId]);

  // Ejecuta una acción y vuelve a leer la lista. Devuelve true si salió bien.
  const ejecutar = async (accion, textoAviso) => {
    setAviso("");
    setError("");
    setEnviando(true);
    try {
      await accion();
      await recargar();
      setAviso(textoAviso);
      return true;
    } catch (fallo) {
      setError(fallo.message);
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const agregar = async (evento) => {
    evento.preventDefault();
    const salioBien = await ejecutar(() => agregarMaterialApi({ ...valores, actividadId }), "Material agregado.");
    if (salioBien) setValores(FORMULARIO_VACIO);
  };

  const quitar = (material) => ejecutar(() => quitarMaterialApi(material.id), "Material quitado.");

  return {
    actividades,
    actividadId,
    elegirActividad,
    materiales,
    valores,
    cambiarValor,
    agregar,
    quitar,
    cargando,
    enviando,
    aviso,
    error,
  };
}

export default useMaterial;
