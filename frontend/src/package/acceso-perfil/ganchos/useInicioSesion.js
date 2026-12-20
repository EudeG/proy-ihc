// Gancho (hook) = guarda la lógica de la pantalla para que el componente solo muestre.
// Este maneja lo que se escribe, el envío y los errores del inicio de sesión.
import { useState } from "react";
import { useSesion } from "../../../shared/sesion/SesionContexto.jsx";
import { iniciarSesionApi } from "../servicios/accesoServicio.js";

function useInicioSesion() {
  const [valores, setValores] = useState({ correo: "", contrasena: "" });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const { iniciarSesion } = useSesion();

  // Cada vez que se escribe, guarda el valor en el campo que corresponde
  const cambiar = (evento) => {
    setValores({ ...valores, [evento.target.name]: evento.target.value });
  };

  const enviar = async (evento) => {
    evento.preventDefault(); // evita que el navegador recargue la página
    setError("");
    setCargando(true);
    try {
      const { token } = await iniciarSesionApi(valores.correo, valores.contrasena);
      const entro = await iniciarSesion(token);
      if (!entro) setError("No se pudo cargar tu perfil. Intenta de nuevo");
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setCargando(false);
    }
  };

  return { valores, cambiar, enviar, error, cargando };
}

export default useInicioSesion;
