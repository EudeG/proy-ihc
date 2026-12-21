// Sesión: guarda quién inició sesión y deja que cualquier pantalla lo consulte.
// Contexto (context) = datos compartidos con todas las pantallas sin pasarlos uno a uno.
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getApi } from "../api/clienteApi.js";
import { borrarToken, guardarToken, leerToken } from "./almacenToken.js";

const SesionContexto = createContext(null);

export function SesionProveedor({ children }) {
  // perfil = { usuario, roles, permisos } (lo que devuelve GET /api/acceso/perfil)
  const [perfil, setPerfil] = useState(null);
  const [cargando, setCargando] = useState(Boolean(leerToken()));

  // Pide el perfil al backend. Devuelve true si se pudo cargar.
  const cargarPerfil = useCallback(async () => {
    try {
      setPerfil(await getApi("/acceso/perfil"));
      return true;
    } catch {
      borrarToken(); // el token venció o no sirve
      setPerfil(null);
      return false;
    } finally {
      setCargando(false);
    }
  }, []);

  // Al abrir la página, si había una sesión guardada, la recupera
  useEffect(() => {
    if (leerToken()) cargarPerfil();
  }, [cargarPerfil]);

  const iniciarSesion = (token) => {
    guardarToken(token);
    return cargarPerfil();
  };

  // Cerrar sesión (CU-04) se hace aquí: solo se borra el token del navegador
  const cerrarSesion = () => {
    borrarToken();
    setPerfil(null);
  };

  // El perfil trae los roles y permisos de la persona; estas dos preguntas los consultan
  const tienePermiso = (clave) => Boolean(perfil?.permisos?.includes(clave));
  const tieneRol = (nombre) => Boolean(perfil?.roles?.includes(nombre));

  return (
    <SesionContexto.Provider value={{ perfil, cargando, iniciarSesion, cerrarSesion, recargarPerfil: cargarPerfil, tienePermiso, tieneRol }}>
      {children}
    </SesionContexto.Provider>
  );
}

export const useSesion = () => useContext(SesionContexto);
