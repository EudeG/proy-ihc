// Lista de pantallas: qué dirección del navegador muestra cada página
import { Navigate, Route, Routes } from "react-router-dom";
import RutaProtegida from "./shared/routes/RutaProtegida.jsx";
import PaginaInicioSesion from "./package/acceso-perfil/paginas/PaginaInicioSesion.jsx";
import PaginaRegistro from "./package/acceso-perfil/paginas/PaginaRegistro.jsx";
import PaginaPanel from "./package/acceso-perfil/paginas/PaginaPanel.jsx";

function App() {
  return (
    <Routes>
      <Route path="/iniciar-sesion" element={<PaginaInicioSesion />} />
      <Route path="/registro" element={<PaginaRegistro />} />
      <Route
        path="/panel"
        element={
          <RutaProtegida>
            <PaginaPanel />
          </RutaProtegida>
        }
      />
      {/* Cualquier otra dirección va al panel (y si no hay sesión, pide iniciarla) */}
      <Route path="*" element={<Navigate to="/panel" replace />} />
    </Routes>
  );
}

export default App;
