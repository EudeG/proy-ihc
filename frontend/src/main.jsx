// Punto de partida del front: carga la fuente, los estilos y arranca la aplicación
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./style/variables.css";
import "./style/base.css";
import App from "./App.jsx";
import { SesionProveedor } from "./shared/sesion/SesionContexto.jsx";

createRoot(document.getElementById("raiz")).render(
  <StrictMode>
    <BrowserRouter>
      <SesionProveedor>
        <App />
      </SesionProveedor>
    </BrowserRouter>
  </StrictMode>,
);
