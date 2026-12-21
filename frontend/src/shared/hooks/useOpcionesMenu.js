// Gancho (hook): devuelve solo las opciones del menú que la persona puede ver
import { OPCIONES_MENU } from "../data/opcionesMenu.js";
import { useSesion } from "../sesion/SesionContexto.jsx";

function useOpcionesMenu() {
  const { tienePermiso, tieneRol } = useSesion();

  return OPCIONES_MENU.filter((opcion) => {
    if (opcion.permiso) return tienePermiso(opcion.permiso);
    if (opcion.rol) return tieneRol(opcion.rol);
    return true;
  });
}

export default useOpcionesMenu;
