// Página de inicio de sesión: junta el diseño de pantalla, el formulario y la lógica
import { Navigate, useLocation } from "react-router-dom";
import PantallaDividida from "../../../shared/components/PantallaDividida.jsx";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import FormularioInicioSesion from "../componentes/FormularioInicioSesion.jsx";
import useInicioSesion from "../ganchos/useInicioSesion.js";

function PaginaInicioSesion() {
  const { perfil } = useSesion();
  const formulario = useInicioSesion();
  const { state } = useLocation(); // trae el aviso "Cuenta creada" que manda el registro

  // Si ya hay sesión iniciada, pasa directo al panel
  if (perfil) return <Navigate to="/panel" replace />;

  return (
    <PantallaDividida
      titulo="Red Mujer"
      texto="Seguimiento de emprendedoras: capacitaciones, negocios y crecimiento en un solo lugar."
      pie="Programa del Banco Económico S.A."
    >
      <FormularioInicioSesion {...formulario} aviso={state?.mensaje} />
    </PantallaDividida>
  );
}

export default PaginaInicioSesion;
