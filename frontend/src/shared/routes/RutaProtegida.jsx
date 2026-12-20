// Solo deja pasar a quien tiene la sesión iniciada; si no, la manda a iniciar sesión
import { Navigate } from "react-router-dom";
import { useSesion } from "../sesion/SesionContexto.jsx";

function RutaProtegida({ children }) {
  const { perfil, cargando } = useSesion();

  if (cargando) return <p className="cargando">Cargando...</p>;
  if (!perfil) return <Navigate to="/iniciar-sesion" replace />;
  return children;
}

export default RutaProtegida;
