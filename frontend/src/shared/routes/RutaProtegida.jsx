// Solo deja pasar a quien tiene la sesión iniciada; si no, la manda a iniciar sesión.
// Se usa como "ruta padre": todas las pantallas que van dentro quedan protegidas (ver App.jsx).
import { Navigate, Outlet } from "react-router-dom";
import { useSesion } from "../sesion/SesionContexto.jsx";

function RutaProtegida() {
  const { perfil, cargando } = useSesion();

  if (cargando) return <p className="cargando">Cargando...</p>;
  if (!perfil) return <Navigate to="/iniciar-sesion" replace />;
  return <Outlet />;
}

export default RutaProtegida;
