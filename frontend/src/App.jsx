// Lista de pantallas: qué dirección del navegador muestra cada página
import { Navigate, Route, Routes } from "react-router-dom";
import RutaProtegida from "./shared/routes/RutaProtegida.jsx";
import PaginaAsistencia from "./package/actividades-asistencia/paginas/PaginaAsistencia.jsx";
import PaginaActividadesSegunPermiso from "./package/actividades-asistencia/paginas/PaginaActividadesSegunPermiso.jsx";
import PaginaMaterial from "./package/foros-contenido/paginas/PaginaMaterial.jsx";
import PaginaForos from "./package/foros-contenido/paginas/PaginaForos.jsx";
import PaginaGestionGrabaciones from "./package/foros-contenido/paginas/PaginaGestionGrabaciones.jsx";
import PaginaGrabaciones from "./package/foros-contenido/paginas/PaginaGrabaciones.jsx";
import PaginaMetas from "./package/reportes-administracion/paginas/PaginaMetas.jsx";
import PaginaReportes from "./package/reportes-administracion/paginas/PaginaReportes.jsx";
import PaginaUsuarias from "./package/reportes-administracion/paginas/PaginaUsuarias.jsx";
import PaginaRolesPermisos from "./package/reportes-administracion/paginas/PaginaRolesPermisos.jsx";
import PaginaInicioSesion from "./package/acceso-perfil/paginas/PaginaInicioSesion.jsx";
import PaginaMiNegocio from "./package/acceso-perfil/paginas/PaginaMiNegocio.jsx";
import PaginaPerfil from "./package/acceso-perfil/paginas/PaginaPerfil.jsx";
import PaginaPanel from "./package/acceso-perfil/paginas/PaginaPanel.jsx";
import PaginaRecuperar from "./package/acceso-perfil/paginas/PaginaRecuperar.jsx";
import PaginaRegistro from "./package/acceso-perfil/paginas/PaginaRegistro.jsx";

function App() {
  return (
    <Routes>
      {/* Pantallas públicas */}
      <Route path="/iniciar-sesion" element={<PaginaInicioSesion />} />
      <Route path="/registro" element={<PaginaRegistro />} />
      <Route path="/recuperar" element={<PaginaRecuperar />} />

      {/* Pantallas que piden sesión iniciada */}
      <Route element={<RutaProtegida />}>
        <Route path="/panel" element={<PaginaPanel />} />
        <Route path="/actividades" element={<PaginaActividadesSegunPermiso />} />
        <Route path="/asistencia" element={<PaginaAsistencia />} />
        <Route path="/mi-negocio" element={<PaginaMiNegocio />} />
        <Route path="/perfil" element={<PaginaPerfil />} />
        <Route path="/webinars" element={<PaginaGrabaciones />} />
        <Route path="/material" element={<PaginaMaterial />} />
        <Route path="/foros" element={<PaginaForos />} />
        <Route path="/grabaciones" element={<PaginaGestionGrabaciones />} />
        <Route path="/roles" element={<PaginaRolesPermisos />} />
        <Route path="/usuarias" element={<PaginaUsuarias />} />
        <Route path="/reportes" element={<PaginaReportes />} />
        <Route path="/metas" element={<PaginaMetas />} />
      </Route>

      {/* Cualquier otra dirección va al panel (y si no hay sesión, pide iniciarla) */}
      <Route path="*" element={<Navigate to="/panel" replace />} />
    </Routes>
  );
}

export default App;
