// Gancho (hook): lógica de la pantalla de roles y permisos (CU-29 ver y cambiar los permisos de un rol)
import { useEffect, useState } from "react";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import { NOMBRE_PERMISO, ORDEN_ROLES } from "../datos/nombresPermisos.js";
import { guardarPermisosRolApi, obtenerPermisosApi, obtenerRolesApi } from "../servicios/rolServicio.js";

// Lo que no está en la lista va al final
const posicion = (lista, valor) => (lista.includes(valor) ? lista.indexOf(valor) : lista.length);

function useRolesPermisos() {
  const { recargarPerfil } = useSesion();
  const [roles, setRoles] = useState([]);
  const [permisos, setPermisos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null); // id del rol que se está viendo
  const [borradores, setBorradores] = useState({}); // cambios sin guardar: { idDelRol: [claves de permisos] }
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  const cargarRoles = async () => {
    const lista = await obtenerRolesApi();
    lista.sort((a, b) => posicion(ORDEN_ROLES, a.nombre) - posicion(ORDEN_ROLES, b.nombre));
    setRoles(lista);
    return lista;
  };

  useEffect(() => {
    const clavesOrdenadas = Object.keys(NOMBRE_PERMISO);
    Promise.all([cargarRoles(), obtenerPermisosApi()])
      .then(([lista, todos]) => {
        setPermisos([...todos].sort((a, b) => posicion(clavesOrdenadas, a.clave) - posicion(clavesOrdenadas, b.clave)));
        setSeleccionado(lista[0]?.id ?? null);
      })
      .catch((fallo) => setError(fallo.message))
      .finally(() => setCargando(false));
  }, []);

  const rol = roles.find((r) => r.id === seleccionado) || null;

  // Permisos que tiene el rol ahora en pantalla: el borrador si hay cambios, si no lo guardado
  const permisosDe = (unRol) => borradores[unRol.id] || unRol.permisos;
  const tieneCambios = (unRol) => Boolean(borradores[unRol.id]);
  const hayCambios = roles.some(tieneCambios);

  const cambiarPermiso = (clave, activado) => {
    setAviso("");
    const actuales = permisosDe(rol);
    const nuevos = activado ? [...actuales, clave] : actuales.filter((c) => c !== clave);
    const mismos = nuevos.length === rol.permisos.length && nuevos.every((c) => rol.permisos.includes(c));
    const resto = { ...borradores };
    delete resto[rol.id];
    // Si queda igual que lo guardado, ya no es un cambio
    setBorradores(mismos ? resto : { ...resto, [rol.id]: nuevos });
  };

  // Guarda cada rol que tenga cambios, uno por uno
  const guardar = async () => {
    setAviso("");
    setError("");
    setEnviando(true);
    try {
      for (const unRol of roles.filter(tieneCambios)) {
        await guardarPermisosRolApi(unRol.id, borradores[unRol.id]);
        setBorradores((antes) => {
          const resto = { ...antes };
          delete resto[unRol.id];
          return resto;
        });
      }
      setAviso("Permisos guardados. Ya se aplican a quienes tienen ese rol.");
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      await cargarRoles().catch(() => {});
      await recargarPerfil(); // por si cambió los permisos de su propio rol
      setEnviando(false);
    }
  };

  return { roles, permisos, rol, cargando, enviando, aviso, error, hayCambios, permisosDe, tieneCambios, seleccionar: setSeleccionado, cambiarPermiso, guardar };
}

export default useRolesPermisos;
