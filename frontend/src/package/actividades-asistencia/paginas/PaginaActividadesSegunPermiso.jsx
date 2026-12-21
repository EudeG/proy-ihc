// La opción "Actividades" del menú: quien gestiona actividades ve la gestión; las demás personas ven el catálogo
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import PaginaActividades from "./PaginaActividades.jsx";
import PaginaGestionActividades from "./PaginaGestionActividades.jsx";

function PaginaActividadesSegunPermiso() {
  const { tienePermiso } = useSesion();

  return tienePermiso("actividades.gestionar") ? <PaginaGestionActividades /> : <PaginaActividades />;
}

export default PaginaActividadesSegunPermiso;
